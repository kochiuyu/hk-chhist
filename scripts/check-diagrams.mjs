// Probe institutional diagrams for clipped labels and overlapping boxes.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { preview } from 'astro';
import { chromium } from 'playwright-core';

const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
const shotsDir = process.env.DIAGRAM_SHOTS_DIR || '';
const diagrams = [
  'western-zhou-feudalism',
  'qin-central-commandery',
  'qin-unification-standards',
  'eastern-han-consort-eunuch',
  'cailun-papermaking',
  'nine-rank-vs-imperial-exam',
  'sui-census-granary-loop',
  'tang-three-departments',
  'dujiangyan-irrigation',
  'lingqu-flash-locks',
  'zhangheng-seismoscope',
  'tang-changan-grid',
  'chinese-script-evolution',
  'well-field-shangyang',
  'hundred-schools-matrix',
  'han-tui-en-ling',
  'xiaowen-sinicization',
  'jiangnan-development',
  'tang-juntian-fubing-shift',
  'tang-open-society-hub',
  'spring-autumn-hegemony-vs-annexation',
  'qin-rapid-collapse',
  'han-recovery-to-emperor-wu',
  'shu-cloth-western-regions',
  'zhangqian-vs-banchao-comparison',
  'silk-road-two-way-exchange',
  'cave-temples-cultural-exchange',
  'sui-founding-to-unification',
  'grand-canal-benefit-burden',
  'tang-guangzhou-tuen-mun',
  'plural-unity-artefacts',
  'zhou-lords-later-hegemony',
  'northern-peoples-coming-together',
  'li-shimin-throne',
  'western-jin-north-south-regimes',
  'cavalry-meets-yangzi',
  'wu-zetian-to-kaiyuan',
  'xuanzang-brought-back',
  'xia-shang-zhou-succession-evidence',
  'four-choices-in-disorder',
  'tang-horse-riding-woman-figurine',
  'chibi-three-kingdoms-balance',
  'wei-jin-gentry-pedigree',
  'sui-grand-canal-waterways',
  'late-tang-central-weakness',
  'song-centralization-policy',
  'song-jiaozi-commerce',
  'yuan-provinces-four-classes',
  'ming-autocracy-structure',
  'ming-fiscal-crisis-loop',
  'qing-multiethnic-governance',
  'late-qing-treaty-impact',
  'late-qing-three-reforms',
  'xinhai-warlords-may4',
  'kmt-cpc-two-fronts',
  'anti-japanese-protracted-war',
  'civil-war-turning-point',
  'prc-economy-diplomacy-1949-78',
  'reform-opening-hk-handover',
  's4-zhou-qin-han-governance',
  's4-han-court-weijin-elites',
  's4-sui-tang-golden-ages-survival',
  's4-song-to-qing-autocracy-empire',
  's5-late-qing-sovereignty-reform',
  's5-republic-coalitions-legitimacy',
  's5-prc-production-opening-diplomacy',
  's6-20c-culture-debates',
  's6-three-basins-resources',
  's6-five-intellectuals-paths',
  's6-land-army-exam-evolution',
  's6-four-religions-adaptation',
  's6-womens-status-metrics',
];
const locales = [
  ['zh-HK', ''],
  ['zh-CN', 'zh-cn/'],
  ['en', 'en/'],
];
const viewports = [
  ['desktop', { width: 1280, height: 800 }],
  ['mobile', { width: 390, height: 844 }],
];

