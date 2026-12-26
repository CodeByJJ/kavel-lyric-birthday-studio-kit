import test from 'node:test';
import assert from 'node:assert/strict';
import { parseLrc, cuesToSrt, buildOccasionScenes } from '../src/lrc.mjs';

test('parseLrc and cuesToSrt convert timestamps accurately', () => {
  const cues = parseLrc('[00:01.25]Line one\n[00:05.50]Line two');
  assert.equal(cues.length, 2);
  assert.equal(cues[0].endSec, 5.5);
  const srt = cuesToSrt(cues);
  assert.match(srt, /00:00:01,250 --> 00:00:05,500/);
});

test('buildOccasionScenes produces bounded scene durations', () => {
  const cues = parseLrc('[00:00.00]Toast\n[00:25.00]Finale');
  const scenes = buildOccasionScenes(cues);
  assert.equal(scenes[0].durationSec, 10);
  assert.equal(scenes[1].aspectRatio, '9:16');
});
