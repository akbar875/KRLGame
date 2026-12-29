const radius = 6371008.8;
const radians = Math.PI / 180;
const stationConfig = [
  { id: 'depok', osmId: 1642327224, ways: [193280586, 193274655], platforms: [28994183, 151411098] },
  { id: 'citayam', osmId: 318841469, ways: [828291253, 1311751017], platforms: [1206305903, 1206305904] },
  { id: 'bojong-gede', osmId: 5541079384, ways: [1311751024, 1311751023], platforms: [259515225, 259515226, 259515227, 758888084, 1408382680, 1408382681] },
];
const round = number => Math.round(number * 1000) / 1000;
const attribution = '© OpenStreetMap contributors';
const licenseUrl = 'https://www.openstreetmap.org/copyright';

function nearest(point, a, b) {
  const [dx, dz] = [b.x - a.x, b.z - a.z];
  const fraction = Math.max(0, Math.min(1, ((point.x - a.x) * dx + (point.z - a.z) * dz) / (dx * dx + dz * dz)));
  const x = a.x + fraction * dx;
  const z = a.z + fraction * dz;
  return { fraction, x, z, distance: Math.hypot(point.x - x, point.z - z) };
}

function shortestPath(graph, origin, destination, banned = new Set()) {
  const best = new Map([[origin, 0]]);
  const pending = new Map(best);
  const previous = new Map();
  while (pending.size) {
    const [id, distance] = [...pending].reduce((a, b) => a[1] <= b[1] ? a : b);
    pending.delete(id);
    if (id === destination) {
      const nodes = [id];
      const edges = [];
      while (nodes[0] !== origin) {
        const { from, edge } = previous.get(nodes[0]);
        nodes.unshift(from);
        edges.unshift(edge);
      }
      return { nodes, edges, distance };
    }
    for (const { to, edge } of graph.get(id) ?? []) {
      const next = distance + edge.length;
      if (banned.has(edge.id) || next >= (best.get(to) ?? Infinity)) continue;
      best.set(to, next);
      pending.set(to, next);
      previous.set(to, { from: id, edge });
    }
  }
  return null;
}

function joinRoute(graph, stops, banned) {
  const first = shortestPath(graph, stops[0], stops[1], banned);
  const second = shortestPath(graph, stops[1], stops[2], banned);
  if (!first || !second) return null;
  const nodes = [...first.nodes, ...second.nodes.slice(1)];
  if (new Set(nodes).size !== nodes.length) return null;
  return { nodes, edges: [...first.edges, ...second.edges], stops, distance: first.distance + second.distance };
}

