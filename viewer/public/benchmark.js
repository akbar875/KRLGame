export async function sampleRender(scene, isCurrentView) {
  const intervals = [];
  let previous;
  for (let frame = 0; frame < 151; frame++) {
    const timestamp = await new Promise(resolve => requestAnimationFrame(resolve));
    if (document.hidden || !isCurrentView()) {
      throw new Error('Pengukuran dibatalkan karena adegan berubah atau tab tidak aktif.');
    }
    scene.invalidate();
    scene.draw();
    if (frame > 30) intervals.push(timestamp - previous);
    previous = timestamp;
  }
  intervals.sort((a, b) => a - b);
  const percentile = fraction => intervals[Math.ceil(intervals.length * fraction) - 1];
  return { p50: percentile(.50), p95: percentile(.95), ...scene.renderStats() };
}
