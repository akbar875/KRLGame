import { readFile } from 'node:fs/promises';
import { stations } from '../source-art/depok-bojonggede/models.mjs';
import { landmarks } from '../source-art/depok-bojonggede/v1-library.mjs';

export const announcementTemplate = 'announcements.id-ID.json';

export async function announcementSubtitles(source) {
  const { locale, templates } = JSON.parse(await readFile(new URL(announcementTemplate, source), 'utf8'));
  const namedStations = [...stations, ...landmarks.map(item => ({
    id: item.id.slice('station-'.length), label: item.label,
  }))];
  return {
    locale, kind: 'synthetic-subtitles', stations: Object.fromEntries(namedStations.map(({ id, label }) =>
      [id, Object.fromEntries(Object.entries(templates).map(([cue, template]) => [cue, template.replace('{station}', label)]))])),
  };
}
