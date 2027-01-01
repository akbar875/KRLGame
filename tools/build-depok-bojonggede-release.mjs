import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertDistributionRights } from './release-asset-rights.mjs';

const pack = new URL('../runtime-assets/depok-bojonggede/', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('manifest.json', pack), 'utf8'));
const approvals = JSON.parse(await readFile(new URL('../source-art/depok-bojonggede/distribution-approvals.json', import.meta.url), 'utf8'));
const destination = process.argv[2];
if (!destination) throw new Error('Usage: node tools/build-depok-bojonggede-release.mjs <new-output-directory>');

assertDistributionRights(manifest.files, approvals);
execFileSync(process.execPath, [fileURLToPath(new URL('validate-depok-bojonggede-assets.mjs', import.meta.url))],
  { stdio: 'inherit' });

const output = resolve(destination);
await mkdir(dirname(output), { recursive: true });
await mkdir(output);
const release = join(output, 'depok-bojonggede');
await mkdir(release);
for (const file of manifest.files) {
  const bytes = await readFile(new URL(file.file, pack));
  if (createHash('sha256').update(bytes).digest('hex') !== file.sha256) {
    throw new Error(`Asset changed during release build: ${file.file}`);
  }
  await writeFile(join(release, file.file), bytes, { flag: 'wx' });
}

// Consumers can identify a complete export by its manifest.
await writeFile(join(release, 'manifest.json'), JSON.stringify({
  ...manifest,
  status: 'DISTRIBUTION_APPROVED',
  files: manifest.files.map(file => ({ ...file, status: 'DISTRIBUTION_APPROVED' })),
}, null, 2) + '\n', { flag: 'wx' });