async function report(page, diagramId, viewportName) {
  return page.evaluate(({ id, vp }) => {
    const root = document.querySelector(`[data-inst-diagram="${id}"]`);
    if (!root) return { missing: true, issues: [`missing diagram ${id}`] };
    const svg = root.querySelector('[data-diagram-svg]');
    const svgBox = svg.getBoundingClientRect();
    const scale = svgBox.width / 960;
    const issues = [];
    const nodes = [...root.querySelectorAll('[data-node]')].filter((node) => !node.classList.contains('is-off'));
    const nodeBoxes = nodes.map((node) => {
      const card = node.querySelector('.node-card').getBoundingClientRect();
      return { id: node.getAttribute('data-node'), box: card };
    });
    for (let i = 0; i < nodeBoxes.length; i++) {
      for (let j = i + 1; j < nodeBoxes.length; j++) {
        const a = nodeBoxes[i];
        const b = nodeBoxes[j];
        const hit = a.box.x + 0.6 < b.box.x + b.box.width && a.box.x + a.box.width > b.box.x + 0.6
          && a.box.y + 0.6 < b.box.y + b.box.height && a.box.y + a.box.height > b.box.y + 0.6;
        if (hit) issues.push(`node overlap ${a.id} / ${b.id}`);
      }
    }
    const minLabelPx = vp === 'mobile' ? 13 : 14;
    const minSubPx = vp === 'mobile' ? 11 : 11.5;
    const texts = [...root.querySelectorAll('.node-label, .node-sublabel, .edge-label')].filter((text) => {
      const group = text.closest('.is-off');
      return !group;
    });
    const textBoxes = texts.map((text) => ({
      text: text.textContent.trim(),
      box: text.getBoundingClientRect(),
      node: text.closest('[data-node]')?.getAttribute('data-node') ?? null,
      cls: text.classList.contains('node-label') ? 'label' : text.classList.contains('node-sublabel') ? 'sub' : 'edge',
      px: parseFloat(getComputedStyle(text).fontSize) * scale,
    }));
    for (const item of textBoxes) {
      if (item.box.width < 1 || item.box.height < 1) issues.push(`empty text ${item.text}`);
      const floor = item.cls === 'label' ? minLabelPx : minSubPx;
      if (item.px < floor - 0.05) {
        issues.push(`small ${item.cls} font ${item.px.toFixed(1)}px < ${floor}px: "${item.text}"`);
      }
      if (item.node) {
        const card = nodeBoxes.find((node) => node.id === item.node)?.box;
        if (card) {
          const clipped = item.box.x < card.x - 1 || item.box.y < card.y - 1
            || item.box.x + item.box.width > card.x + card.width + 1
            || item.box.y + item.box.height > card.y + card.height + 1;
          if (clipped) issues.push(`text clip ${item.node}: ${item.text}`);
        }
      } else if (
        item.box.x < svgBox.x - 2 || item.box.y < svgBox.y - 2
        || item.box.x + item.box.width > svgBox.x + svgBox.width + 2
        || item.box.y + item.box.height > svgBox.y + svgBox.height + 2
      ) {
        issues.push(`edge label outside svg: ${item.text}`);
      }
    }
    for (let i = 0; i < textBoxes.length; i++) {
      for (let j = i + 1; j < textBoxes.length; j++) {
        const a = textBoxes[i];
        const b = textBoxes[j];
        const hit = a.box.x + 0.4 < b.box.x + b.box.width && a.box.x + a.box.width > b.box.x + 0.4
          && a.box.y + 0.4 < b.box.y + b.box.height && a.box.y + a.box.height > b.box.y + 0.4;
        if (hit) issues.push(`text overlap "${a.text}" / "${b.text}"`);
      }
    }
    return { missing: false, issues, nodes: nodeBoxes.length, texts: textBoxes.length };
  }, { id: diagramId, vp: viewportName });
}

