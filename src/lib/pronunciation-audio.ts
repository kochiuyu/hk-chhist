import { audio2Url } from './audio-2';

export function pronunciationAudioPath(path: string, code: 'yue' | 'cmn') {
  return `pronunciation/${path}-${code}.mp3`;
}

export function pronunciationAudioUrl(path: string, code: 'yue' | 'cmn') {
  return audio2Url(pronunciationAudioPath(path, code));
}
