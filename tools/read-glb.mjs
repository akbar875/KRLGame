import assert from 'node:assert/strict';

export function readGlb(bytes) {
  assert.equal(bytes.toString('ascii', 0, 4), 'glTF');
  assert.equal(bytes.readUInt32LE(4), 2);
  assert.equal(bytes.readUInt32LE(8), bytes.length);
  assert.equal(bytes.toString('ascii', 16, 20), 'JSON');
  const binStart = 20 + bytes.readUInt32LE(12);
  const gltf = JSON.parse(bytes.toString('utf8', 20, binStart));
  assert.equal(bytes.toString('ascii', binStart + 4, binStart + 8), 'BIN\0');
  assert.equal(binStart + 8 + bytes.readUInt32LE(binStart), bytes.length);
  return gltf;
}

export function countTriangles(gltf) {
  let triangles = 0;
  for (const mesh of gltf.meshes) {
    for (const primitive of mesh.primitives) {
      assert.equal(primitive.mode ?? 4, 4, 'Expected triangle-list primitives');
      const count = gltf.accessors[primitive.indices ?? primitive.attributes.POSITION].count;
      assert.equal(count % 3, 0);
      triangles += count / 3;
    }
  }
  return triangles;
}