async function exercisePlayer(root) {
  return root.evaluate(player => {
    const issues = [];
    const find = selector => player.querySelector(selector);
    const click = selector => find(selector).click();
    const check = (state, message) => { if (!state) issues.push(message); };
    const data = JSON.parse(find('[data-diagram-payload]').textContent);
    const steps = data.modes.flatMap(mode => mode.steps.map(step => ({ mode, step })));
    const svg = find('[data-diagram-svg]');
    const frame = svg.parentElement;
    const task = find('[data-diagram-practice]');
    function inView() {
      const rect = player.getBoundingClientRect();
      check(scrollY === 0 && rect.top >= 0 && rect.bottom <= innerHeight + 1, 'viewer needs vertical scrolling');
      const pages = find('[data-pages]');
      check(pages.clientHeight > 0 && pages.scrollHeight <= pages.clientHeight + 1, 'reading pages overflow vertically');
      const footer = find('.study-pagination');
      check(footer.scrollWidth <= footer.clientWidth + 1, 'reading buttons overflow');
    }
    inView();
    click('[data-diagram-reset]');
    click('[data-diagram-fit]');
    check(frame.scrollWidth <= frame.clientWidth + 1 && frame.scrollHeight <= frame.clientHeight + 1, 'fit crops diagram');
    click('[data-diagram-in]');
    check(frame.scrollWidth > frame.clientWidth || frame.scrollHeight > frame.clientHeight, 'zoom in failed');
    click('[data-diagram-out]');
    check(frame.scrollWidth <= frame.clientWidth + 1 && frame.scrollHeight <= frame.clientHeight + 1, 'zoom out failed');
    click('[data-diagram-focus]');
    for (const [i, { mode, step }] of steps.entries()) {
      if (i) click('[data-diagram-next]');
      check(player.dataset.mode === mode.id && Number(player.dataset.stage) === i + 1, 'wrong walkthrough stage');
      check(find('[data-step-cue]').textContent === step.cue, 'stale reading cue');
      check(find('[data-step-summary]').textContent === step.summary &&
        find('[data-step-takeaway]').textContent === step.takeaway, 'stale explanation');
      check(find('[data-diagram-progress]').value === i + 1, 'progress mismatch');
      const hot = find('[data-highlight-list] button');
      hot.click();
      const node = data.nodes.find(n => n.id === hot.dataset.inspect);
      check(!find('[data-inspect-card]').hidden && find('[data-inspect-body]').textContent === node.note, 'missing box note');
      const arrow = find('[data-arrows-list] button');
      if (arrow) {
        const target = arrow.dataset.inspect;
        arrow.click();
        check(find('[data-node][aria-pressed=true]').dataset.node === target, 'arrow did not follow connection');
      }
      click('[data-inspect-close]');
    }
    check(find('[data-diagram-next]').disabled, 'next enabled at last step');
    click('[data-diagram-prev]');
    click('[data-practice-toggle]');
    const current = steps[Number(player.dataset.stage) - 1];
    check(!task.hidden && current.mode.id === task.dataset.taskMode && current.step.id === task.dataset.taskStep,
      'practice is not showing its evidence');
    inView();
    const pages = find('[data-pages]');
    const pageNext = find('[data-page-next]');
    if (!pageNext.disabled) {
      pageNext.click();
      check(pages.scrollLeft > 0, 'reading did not advance');
      click('[data-page-prev]');
      check(pages.scrollLeft === 0, 'reading did not return to page one');
    }
    click('[data-read]');
    check(!frame.clientHeight, 'reading mode did not expand');
    click('[data-read]');
    check(frame.clientHeight, 'diagram did not return after reading');
    const correct = Number(find('[data-mc]').dataset.answer);
    const choices = task.querySelectorAll('input[type=radio]');
    check(find('[data-check]').disabled, 'can submit an empty answer');
    choices[(correct + 1) % 4].click();
    click('[data-check]');
    check(!find('[data-feedback]').hidden && !find('[data-wrong]').hidden && find('label.right input') === choices[correct], 'wrong answer feedback');
    click('[data-retry]');
    choices[correct].click();
    click('[data-check]');
    check(!find('[data-right]').hidden && find('[data-wrong]').hidden, 'retry failed');
    click('[data-diagram-practice] summary');
    task.querySelectorAll('[data-credit]').forEach(c => c.click());
    inView();
    check(task.querySelector('output').value === '2 / 2', 'incorrect self-assessment');
    check(document.documentElement.scrollWidth <= innerWidth, 'practice viewport overflow');
    click('[data-practice-toggle]');
    check(task.hidden && Number(player.dataset.stage) === steps.length - 1, 'did not restore walkthrough');
    click('[data-diagram-reset]');
    return issues;
  });
}

