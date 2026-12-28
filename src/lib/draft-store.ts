// Translation pages share a route and field IDs. Each answer has its own key
// so editing another question in a second tab cannot overwrite the first.
export const prefix = 'hk-chhist-draft-v1:';
export type Answer = { text: string; updated: number };

export function isAnswer(item: Partial<Answer> | null): item is Answer {
  return typeof item?.text === 'string' && !!item.text.trim() && typeof item.updated === 'number'
    && Number.isSafeInteger(item.updated) && item.updated >= 0;
}

export function read(key: string, raw = localStorage.getItem(key)): Answer | undefined {
  if (!raw) return;
  try {
    const item = JSON.parse(raw);
    if (isAnswer(item)) return item;
  } catch {
    // Ignore a damaged record without blocking access to the other questions.
  }
}

export function keys(start: string) {
  const matches: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(start)) matches.push(key);
  }
  return matches;
}
