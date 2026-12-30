/**
 * Match only the phrases selected by the lesson author. Keep prose as text
 * so that translations can change word order without embedding HTML.
 * @param {import('./types').StudySection} section
 * @param {import('./types').Locale} locale
 */
export function linkTerms(section, locale) {
  return linkPhrases(section.body, section.terms, section.id, locale);
}

/**
 * @param {import('./types').TopicContent} topic
 * @param {import('./types').Localized[]} requirements
 * @param {import('./types').Locale} locale
 */
export function linkStudyGuide(topic, requirements, locale) {
  const paragraphs = [...topic.sections.flatMap(section => section.body), ...topic.keyPoints];
  const labels = Object.fromEntries(paragraphs.flatMap(({ point }) => point ? [[point.id, point.phrase]] : []));
  return {
    requirements: linkPhrases(requirements, labels, topic.id, locale),
    keyPoints: linkPhrases(topic.keyPoints, topic.reviewLinks ?? {}, topic.id, locale),
  };
}

/**
 * @param {import('./types').Localized[]} body
 * @param {Partial<Record<string, import('./types').Localized>>} labels
 * @param {string} context
 * @param {import('./types').Locale} locale
 */
function linkPhrases(body, labels, context, locale) {
  const remaining = new Map(Object.entries(labels));
  const paragraphs = body.map((paragraph) => {
    const text = paragraph[locale];
    const matches = [];
    for (const [id, phrase] of remaining) {
      if (!phrase) throw new Error(`Missing label for ${id} in ${context}`);
      const label = phrase[locale];
      const start = text.indexOf(label);
      if (start < 0) continue;
      matches.push({ id, label, start });
      remaining.delete(id);
    }

    const parts = [];
    let cursor = 0;
    for (const { id, label, start } of matches.sort((a, b) => a.start - b.start)) {
      if (start < cursor) throw new Error(`Overlapping phrase ${id} in ${context} (${locale})`);
      if (start > cursor) parts.push({ id: null, text: text.slice(cursor, start) });
      parts.push({ id, text: label });
      cursor = start + label.length;
    }
    if (cursor < text.length) parts.push({ id: null, text: text.slice(cursor) });
    return parts;
  });
  if (remaining.size) {
    throw new Error(`Missing phrases in ${context} (${locale}): ${[...remaining.keys()].join(', ')}`);
  }
  return paragraphs;
}