const probe = createServer().listen(0, '127.0.0.1');
await once(probe, 'listening');
const { port } = probe.address();
probe.close();
await once(probe, 'close');
const server = await preview({ logLevel: 'silent', server: { host: '127.0.0.1', port } });
const base = `http://127.0.0.1:${server.port}/hk-chhist/`;
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] });
const failures = [];
if (shotsDir) mkdirSync(shotsDir, { recursive: true });

try {
  await Promise.all(locales.map(async ([locale, prefix]) => {
    for (const [viewportName, viewport] of viewports) {
      const page = await browser.newPage({ viewport });
      page.on('pageerror', error => failures.push(`${locale} ${viewportName}: ${error.message}`));
      await page.goto(`${base}${prefix}diagrams/`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const picker = page.locator('[data-diagram-picker]');
      for (const diagramId of diagrams) {
        await picker.selectOption(diagramId);
        const root = page.locator(`[data-inst-diagram="${diagramId}"]`);
        const chooser = root.locator('[data-study-jump]');
        await chooser.waitFor();
        const modes = await root.locator('[data-diagram-mode]').evaluateAll(groups =>
          groups.map(group => ({ mode: group.dataset.diagramMode, steps: group.children.length })));
        let stage = 0;
        for (const { mode, steps } of modes) {
          for (let step = 0; step < steps; step++) {
            await chooser.selectOption({ index: stage++ });
            if (await root.getAttribute('data-mode') !== mode || Number(await root.getAttribute('data-step')) !== step) {
              failures.push(`${locale} ${viewportName} ${diagramId} wrong jump to ${mode} step ${step}`);
            }
            const result = await report(page, diagramId, viewportName);
            if (result.issues.length) {
              failures.push(`${locale} ${viewportName} ${diagramId} ${mode} step ${step}: ${result.issues.join('; ')}`);
            }
            if (shotsDir && (locale === 'zh-HK' || locale === 'en') && viewportName === 'desktop') {
              if (diagramId === 'tang-three-departments' && (step === 2 || step === 3)) {
                await page.waitForTimeout(40);
                await root.screenshot({ path: `${shotsDir}/${diagramId}-s${step}-${locale}-desktop.png` });
              }
            }
          }
        }
        const issues = await exercisePlayer(root);
        if (issues.length) failures.push(`${locale} ${viewportName} ${diagramId}: ${issues.join('; ')}`);
        if (shotsDir && (locale === 'zh-HK' || locale === 'en') && viewportName === 'desktop') {
          await chooser.selectOption({ index: 0 });
          await page.waitForTimeout(40);
          await root.screenshot({ path: `${shotsDir}/${diagramId}-${locale}-desktop.png` });
        }
        if (shotsDir && locale === 'zh-HK' && viewportName === 'mobile' && diagramId === 'tang-three-departments') {
          await chooser.selectOption({ index: 3 });
          await page.waitForTimeout(40);
          await root.screenshot({ path: `${shotsDir}/${diagramId}-zh-HK-mobile.png` });
        }
      }
      await page.close();
      console.log(`Checked ${locale} ${viewportName} walkthroughs, zoom and questions.`);
    }
  }));
} finally {
  await browser.close();
  await server.stop();
}

if (failures.length) {
  if (shotsDir) writeFileSync(`${shotsDir}/diagram-qa-failures.txt`, failures.join('\n') + '\n');
  console.error(`diagram QA failed with ${failures.length} state(s):`);
  for (const failure of failures.slice(0, 40)) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`diagram QA: 0 overlaps, 0 clips, readable font sizes across ${diagrams.length} diagrams, all modes/steps, 3 locales, desktop and mobile.`);
