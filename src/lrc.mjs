/**
 * Zero-dependency LRC timestamp parser & beat-synced storyboard cue builder.
 */
export function parseLrc(text) {
  const cues = [];
  const re = /\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\](.*)/;
  for (const raw of String(text || '').split(/\r?\n/)) {
    const m = raw.trim().match(re);
    if (!m) continue;
    const min = Number(m[1]);
    const sec = Number(m[2]);
    const ms = m[3] ? Number(m[3].padEnd(3, '0')) : 0;
    const line = m[4].trim();
    if (!line) continue;
    cues.push({ startSec: +(min * 60 + sec + ms / 1000).toFixed(3), text: line });
  }
  cues.sort((a, b) => a.startSec - b.startSec);
  return cues.map((c, i) => ({
    index: i + 1,
    startSec: c.startSec,
    endSec: i + 1 < cues.length ? cues[i + 1].startSec : +(c.startSec + 4).toFixed(3),
    text: c.text,
  }));
}

export function cuesToSrt(cues) {
  const fmt = (s) => {
    const totalMs = Math.round(s * 1000);
    const hrs = String(Math.floor(totalMs / 3600000)).padStart(2, '0');
    const mins = String(Math.floor((totalMs % 3600000) / 60000)).padStart(2, '0');
    const secs = String(Math.floor((totalMs % 60000) / 1000)).padStart(2, '0');
    const ms = String(totalMs % 1000).padStart(3, '0');
    return `${hrs}:${mins}:${secs},${ms}`;
  };
  return cues.map((c) => `${c.index}\n${fmt(c.startSec)} --> ${fmt(c.endSec)}\n${c.text}`).join('\n\n') + '\n';
}

export function buildOccasionScenes(cues, { theme = 'Warm golden celebration portrait', aspectRatio = '9:16' } = {}) {
  return cues.map((c) => ({
    scene: c.index,
    durationSec: Math.max(2, Math.min(10, Math.round(c.endSec - c.startSec))),
    aspectRatio,
    lyric: c.text,
    visualPrompt: `${theme}; visual beat synced to lyric "${c.text}" with warm cinematic motion and synchronized sound.`,
  }));
}
