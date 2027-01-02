import index from '../data/audio-2-index.json';

export const AUDIO2_HOST = index.host;

export function audio2Url(path: string) {
  return `${AUDIO2_HOST}/${path.replace(/^\//, '')}`;
}
