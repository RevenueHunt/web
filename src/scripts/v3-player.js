// Plays one V3 promo video stitched from short clips as if it were a single file: one bar with a segment per
// chapter, captions from each clip's cues, the store name over the intro, an end card. Clip files, lengths and
// cues come from src/data/v3-clips.json (written by scripts/import-v3-clips.mjs).
// Two <video> elements take turns: the next clip loads in the hidden one and fades in over the last frame of the
// current one once its first frame is painted, so no black frame shows between clips. Under them, the first clip's
// poster shows until a frame does (iPhones load no video before a tap).
//
// startPlayer(root, { segs: [{ id, chapter, src, poster, length, cues }], store, title, cta, track })
export function startPlayer(root, { segs, store, title, cta, track: send }) {
  const $ = (name) => root.querySelector(`[data-p="${name}"]`);
  const stage = $("stage");
  const vids = [...stage.querySelectorAll("video")];
  const captions = $("captions");
  const intro = $("intro");
  const end = $("end");
  const bar = $("bar");
  const tip = $("tip");
  const video = segs.map((s) => s.id).join(",");

  let total = 0;
  let displayTotal = 0;
  let cur = -1;
  let started = false;
  let playing = false;
  let ended = false;
  let muted = false;
  let cc = true;
  let z = 1;
  const LEAD = 0.15;
  const CARD = 1.6; // the meta repo's motion layer (scripts/video/remotion/src/Clip.tsx, INTRO)

  const track = (event, data = {}) => send(event, { video, at: +now().toFixed(1), ...data });
  const vidOf = (i) => vids.find((v) => v._seg === i);
  const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const local = () => vidOf(cur)?.currentTime || 0;
  const now = () => (cur < 0 ? 0 : ended ? total : segs[cur].start + Math.min(local(), segs[cur].length));

  function layout() {
    total = 0;
    for (const s of segs) {
      s.start = total;
      total += s.length;
    }
    $("chapters").replaceChildren(...segs.map((s) => {
      const el = document.createElement("div");
      el.className = "chapter";
      el.style.flexGrow = s.length;
      el.innerHTML = '<div class="fill"></div>';
      return (s.el = el);
    }));
    displayTotal = Math.round(total);
    bar.setAttribute("aria-valuemax", displayTotal);
    $("big-play-label").textContent = `Play · ${fmt(displayTotal)}`;
  }

  // Bring a video to the top with a short fade; the one under it goes once it is covered.
  function show(layer) {
    if (layer.classList.contains("on") && Number(layer.style.zIndex) === z) return;
    if (z === 1) layer.style.transition = "none"; // the first picture appears at once
    layer.style.zIndex = ++z;
    layer.classList.add("on");
    void layer.offsetWidth;
    layer.style.transition = "";
    clearTimeout(show.timer);
    show.timer = setTimeout(() => {
      for (const v of vids) if (v !== layer) v.classList.remove("on");
      assign();
    }, 320);
  }

  // Keep the current clip and the next one loaded, one per <video>, never reloading one still on screen.
  function assign() {
    const wanted = [cur, cur + 1].filter((i) => i < segs.length);
    for (const i of wanted) {
      if (vidOf(i)) continue;
      const spare = vids.filter((v) => !wanted.includes(v._seg));
      const v = spare.find((x) => !x.classList.contains("on"))
        || (i === cur && spare.sort((a, b) => a.style.zIndex - b.style.zIndex)[0]);
      if (!v) continue;
      v._seg = i;
      v.src = segs[i].src;
      v.load();
    }
  }

  function whenFrame(v, done) {
    if (v.paused && !v.seeking && v.readyState >= 2) return done();
    if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(() => done());
    else v.addEventListener(v.paused ? "loadeddata" : "playing", done, { once: true });
  }

  // playOut: the clip before keeps playing its last moment under the fade (when one clip runs into the next).
  function enter(i, offset = 0, playOut = false) {
    cur = i;
    for (const v of vids) if (v._seg !== i && !(playOut && v._seg === i - 1)) v.pause();
    assign();
    const v = vidOf(i);
    v.muted = muted;
    if (Math.abs(v.currentTime - offset) > 0.04) v.currentTime = offset;
    if (playing) v.play().catch(blocked);
    whenFrame(v, () => cur === i && show(v));
    $("now-chapter").textContent = segs[i].chapter;
    if (started) track("chapter", { index: i, id: segs[i].id, chapter: segs[i].chapter });
  }

  function next() {
    if (cur + 1 < segs.length) enter(cur + 1, 0, true);
    else finish();
  }

  function finish() {
    playing = false;
    ended = true;
    for (const v of vids) v.pause();
    root.dataset.state = "ended";
    $("toggle").setAttribute("aria-label", "Watch again");
    end.classList.add("is-on");
    track("complete");
  }

  function play() {
    if (!started) {
      started = true;
      // A phone lets a <video> play with sound only after a tap on it: touch the waiting one here, inside the tap.
      for (const v of vids) {
        if (v._seg === undefined || v._seg === cur) continue;
        v.play().catch(() => {});
        v.pause();
      }
      track("play");
      track("chapter", { index: cur, id: segs[cur].id, chapter: segs[cur].chapter });
    }
    playing = true;
    root.dataset.state = "playing";
    $("toggle").setAttribute("aria-label", "Pause");
    vidOf(cur).play().catch(blocked);
  }

  function pause() {
    playing = false;
    root.dataset.state = "paused";
    $("toggle").setAttribute("aria-label", "Play");
    for (const v of vids) v.pause();
  }

  function blocked(err) {
    if (err.name === "NotAllowedError") pause();
  }

  function toggle() {
    if (ended) return replay();
    if (playing) pause();
    else play();
  }

  function seek(t) {
    t = clamp(t, 0, total - 0.05);
    const wasEnded = ended;
    ended = false;
    end.classList.remove("is-on");
    const i = segs.findIndex((s) => t < s.start + s.length);
    const offset = t - segs[i].start;
    if (i !== cur) enter(i, offset);
    else vidOf(i).currentTime = offset;
    if (wasEnded || !started) play();
  }

  function replay() {
    seek(0);
    track("play", { replay: true });
  }

  function render() {
    const t = now();
    const s = segs[cur];
    for (const seg of segs) seg.el.firstChild.style.transform = `scaleX(${clamp((t - seg.start) / seg.length, 0, 1)})`;
    const displayTime = fmt(ended ? displayTotal : t);
    $("time").textContent = `${displayTime} / ${fmt(displayTotal)}`;
    bar.setAttribute("aria-valuenow", Math.round(t));
    bar.setAttribute("aria-valuetext", `${displayTime}, ${s.chapter}`);

    const cue = cc && started && !ended ? s.cues.find((c) => local() >= c.start && local() < c.end) : null;
    if ((cue?.text || "") !== captions.textContent) captions.textContent = cue?.text || "";
    captions.hidden = !cue;

    // An intro clip opens on its own title card (CARD s, its first frame the poster): the store line waits for it.
    const card = segs[0].id.startsWith("I-") ? CARD : 0;
    const introEnd = card ? segs[0].length - 0.6 : 4.4;
    intro.classList.toggle("is-on", started ? !ended && t >= card && t < introEnd : !card);
  }

  function tick() {
    // Start the next clip a moment before this one ends, so its first frame is ready when the last one shows.
    // (The clips end on a short silence. In a background tab no frame runs; the clip's ended event moves on.)
    if (playing && cur + 1 < segs.length && vidOf(cur).duration - local() < LEAD) next();
    render();
    requestAnimationFrame(tick);
  }

  for (const v of vids) {
    v.addEventListener("ended", () => v._seg === cur && playing && next());
    // A browser holding an older copy of a clip: its real length wins, so the bar stays right.
    v.addEventListener("loadedmetadata", () => {
      const s = segs[v._seg];
      if (s && Number.isFinite(v.duration) && Math.abs(s.length - v.duration) > 0.05) {
        s.length = v.duration;
        layout();
      }
    });
  }

  // Seeking: click or drag along the bar; hover shows the chapter and time under the pointer.
  const at = (e) => {
    const r = bar.getBoundingClientRect();
    return clamp((e.clientX - r.left) / r.width, 0, 1) * total;
  };
  bar.addEventListener("pointerdown", (e) => {
    bar.setPointerCapture(e.pointerId);
    seek(at(e));
  });
  bar.addEventListener("pointermove", (e) => {
    const t = at(e);
    if (bar.hasPointerCapture(e.pointerId)) seek(t);
    if (e.pointerType !== "mouse") return;
    const s = segs.find((x) => t < x.start + x.length) || segs.at(-1);
    tip.textContent = `${s.chapter} · ${fmt(t)}`;
    tip.style.left = `${clamp(t / total, 0.06, 0.94) * 100}%`;
    tip.hidden = false;
  });
  bar.addEventListener("pointerleave", () => (tip.hidden = true));
  bar.addEventListener("keydown", (e) => {
    const step = { ArrowLeft: -5, ArrowRight: 5, Home: -total, End: total }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    seek(now() + step);
  });

  stage.addEventListener("click", (e) => {
    if (!e.target.closest("a, button") && !ended) toggle();
  });
  $("big-play").addEventListener("click", play);
  $("toggle").addEventListener("click", toggle);
  $("replay").addEventListener("click", replay);
  $("cc").addEventListener("click", () => {
    cc = !cc;
    $("cc").setAttribute("aria-pressed", cc);
  });
  $("mute").addEventListener("click", () => {
    muted = !muted;
    for (const v of vids) v.muted = muted;
    $("mute").setAttribute("aria-pressed", muted);
    $("mute").setAttribute("aria-label", muted ? "Unmute" : "Mute");
  });
  const fs = $("fullscreen");
  if (document.fullscreenEnabled) {
    fs.addEventListener("click", async () => {
      if (document.fullscreenElement) return document.exitFullscreen();
      await root.requestFullscreen();
      screen.orientation?.lock?.("landscape").catch(() => {}); // phones that allow it turn the video sideways
    });
  } else fs.hidden = true;
  const ctaLink = $("cta");
  ctaLink.href = cta;
  ctaLink.addEventListener("click", () => track("cta_click", { where: "end_card" }));

  $("poster").src = segs[0].poster;
  // The intro clip's poster is its own title card: the store line is off from the start, without fading out.
  if (segs[0].id.startsWith("I-")) {
    root.dataset.card = ""; // the Play button sits under the card's headline
    intro.style.transition = "none";
    intro.classList.remove("is-on");
    void intro.offsetWidth;
    intro.style.transition = "";
  }
  $("intro-for").textContent = store ? `Made for ${store}` : "";
  $("intro-title").textContent = title;
  $("end-for").textContent = store ? `Made for ${store}` : "";

  layout();
  enter(0);
  root.dataset.state = "ready";
  $("big-play").disabled = false;
  requestAnimationFrame(tick);
}
