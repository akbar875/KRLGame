import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rm, rmdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { announcementSubtitles } from './krl-announcement-subtitles.mjs';
import { inspectPcmWave } from './read-pcm-wave.mjs';

const [engine, encoder] = process.argv.slice(2);
if (!engine || !encoder) throw Error('Usage: node tools/render-krl-announcements.mjs <path-to-espeak-ng> <path-to-ffmpeg>');
const speechProgram = resolve(engine);
const mediaEncoder = resolve(encoder);
const source = new URL('../source-art/depok-bojonggede/', import.meta.url);
const master = new URL('audio/announcements.id-ID.json.gz', source);
const pack = await announcementSubtitles(source);
const { locale, stations } = pack;
const subtitles = JSON.stringify(pack, null, 2) + '\n';
const recordings = {};
const temp = await mkdtemp(join(tmpdir(), 'krl-speech-'));
const native = join(temp, 'speech.wav');
const runtime = join(temp, 'normalized.wav');
const hash = value => createHash('sha256').update(value).digest('hex');

function run(program, args, options, name) {
  const result = spawnSync(program, args, { ...options, encoding: 'utf8', windowsHide: true, timeout: 20000 });
  if (result.error || result.status !== 0) {
    throw Error(`${name}: ${result.error?.message ?? result.stderr ?? result.status}`);
  }
}

try {
  for (const [station, lines] of Object.entries(stations)) {
    const clips = {};
    for (const [cue, text] of Object.entries(lines)) {
      const id = `${station}/${cue}`;
      run(speechProgram, ['--path=.', '-v', 'id', '-s', '150', '-p', '44', '-a', '85', '-b', '1', '--stdin', '-w', native],
        { cwd: dirname(speechProgram), input: text + '\n' }, id);
      run(mediaEncoder, ['-v', 'error', '-y', '-i', native, '-map_metadata', '-1',
        '-ac', '1', '-ar', '24000', '-c:a', 'pcm_s16le', '-flags', '+bitexact', '-fflags', '+bitexact', runtime], {}, id);
      const wave = await readFile(runtime);
      inspectPcmWave(wave);
      clips[cue] = wave.toString('base64');
    }
    recordings[station] = clips;
  }
  await writeFile(master, gzipSync(JSON.stringify({
    locale, subtitlesSha256: hash(subtitles), recordings,
  }), { level: 9 }));
  console.log(`${Object.keys(recordings).length} stations rendered to original speech masters`);
} finally {
  // These are the two files created by this script under its private temporary directory.
  await rm(native, { force: true });
  await rm(runtime, { force: true });
  await rmdir(temp);
}
