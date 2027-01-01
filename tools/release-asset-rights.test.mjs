import assert from 'node:assert/strict';
import test from 'node:test';
import { assertDistributionRights } from './release-asset-rights.mjs';

const file = { file: 'reference.glb', sha256: 'a'.repeat(64), license: 'CC0-1.0' };
const approval = { ...file, web: true, repository: true, evidence: 'Test register entry' };

test('a manifest licence alone cannot approve a release asset', () => {
  assert.throws(() => assertDistributionRights([file], []), /missing or stale.*reference.glb/);
});

test('approval must cover the exact bytes and both destinations', () => {
  assert.throws(() => assertDistributionRights([{ ...file, sha256: 'b'.repeat(64) }], [approval]), /stale/);
  assert.throws(() => assertDistributionRights([file], [{ ...approval, web: false }]), /Invalid distribution approval/);
  assert.throws(() => assertDistributionRights([file], [approval, approval]), /Invalid distribution approval/);
  assert.doesNotThrow(() => assertDistributionRights([file], [approval]));
});