export function buildCorridor(snapshot) {
  if (snapshot.remark || !snapshot.osm3s?.timestamp_osm_base) throw new Error('Incomplete OSM snapshot');
  const index = new Map(snapshot.elements.map(element => [`${element.type}/${element.id}`, element]));
  const origin = index.get('node/1642327224');
  const eastScale = radius * radians * Math.cos(origin.lat * radians);
  const northScale = radius * radians;
  const project = ({ lat, lon }) => ({ lat, lon, x: (lon - origin.lon) * eastScale, z: (origin.lat - lat) * northScale });
  const graph = new Map();
  const nodes = new Map();
  const rawEdges = [];
  for (const way of snapshot.elements.filter(item =>
    item.type === 'way' && item.tags.railway === 'rail' &&
    item.tags.usage === 'main' && item.tags.name === 'Jalur Kereta Api Jakarta Kota–Bogor' && !item.tags.service)) {
    if (way.nodes.length !== way.geometry.length) throw new Error(`Incomplete way ${way.id}`);
    for (const [i, id] of way.nodes.entries()) {
      const point = project(way.geometry[i]);
      const key = `osm-${id}`;
      const previous = nodes.get(key);
      if (previous && (previous.lat !== point.lat || previous.lon !== point.lon)) throw new Error(`Inconsistent OSM node ${id}`);
      nodes.set(key, point);
      if (i) rawEdges.push({ wayId: way.id, segment: i - 1, from: `osm-${way.nodes[i - 1]}`, to: key, splits: [] });
    }
  }

  const stations = stationConfig.map(config => {
    const element = index.get(`node/${config.osmId}`);
    const point = project(element);
    const stops = config.ways.map((way, i) => {
      const options = rawEdges.filter(edge => edge.wayId === way).map(edge =>
        ({ edge, ...nearest(point, nodes.get(edge.from), nodes.get(edge.to)) }));
      const best = options.sort((a, b) => a.distance - b.distance)[0];
      if (!best || best.distance > 40 || best.fraction <= 0 || best.fraction >= 1) throw new Error(`Review snap at ${config.id}`);
      const id = `stop-${config.id}-${i + 1}`;
      nodes.set(id, { x: best.x, z: best.z, lat: origin.lat - best.z / northScale, lon: origin.lon + best.x / eastScale });
      best.edge.splits.push({ id, fraction: best.fraction });
      return { id, osmWayId: way, snappedOffsetMeters: round(best.distance) };
    });
    for (const id of config.platforms) {
      if (index.get(`way/${id}`)?.tags?.railway !== 'platform') throw new Error(`Missing platform way ${id}`);
    }
    return { id: config.id, osmNodeId: config.osmId, label: element.tags.name, stationCode: element.tags.ref, point, stops, platformWayIds: config.platforms };
  });

  for (const edge of rawEdges) {
    const step = [edge.from, ...edge.splits.sort((a, b) => a.fraction - b.fraction).map(part => part.id), edge.to];
    for (let i = 1; i < step.length; i++) {
      const from = step[i - 1], to = step[i];
      const a = nodes.get(from), b = nodes.get(to);
      const entry = { id: `${edge.wayId}-${edge.segment}-${i - 1}`, osmWayId: edge.wayId, from, to, length: Math.hypot(a.x - b.x, a.z - b.z) };
      if (entry.length <= 0) continue;
      if (!graph.has(from)) graph.set(from, []);
      if (!graph.has(to)) graph.set(to, []);
      graph.get(from).push({ to, edge: entry });
      graph.get(to).push({ to: from, edge: entry });
    }
  }

  const candidatePairs = [];
  for (const middle of [0, 1]) for (const last of [0, 1]) {
    const choice = [0, middle, last];
    for (const base of [0, 1]) {
      const route = joinRoute(graph, stations.map((station, i) => station.stops[choice[i] ^ base].id));
      if (!route) continue;
      const back = joinRoute(graph, stations.map((station, i) => station.stops[choice[i] ^ base ^ 1].id), new Set(route.edges.map(edge => edge.id)));
      if (back) candidatePairs.push(base ? [back, route] : [route, back]);
    }
  }
  const pair = candidatePairs.sort((a, b) => a[0].distance + a[1].distance - b[0].distance - b[1].distance)[0];
  if (!pair) throw new Error('Could not find two edge-disjoint paths through all three stations');
  const usedNodes = new Set(pair.flatMap(route => route.nodes));
  const runtimeNodes = [...usedNodes].map(id => {
    const { x, z, lon, lat } = nodes.get(id);
    return { id, position: [round(x), 0, round(z)], coordinates: [lon, lat] };
  });
  const runtimeEdges = pair.flatMap(route => route.edges).map(({ length, ...edge }) => ({ ...edge, lengthMeters: round(length) }));
  const routes = pair.map((route, i) => {
    let chainage = 0;
    const samples = route.nodes.map((nodeId, j) => {
      if (j) chainage += route.edges[j - 1].length;
      return { nodeId, chainageMeters: round(chainage) };
    });
    return {
      id: `track-${i + 1}`, distanceMeters: round(route.distance),
      samples, edgeIds: route.edges.map(edge => edge.id),
      stops: route.stops.map((id, j) => ({ stationId: stations[j].id, ...samples.find(sample => sample.nodeId === id) })),
    };
  });
  const edgeIds = new Set(runtimeEdges.map(edge => edge.id));
  if (edgeIds.size !== runtimeEdges.length || routes.some(route =>
    route.stops.some((stop, i) => i && stop.chainageMeters <= route.stops[i - 1].chainageMeters))) {
    throw new Error('Invalid route coverage or stop order');
  }

  const properties = { attribution, license: 'ODbL-1.0', licenseUrl, osmTimestamp: snapshot.osm3s.timestamp_osm_base };
  const runtime = {
    schemaVersion: 1, ...properties, id: 'depok-bojonggede',
    reference: { lon: origin.lon, lat: origin.lat, crs: 'WGS84', units: 'metre', axes: 'X east, Y up, Z south', elevation: 'synthetic flat' },
    accuracyClass: 'osm-derived-with-synthetic-stop-markers',
    nodes: runtimeNodes, edges: runtimeEdges, routes,
    stations: stations.map(({ point, ...station }) => ({ ...station, coordinates: [point.lon, point.lat] })),
  };
  const feature = (id, type, coordinates, details) => ({ type: 'Feature', id, properties: details, geometry: { type, coordinates } });
  const geojson = { type: 'FeatureCollection', ...properties, features: [
    ...pair.map((route, i) => feature(routes[i].id, 'LineString', route.nodes.map(id => {
      const { lon, lat } = nodes.get(id);
      return [lon, lat];
    }), { role: 'track', distanceMeters: routes[i].distanceMeters })),
    ...stations.map(station => feature(station.id, 'Point', [station.point.lon, station.point.lat], { role: 'station', name: station.label, osmNodeId: station.osmNodeId })),
    ...stations.flatMap(station => station.platformWayIds.map(id => {
      const way = index.get(`way/${id}`);
      const coordinates = way.geometry.map(({ lon, lat }) => [lon, lat]);
      const closed = way.nodes[0] === way.nodes.at(-1) && way.nodes.length >= 4;
      return feature(`osm-way-${id}`, closed ? 'Polygon' : 'LineString', closed ? [coordinates] : coordinates,
        { role: 'mapped-platform', stationId: station.id, osmWayId: id, ref: way.tags.ref ?? null });
    })),
  ] };
  return { runtime, geojson };
}
