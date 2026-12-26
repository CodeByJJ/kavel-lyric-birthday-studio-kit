#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { parseLrc, cuesToSrt, buildOccasionScenes } from '../src/lrc.mjs';

const [mode, file] = process.argv.slice(2);
const sample = '[00:00.00]Happy birthday Maya, raise the toast\n[00:04.50]Golden confetti lights up the room\n[00:09.00]Here is to twenty-five and counting';
const raw = file ? readFileSync(file, 'utf8') : sample;
const cues = parseLrc(raw);
if (mode === 'srt') console.log(cuesToSrt(cues));
else console.log(JSON.stringify(buildOccasionScenes(cues), null, 2));
