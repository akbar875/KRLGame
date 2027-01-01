import { execFileSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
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
const parent = dirname(output);
await mkdir(parent, { recursive: true });
const staging = await mkdtemp(join(parent, '.krl-release-'));
try {
  await cp(fileURLToPath(pack), staging, { recursive: true });
  await writeFile(join(staging, 'manifest.json'), JSON.stringify({
    ...manifest,
    status: 'DISTRIBUTION_APPROVED',
    files: manifest.files.map(file => ({ ...file, status: 'DISTRIBUTION_APPROVED' })),
  }, null, 2) + '\n');
  // Reserve the output with an exclusive creation step so an existing build is never replaced.
  await mkdir(output);
  await rename(staging, join(output, 'depok-bojonggede'));
} finally {
  await rm(staging, { recursive: true, force: true });
}
