#!/usr/bin/env node
// Imports the V3 promo clips for the /v3/ page from a folder of rendered clips (the meta repo's promo-video output,
// made with the narrated-demo skill): each section clip (intros I-*, mains M-*, shorts S-*, outros O-*) without
// burned-in subtitles (<id>.clean.mp4) is copied as public/v3/clips/<id>.<hash>.mp4 with a poster of its first frame,
// and src/data/v3-clips.json gets its files, real length and captions (from <id>.srt), which the page's player reads
// instead of probing each clip. The hash in the names lets the site cache clips for good. Clips not in the folder
// keep their entry and files; only files no entry names any more are removed. Needs ffmpeg and ffprobe.
//
//   node scripts/import-v3-clips.mjs <clips folder>
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const from = process.argv[2] && resolve(process.argv[2]);
if (!from || process.argv[3] || !existsSync(from)) {
  console.error('usage: node scripts/import-v3-clips.mjs <clips folder>');
  process.exit(1);
}
const web = dirname(dirname(fileURLToPath(import.meta.url)));
const dir = join(web, 'public/v3/clips');
mkdirSync(dir, { recursive: true });

const ffprobe = (file) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { encoding: 'utf8' }));
const manifest = join(web, 'src/data/v3-clips.json');
const clips = existsSync(manifest) ? JSON.parse(readFileSync(manifest, 'utf8')) : {};
const ids = readdirSync(from).flatMap((f) => f.match(/^([IMSO]-[A-Z]+)\.clean\.mp4$/)?.[1] ?? []).sort();
for (const id of ids) {
  const src = join(from, `${id}.clean.mp4`);
  const hash = createHash('sha256').update(readFileSync(src)).digest('hex').slice(0, 10);
  const file = `${id}.${hash}.mp4`;
  const poster = `${id}.${hash}.jpg`;
  if (!existsSync(join(dir, file))) copyFileSync(src, join(dir, file));
  if (!existsSync(join(dir, poster))) {
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', src, '-frames:v', '1', '-q:v', '5', join(dir, poster)]);
  }
  const srt = join(from, `${id}.srt`);
  clips[id] = {
    src: `/v3/clips/${file}`,
    poster: `/v3/clips/${poster}`,
    length: Math.round(ffprobe(src) * 1000) / 1000,
    cues: existsSync(srt) ? parseSrt(readFileSync(srt, 'utf8')) : [],
  };
}

const keep = new Set(Object.values(clips).flatMap((c) => [c.src, c.poster].map((p) => p.split('/').pop())));
const removed = readdirSync(dir).filter((f) => !keep.has(f));
for (const f of removed) rmSync(join(dir, f));
const sorted = Object.fromEntries(Object.keys(clips).sort().map((id) => [id, clips[id]]));
writeFileSync(manifest, `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`${ids.length} clips imported from ${from}, ${Object.keys(clips).length} in ${manifest} (${removed.length} old files removed)`);

function parseSrt(text) {
  const ts = (s) => {
    const [h, m, rest] = s.trim().split(':');
    const [sec, ms] = rest.split(/[,.]/);
    return Math.round((h * 3600 + m * 60 + Number(sec) + ms / 1000) * 1000) / 1000;
  };
  return text.replace(/\r/g, '').trim().split(/\n\n+/).flatMap((block) => {
    const lines = block.split('\n');
    const at = lines.findIndex((l) => l.includes('-->'));
    if (at < 0) return [];
    const [start, end] = lines[at].split('-->').map(ts);
    return [{ start, end, text: lines.slice(at + 1).join(' ') }];
  });
}
