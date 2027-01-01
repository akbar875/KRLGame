import assert from 'node:assert/strict';

export function inspectPcmWave(bytes) {
  assert(bytes.length >= 44, 'WAV file is truncated');
  assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
  assert.equal(bytes.toString('ascii', 8, 12), 'WAVE');
  assert.equal(bytes.readUInt32LE(4) + 8, bytes.length);
  let format, samples;
  for (let cursor = 12; cursor + 8 <= bytes.length;) {
    const type = bytes.toString('ascii', cursor, cursor + 4);
    const length = bytes.readUInt32LE(cursor + 4);
    const start = cursor + 8;
    const end = start + length;
    assert(end + length % 2 <= bytes.length, 'WAV chunk exceeds the file');
    if (type === 'fmt ') format = bytes.subarray(start, end);
    if (type === 'data') samples = bytes.subarray(start, end);
    cursor = end + length % 2;
  }
  assert(format?.length >= 16 && samples?.length > 0);
  assert.equal(format.readUInt16LE(0), 1, 'Expected integer PCM');
  assert.equal(format.readUInt16LE(2), 1, 'Expected mono WAV');
  assert.equal(format.readUInt32LE(4), 24000);
  assert.equal(format.readUInt32LE(8), 48000);
  assert.equal(format.readUInt16LE(12), 2);
  assert.equal(format.readUInt16LE(14), 16);
  assert.equal(samples.length % 2, 0);
  let peak = 0, sumSquares = 0;
  for (let i = 0; i < samples.length; i += 2) {
    const value = samples.readInt16LE(i) / 32768;
    peak = Math.max(peak, Math.abs(value));
    sumSquares += value * value;
  }
  const frames = samples.length / 2;
  const rms = Math.sqrt(sumSquares / frames);
  assert(peak < 1 && rms > .002, 'WAV must contain audible audio without clipping');
  return { channels: 1, sampleRate: 24000, bitsPerSample: 16, frames, peak, rms };
}
