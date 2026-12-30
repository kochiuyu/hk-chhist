// Senior diagrams and simulations share a curriculum unit ID, not a dynasty ID.
// Index their case studies in chronological order using the junior period IDs.
const seniorPeriods = new Map<string, string[]>([
  ['s4-1', ['prehistoric-xia-shang-zhou', 'qin-han']],
  ['s4-2', ['qin-han', 'three-kingdoms-jin-nb']],
  ['s4-3', ['sui-tang']],
  ['s4-4', ['song-yuan', 'ming', 'qing']],
  ['s5-1', ['qing', 'republic-of-china']],
  ['s5-2', ['republic-of-china']],
  ['s5-3', ['prc']],

  // S6 themes span discontinuous periods. Include the cases, not every intervening dynasty.
  // The 1905 National Essence journal, New Culture Movement and post-1949 debates.
  ['s6-1', ['qing', 'republic-of-china', 'prc']],
  // Tang Chang'an, Southern Song Lin'an, Qing Guangzhou and Hanyang.
  ['s6-2', ['sui-tang', 'song-yuan', 'qing']],
  // Confucius, Sima Qian, Wang Anshi, Ho Kai and Liang Qichao.
  ['s6-3', ['prehistoric-xia-shang-zhou', 'qin-han', 'song-yuan', 'qing', 'republic-of-china']],
  // Well-field ideal, equal fields, military service and recruitment through the 1905 abolition of exams.
  ['s6-4', ['prehistoric-xia-shang-zhou', 'three-kingdoms-jin-nb', 'sui-tang', 'song-yuan', 'ming', 'qing']],
  // Celestial Masters, Buddhist transmission, Muslim trade, Jesuit missions and the rites controversy.
  ['s6-5', ['qin-han', 'three-kingdoms-jin-nb', 'sui-tang', 'song-yuan', 'ming', 'qing']],
  // Ban Zhao, chastity honours, girls' schools, suffrage campaigns and marriage laws.
  ['s6-6', ['qin-han', 'song-yuan', 'ming', 'qing', 'republic-of-china', 'prc']],
]);

export function directoryPeriods(item: { id: string; periodId: string; grade: string }): string[] {
  if (item.grade === 's1' || item.grade === 's2' || item.grade === 's3') return [item.periodId];

  const periods = seniorPeriods.get(item.periodId);
  if (!periods || !item.periodId.startsWith(`${item.grade}-`)) {
    throw new Error(`Unclassified historical period for ${item.id} (${item.grade}, ${item.periodId})`);
  }
  return [...periods];
}
