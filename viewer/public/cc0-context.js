import * as THREE from 'three';
import { loadModel } from './scene.js';

const modelsByContext = {
  depot: ['cc0-depot', 'cc0-forklift'],
  crossing: ['cc0-crossing-gate', 'cc0-crossing-barrier'],
  scenery: ['cc0-bench', 'cc0-lamp'],
  npc: ['cc0-npc-man', 'cc0-npc-woman'],
};

function slab(width, depth, height, x, top, z, color) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth),
    new THREE.MeshStandardMaterial({ color, roughness: .97 }));
  mesh.position.set(x, top - height / 2, z);
  return mesh;
}

function place(root, scale, x, y, z, yaw = 0, anchor) {
  root.rotation.y = yaw;
  root.scale.setScalar(scale);
  const bounds = new THREE.Box3().setFromObject(root, true);
  const origin = anchor ? anchor.getWorldPosition(new THREE.Vector3()) : bounds.getCenter(new THREE.Vector3());
  root.position.set(x - origin.x, y - bounds.min.y, z - origin.z);
  return root;
}

export async function createCc0Context({ library, type, vehicleId, raised, lod, train, groundY, edge, side, deckY }) {
  const models = (modelsByContext[type] ?? [vehicleId]).map(id => library.find(asset => asset.id === id));
  const roots = await Promise.all(models.map(async model =>
    (await loadModel(model.levels[Math.min(lod, model.levels.length - 1)].file)).root));
  const group = new THREE.Group();
  const outward = Math.sign(train.x);
  const [first, second] = roots;
  const [a, b] = models.map(model => model.fit.scale);
  const apronX = train.x + outward * 8;
  const padTop = groundY + .045;

  switch (type) {
    case 'depot': {
      const depotX = train.x + outward * 17;
      group.add(slab(15, 27, .08, depotX, padTop, train.z + 4.5, 0x666963));
      group.add(place(first, a, depotX, padTop + .005, train.z + 4));
      group.add(place(second, b, depotX + outward * 3, padTop, train.z + 14.5));
      break;
    }
    case 'crossing': {
      const crossingZ = train.z + 20;
      const surfaceY = train.y - .015;
      group.add(slab(43, 6.2, surfaceY - groundY, train.x, surfaceY, crossingZ, 0x43484d));
      for (const [index, root] of roots.entries()) {
        const direction = index === 0 ? -1 : 1;
        const hinge = root.getObjectByName('barrier_arm');
        place(root, models[index].fit.scale, train.x + direction * 5,
          surfaceY, crossingZ + direction * 3, direction * Math.PI / 2, hinge);
        hinge.rotation.z = raised ? THREE.MathUtils.degToRad(78) : 0;
        group.add(root);
      }
      break;
    }
    case 'scenery':
      group.add(slab(2.7, 18, .08, apronX, padTop, train.z, 0x6d716a));
      group.add(place(first, a, apronX, padTop, train.z - 3, Math.PI / 2));
      group.add(place(second, b, apronX, padTop, train.z + 4, -outward * Math.PI / 2));
      break;
    case 'npc':
      group.add(place(first, a, edge + side * .95, deckY, train.z - 1.06, -side * Math.PI / 2));
      group.add(place(second, b, edge + side * .95, deckY, train.z + 1.06, -side * Math.PI / 2));
      break;
    default:
      group.add(slab(4.2, 19, .08, apronX, groundY, train.z, 0x43484d));
      group.add(place(first, a, apronX, groundY, train.z));
  }
  return { group, label: models.map(model => model.label).join(' dan ') };
}
