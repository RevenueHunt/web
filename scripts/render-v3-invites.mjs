#!/usr/bin/env node
// Renders the new admin's invitation videos (frontend_v2, app/features/admin-switch): one MP4 per invitation, its
// clips from public/v3/clips joined without re-encoding, plus a WebVTT file of their captions (src/data/v3-clips.json)
// shifted to where each clip starts. An invitation that opens on `title` gets 4 s of white first, encoded like the
// clips, under the admin's own title card (the store name and the translated title, drawn there). Files are named
// public/v3/invites/<invitation>.<hash>.{mp4,vtt} so the site caches them for good. Older files stay: released
// admin versions still load them. Prints the URLs for the admin. Needs ffmpeg.
//
//   node scripts/render-v3-invites.mjs
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The admin's INVITATION_CLIPS: its own title instead of I-A, I-C and I-D, and never the old switch outros.
const INVITATIONS = {
  multilingual: ['I-B', 'M-B', 'S-LANG'],
  markets: ['I-B', 'M-B', 'S-ASSIST'],
  assistant: ['title', 'M-A', 'S-ASSIST'],
  rollouts: ['title', 'M-C', 'S-ANALYTICS'],
  design: ['title', 'M-D', 'S-ASSIST'],
  starter: ['I-E', 'M-E', 'S-ASSIST'],
};
const TITLE_SECONDS = 4;

const web = dirname(dirname(fileURLToPath(import.meta.url)));
const clips = JSON.parse(readFileSync(join(web, 'src/data/v3-clips.json'), 'utf8'));
const dir = join(web, 'public/v3/invites');
mkdirSync(dir, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'v3-invites-'));
const ffmpeg = (...args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args]);
const hash = (data) => createHash('sha256').update(data).digest('hex').slice(0, 10);

// The clips' own encoding (Remotion: x264 slow, CRF 26, High 4.0, full-range 4:2:0, AAC 44.1 kHz stereo), so the
// title segment joins them without re-encoding anything.
const title = join(tmp, 'title.mp4');
ffmpeg(
  '-f', 'lavfi', '-i', `color=c=white:s=1440x900:r=30:d=${TITLE_SECONDS}`,
  '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-t', String(TITLE_SECONDS),
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-profile:v', 'high', '-level', '4.0',
  '-pix_fmt', 'yuvj420p', '-color_range', 'pc', '-colorspace', 'bt470bg', '-video_track_timescale', '90000',
  '-c:a', 'aac', '-b:a', '160k', '-shortest', title,
);

const stamp = (seconds) => {
  const ms = Math.round(seconds * 1000);
  const pad = (n, width = 2) => String(n).padStart(width, '0');
  return `${pad(Math.floor(ms / 3600000))}:${pad(Math.floor(ms / 60000) % 60)}:${pad(Math.floor(ms / 1000) % 60)}.${pad(ms % 1000, 3)}`;
};

const out = {};
for (const [invitation, ids] of Object.entries(INVITATIONS)) {
  let offset = 0;
  const files = [];
  const cues = [];
  for (const id of ids) {
    if (id === 'title') {
      files.push(title);
      offset += TITLE_SECONDS;
      continue;
    }
    const clip = clips[id];
    files.push(join(web, 'public', clip.src));
    for (const cue of clip.cues) cues.push(`${stamp(offset + cue.start)} --> ${stamp(offset + cue.end)}\n${cue.text}`);
    offset += clip.length;
  }
  const list = join(tmp, `${invitation}.txt`);
  writeFileSync(list, files.map((file) => `file '${file}'\n`).join(''));
  const video = join(tmp, `${invitation}.mp4`);
  ffmpeg('-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', '-movflags', '+faststart', video);
  const mp4 = readFileSync(video);
  const vtt = `WEBVTT\n\n${cues.join('\n\n')}\n`;
  const names = { mp4: `${invitation}.${hash(mp4)}.mp4`, vtt: `${invitation}.${hash(vtt)}.vtt` };
  writeFileSync(join(dir, names.mp4), mp4);
  writeFileSync(join(dir, names.vtt), vtt);
  out[invitation] = {
    src: `https://revenuehunt.com/v3/invites/${names.mp4}`,
    captions: `https://revenuehunt.com/v3/invites/${names.vtt}`,
    seconds: Math.round(offset * 1000) / 1000,
  };
}
rmSync(tmp, { recursive: true });

console.log(JSON.stringify(out, null, 2));
