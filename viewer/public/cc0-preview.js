import * as THREE from 'three';
import { loadModel } from './scene.js';
import { createCc0Context } from './cc0-context.js';

export async function createCc0Preview({ library, vehicleId, context, raised, lod, train, station, track, trackProfile }) {
  const platform = library.find(asset => asset.id === 'cc0-platform');
  const rail = library.find(asset => asset.id === 'cc0-track');
  const level = asset => asset.levels[Math.min(lod, asset.levels.length - 1)];
  const railScale = trackProfile.gaugeMeters / rail.fit.gaugeMeters;
  const groundY = train.y - rail.fit.railheadMeters;
  const side = station.boardingSides[track];
  const edge = station.platformInnerEdgesX[track];
  const deckY = train.y + station.platformHeightMeters;
  const [platformModel, railModel, companion] = await Promise.all([
    loadModel(level(platform).file),
    loadModel(level(rail).file),
    createCc0Context({ library, type: context, vehicleId, raised, lod, train, groundY, edge, side, deckY }),
  ]);

  const rails = new THREE.Group();
  for (const i of context === 'crossing' ? [-1, 0, 1, 2] : [-1, 0, 1]) {
    const part = railModel.root.clone(true);
    part.scale.x = railScale;
    part.position.set(train.x, groundY, train.z + (i + .5) * rail.fit.lengthMeters);
    rails.add(part);
  }

  const baseY = deckY - platform.fit.deckMeters;
  const deck = new THREE.Group();
  const length = platform.fit.lengthMeters;
  const width = platform.fit.widthMeters;
  for (const dir of [-1, 1]) {
    const part = platformModel.root.clone(true);
    part.rotation.y = -side * Math.PI / 2;
    part.position.set(edge + side * platform.fit.frontZMeters, baseY, train.z + dir * length / 2);
    deck.add(part);
  }
  const pedestalHeight = baseY - groundY;
  const pedestal = new THREE.Mesh(
    new THREE.BoxGeometry(width - .1, pedestalHeight, length * 2 - .1),
    new THREE.MeshStandardMaterial({ color: 0x72716b, roughness: .9 }),
  );
  pedestal.position.set(edge + side * width / 2, groundY + pedestalHeight / 2, train.z);
  deck.add(pedestal);

  return {
    deck, rails, companion, groundY, railScale,
    edges: [{ side, width, profile: [[train.z - length, edge], [train.z + length, edge]] }],
  };
}
