// Optional end-to-end checks against the production build, served at its Pages base.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { preview } from 'astro';
import { chromium } from 'playwright-core';
import { checkNameplates } from './check-nameplates.mjs';

const executablePath = process.env.CHROMIUM_PATH || ['/usr/bin/chromium', '/usr/bin/google-chrome'].find(existsSync);
const data = (name, grade = 's1') => JSON.parse(readFileSync(`src/data/${grade}/${name}.json`, 'utf8'));
const grades = ['s1', 's2', 's3'];
const periods = grades.flatMap((grade) => data('periods', grade).map((period) => ({ ...period, grade })));
const topics = grades.flatMap((grade) => data('topics', grade).map((topic) => ({ ...topic, grade })));
const juniorReadings = Object.assign({}, ...grades.map((grade) => data('readings', grade)));
const visuals = new Map(grades.flatMap((grade) => data('visuals', grade)).map((v) => [v.topicId, v]));
const figures = grades.flatMap((grade) => data('figures', grade));
const comics = grades.flatMap((grade) => data('comics', grade));
const glossary = grades.flatMap((grade) => data('glossary', grade));
const lookupExamples = [
  ['s1/qin-han/qin-unification/', 'qin-measures', 'commanderies'],
  ['s2/qing/qing-external-internal/', 'jiawu-nt', 'new-territories-lease'],
  ['s3/prc/reform-opening/', 'handover-basic-law', 'basic-law'],
];
const atlas = Object.assign({}, ...grades.map((grade) => data('maps', grade)));
const timeline = grades.flatMap((grade) => data('timeline', grade))
  .sort((a, b) => a.year - b.year || (a.month ?? 0) - (b.month ?? 0) || (a.day ?? 0) - (b.day ?? 0));
const { questions } = data('quizzes');
const photoStudies = grades.flatMap((grade) => data('quizzes', grade).questions.filter((q) => q.image?.notes));
const lessonSources = grades.flatMap((grade) => data('quizzes', grade).questions.filter((q) => q.source));
const errors = [];
// Astro can report the requested port even if it falls back to another one.
// Ask the OS for a free loopback port so a running dev server stays separate.
const probe = createServer().listen(0, '127.0.0.1');
await once(probe, 'listening');
const { port } = probe.address();
probe.close();
await once(probe, 'close');
const server = await preview({ logLevel: 'silent', server: { host: '127.0.0.1', port } });
const base = `http://127.0.0.1:${server.port}/hk-chhist/`;
let browser;

async function openPage(width, options = {}) {
  const page = await browser.newPage({ viewport: { width, height: 830 }, ...options });
  page.setDefaultTimeout(20000);
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()}: ${response.url()}`);
  });
  return page;
}

async function checkWidth(page) {
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Overflow on ${page.url()}`);
}

async function checkPeriodGuides(page, root) {
  for (const grade of grades) {
    const tab = page.locator(`[data-grade-tab="${grade}"]`);
    if (await tab.count()) await tab.click();
    const guide = page.locator(`#periods-${grade}`);
    assert(await guide.isVisible(), `#periods-${grade} should be visible`);
    const heading = await guide.locator('h2').innerText();
    assert.equal(await guide.locator('nav').getAttribute('aria-label'), heading);
    const expected = periods.filter((period) => period.grade === grade);
    assert.equal(await guide.locator('.period:has(svg path)').count(), expected.length);
    assert.deepEqual(await guide.locator('.period').evaluateAll((links) => links.map((link) => link.href)),
      expected.map((period) => `${root}${grade}/${period.id}/`));
    for (const [index, period] of expected.entries()) {
      const card = guide.locator('.guide > li').nth(index);
      await card.locator('summary').press('Space');
      assert.equal(await guide.locator('details[open]').count(), 1);
      assert.deepEqual(await card.locator('.topic-list a:visible').evaluateAll((links) => links.map((link) => link.href)),
        topics.filter((topic) => topic.periodId === period.id).map((topic) => `${root}${grade}/${period.id}/${topic.id}/`));
      await checkWidth(page);
    }
  }
  for (const grade of grades) {
    await page.goto(root + grade + '/');
    assert.deepEqual(await page.locator('.guide.jump a').evaluateAll((links) => links.map((link) => link.hash)),
      periods.filter((period) => period.grade === grade).map((period) => '#' + period.id));
    await page.locator('.guide.jump a').last().click();
    assert(await page.locator('section:target').isVisible());
    await checkWidth(page);
  }
  await page.goto(root);
}

async function checkMaps(page, root) {
  for (const period of periods) {
    await page.goto(`${root}${period.grade}/${period.id}/`);
    for (const map of atlas[period.mapId]) {
      const id = 'map-' + (map.id ?? map.topicId);
      await page.locator(`[data-map-switch][href="#${id}"]`).press('Enter');
      const active = page.locator('[data-map-view]:visible');
      assert.equal(await active.getAttribute('id'), id);
      if (map.reference) {
        assert.equal(await active.locator('.reference').getAttribute('href'), map.reference.url);
      }
      const links = await active.locator('.events a').evaluateAll((anchors) => anchors.map((a) => a.href));
      assert(links.length > 0, id);
      assert.deepEqual(links, timeline.filter((event) => event.mapId === (map.id ?? map.topicId))
        .map((event) => root + 'timeline/#event-' + event.id));
      assert.equal(await active.locator('.study-links a').last().getAttribute('href'), '#q-' + id);
      assert.equal(await page.locator('#q-' + id + ' .quiz-map image').getAttribute('href'),
        await active.locator('svg image').getAttribute('href'));
      await checkWidth(page);
      assert((await active.locator('.study-links a').first().getAttribute('href')).endsWith('#' + map.section));
      await active.locator('[data-toggle-labels]').click();
      const count = await active.locator('[data-place]').count();
      assert.equal(await active.locator('.pin:visible').count(), count);
      await active.locator('[data-place]').first().press('Space');
      assert.equal(await active.locator('.pin:visible').count(), count - 1);
      await active.locator('[data-toggle-labels]').click();
    }

    // A same-page fragment may initially target a hidden map.
    const first = 'map-' + atlas[period.mapId][0].topicId;
    await page.evaluate((id) => { location.hash = id; }, first);
    await page.waitForFunction((id) => {
      const box = document.getElementById(id).getBoundingClientRect();
      return box.height > 0 && box.top >= -1 && box.top < innerHeight / 2;
    }, first);
  }
}

async function checkPhoto(panel, photo, locale) {
  assert.equal(await panel.locator('img').getAttribute('alt'), photo.caption[locale]);
  assert.equal(await panel.locator('small a').first().getAttribute('href'), photo.url);
  assert(await panel.locator('.photo').evaluate(async (link) => {
    const image = link.querySelector('img');
    image.loading = 'eager';
    await image.decode();
    const box = image.getBoundingClientRect();
    const pins = link.querySelectorAll('b');
    return image.src === link.href && image.naturalWidth === +image.getAttribute('width')
      && image.naturalHeight === +image.getAttribute('height') && pins.length === 2 && [...pins].every((pin) => {
        const p = pin.getBoundingClientRect();
        return p.left >= box.left && p.right <= box.right && p.top >= box.top && p.bottom <= box.bottom;
      });
  }), photo.file);
}

async function checkLessonVisual(page, topic, locale) {
  const { section, map, photo, question, answer } = visuals.get(topic.id);
  const id = `visual-${topic.id}`;
  assert(await page.locator(`.shortcuts a[href="#${id}"]`).isVisible());
  const panel = page.locator(`#${section} #${id}`);
  assert.deepEqual(await panel.locator('svg .letter').allTextContents(), ['A', 'B']);
  assert(await panel.locator('svg').evaluate((svg) => {
    const bounds = svg.getBoundingClientRect();
    const labels = [...svg.querySelectorAll('text:not(.letter), circle')].map((node) => node.getBoundingClientRect());
    return labels.every((a, i) => a.left >= bounds.left && a.right <= bounds.right
      && a.top >= bounds.top && a.bottom <= bounds.bottom && labels.slice(i + 1).every((b) =>
        a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top));
  }), `Crowded map on ${page.url()}`);
  assert.deepEqual(await panel.locator('li span').allTextContents(),
    [...map.notes, ...photo.notes.map((n) => n.text)].map((text) => text[locale]));
  await checkPhoto(panel.locator('.photograph'), photo, locale);
  const studies = photoStudies.filter((q) => q.topicId === topic.id);
  assert(await page.locator('.shortcuts a[href="#photos"]').isVisible());
  assert.equal(await page.locator('.photo-gallery .photograph').count(), studies.length);
  for (const study of studies) {
    const card = page.locator(`.photo-gallery #photo-${study.id}`);
    await checkPhoto(card, study.image, locale);
    assert.deepEqual(await card.locator('li span').allTextContents(), study.image.notes.map((n) => n.text[locale]));
    assert.equal(await card.locator('.try-photo').getAttribute('href'), '#' + study.id);
    const quiz = page.locator('#' + study.id);
    assert.equal(await quiz.locator('img').getAttribute('src'), await card.locator('img').getAttribute('src'));
    assert.equal(await quiz.locator(`[data-explain] a[href$="#photo-${study.id}"]`).count(), 1);
  }
  assert.equal(await panel.locator('summary').textContent(), question[locale]);
  await panel.locator('summary').evaluate((summary) => summary.click());
  assert.equal(await panel.locator('details[open] p:visible').textContent(), answer[locale]);
}

async function checkStudyGuide(page, topic, locale) {
  const body = topic.sections.flatMap(section => section.body);
  const targets = [...body, ...topic.keyPoints].flatMap(p => p.point ? ['#study-' + p.point.id] : []);
  const exercises = body.flatMap(p => p.evidence ? [p.evidence] : []);
  const guide = page.locator('.outline');
  assert.deepEqual((await guide.locator('a.requirement').evaluateAll(nodes => nodes.map(a => a.hash))).sort(),
    targets.sort(), page.url());
  assert.deepEqual(await guide.locator('.elective a').evaluateAll(nodes => nodes.map(a => a.hash).sort()),
    Object.values(topic.electiveLinks ?? {}).map(id => '#study-' + id).sort(), page.url());
  assert(await page.locator('.outline a[href^="#"], .points a.requirement, .study-point a.return')
    .evaluateAll(nodes => nodes.every(a => document.getElementById(a.hash.slice(1)))), page.url());
  assert.deepEqual(await page.locator('.source-check > p:last-of-type').allTextContents(),
    exercises.map(e => e.question[locale]), page.url());
  assert.deepEqual(await page.locator('.source-check details p').allTextContents(),
    exercises.map(e => e.answer[locale]), page.url());
}

async function checkLessonGuideState(page) {
  const guide = page.locator('.lesson-guide > details');
  assert(await guide.evaluate(el => el.open === matchMedia('(min-width: 60rem)').matches), page.url());
}

async function openLessonGuide(page) {
  const guide = page.locator('.lesson-guide > details');
  if (await guide.getAttribute('open') === null) await guide.locator(':scope > summary').click();
  assert(await guide.locator('.shortcuts').isVisible(), page.url());
}

async function checkJuniorReading(page, root, topic, locale, lessonMaps) {
  const reading = juniorReadings[topic.id];
  const url = page.url();
  await checkLessonGuideState(page);
  assert.deepEqual(await page.locator('.lesson-guide > a:visible').evaluateAll(links => links.map(a => a.hash)),
    ['#period-overview', '#chapter-summary', '#self-check'], url);
  assert.equal(await page.locator('#period-overview p:visible').count(), 2, url);
  assert.deepEqual(await page.locator('.section-lead:visible').evaluateAll(leads => leads.map(p => p.closest('section').id)),
    topic.sections.map(section => section.id), url);
  assert(await page.locator(':is(#period-overview, .section-lead, #chapter-summary) a[data-term]').evaluateAll(links =>
    links.every(a => a.hash === '#term-' + a.dataset.term &&
      document.getElementById(a.getAttribute('aria-controls'))?.querySelector('.full-entry')?.href === a.href)), url);

  const source = page.locator('#reading-source');
  assert.equal(await source.locator('blockquote').textContent(), reading.source.original, url);
  assert.equal(await source.locator('figcaption a').getAttribute('href'), reading.source.url, url);
  assert.equal(await source.locator('.gloss').textContent(), reading.source.reading[locale], url);
  const maps = page.locator('#reading-maps .map-pair figure');
  assert.equal(await maps.locator('svg:visible').count(), 2, url);
  assert.deepEqual(await maps.evaluateAll(figures => figures.map(figure => ({
    href: figure.querySelector('h5 a').href,
    labels: [...figure.querySelectorAll('svg .map-pin text')].map(t => t.textContent),
    notes: [...figure.querySelectorAll('figcaption li')].map(li => li.textContent),
  }))), reading.maps.pair.map(({ map, pins }) => {
    const study = lessonMaps.find(m => (m.id ?? m.topicId) === map);
    return {
      href: `${root}${topic.grade}/${topic.periodId}/#map-${map}`,
      labels: pins.map((_, i) => String(i + 1)),
      notes: pins.map(pin => study.points[pin.point].label[locale] + ' · ' + pin.text[locale]),
    };
  }), url);
  for (const kind of ['source', 'maps']) {
    const study = page.locator('#reading-' + kind);
    assert.equal(await study.locator('.prompt').textContent(), reading[kind].question[locale], url);
    assert.equal(await study.locator('details:not([open]) > p').textContent(), reading[kind].answer[locale], url);
  }

  assert(reading.milestones.length >= 4 && reading.milestones.length <= 6, url);
  assert.deepEqual(await page.locator('#milestones li a:visible').evaluateAll(links => links.map(a => a.href)),
    reading.milestones.map(id => root + 'timeline/#event-' + id), url);
  assert.deepEqual(await page.locator('#chapter-summary > p:visible').allTextContents(), reading.summary.map(p => p[locale]), url);
  assert.equal(await page.locator('#chapter-summary tbody tr:visible').count(), 3, url);
  if (locale === 'en') {
    assert(await page.locator(':is(.study-table, .summary-table) td').evaluateAll(cells => cells.every(cell => {
      const label = cell.querySelector('.mobile-label');
      return label.textContent === cell.closest('table').tHead.rows[0].cells[cell.cellIndex].textContent
        && Boolean(label.getClientRects().length) === matchMedia('(max-width: 42rem)').matches;
    })), url);
  }
}

async function checkTermLinks(page, root, width) {
  const locale = await page.locator('html').getAttribute('lang');
  for (const size of [width, width < 800 ? 1200 : 320]) {
    await page.setViewportSize({ width: size, height: 830 });
    for (const topic of topics) {
      await page.goto(`${root}${topic.grade}/${topic.periodId}/${topic.id}/`);
      await checkWidth(page);
      await checkStudyGuide(page, topic, locale);
      const lessonMaps = Object.values(atlas).flat().filter((map) => map.topicId === topic.id);
      await checkJuniorReading(page, root, topic, locale, lessonMaps);
      await openLessonGuide(page);
      await checkWidth(page);
      await checkLessonVisual(page, topic, locale);
      assert.equal(await page.locator('.study-table tbody tr').count(), 3);
      assert((await page.locator('[data-quiz-q]').count()) >= 23);
      assert.deepEqual(await page.locator('.shortcuts .map-link').evaluateAll((links) => links.map((a) => a.href)),
        lessonMaps.map((map) => `${root}${topic.grade}/${topic.periodId}/#map-${map.id ?? topic.id}`));
      assert(await page.locator(`#q-map-explore-${topic.id} .quiz-map`).isVisible());
      const passages = await page.locator('[data-quiz-q] .source blockquote').evaluateAll((nodes) =>
        nodes.map((node) => '#' + node.closest('[data-quiz-q]').id));
      assert(passages.length >= 3);
      assert.deepEqual(await page.locator('.shortcuts .source-link').evaluateAll((links) =>
        links.map((link) => link.hash)), passages);
      assert(await page.locator(`#q-route-${topic.id} .quiz-map`).isVisible());
      const image = page.locator(`#q-photo-${topic.id} img`);
      assert.equal(await page.locator(`#q-look-${topic.id} img`).getAttribute('src'), await image.getAttribute('src'));
      const second = page.locator(`#q-scene-${topic.id} img`);
      assert.notEqual(await second.getAttribute('src'), await image.getAttribute('src'));
      await second.evaluate((img) => { img.loading = 'eager'; return img.decode(); });
      const map = page.locator(`#q-map-detail-${topic.id} .quiz-map`);
      assert(await map.isVisible());
      assert.notEqual(await map.locator('desc').textContent(), await page.locator(`#q-map-${topic.id} desc`).textContent());
      await image.evaluate((img) => { img.loading = 'eager'; return img.decode(); });
      assert(await image.evaluate((img) => img.naturalWidth === Number(img.getAttribute('width'))));
      assert(await page.locator(`#q-map-${topic.id} .quiz-map`).isVisible());
      const links = await page.locator('a[id^="word-"][data-term]').evaluateAll((nodes) => nodes.map((node) => {
        const dialog = document.getElementById(node.getAttribute('aria-controls'));
        return {
          section: node.closest('section').id,
          id: node.dataset.term,
          label: node.textContent,
          href: node.href,
          dialogHref: dialog.querySelector('.full-entry').href,
          short: dialog.querySelector('p').textContent,
          example: dialog.querySelector('.example p').textContent,
        };
      }));
      assert.equal(links.length, topic.sections.reduce((n, s) => n + Object.keys(s.terms).length, 0));
      for (const link of links) {
        const term = glossary.find((term) => term.id === link.id);
        const section = topic.sections.find((s) => s.id === link.section);
        assert.equal(link.label, section.terms[term.id][locale]);
        assert.equal(link.href, root + 'glossary/#term-' + term.id);
        assert.equal(link.dialogHref, link.href);
        assert.equal(link.short, term.short[locale]);
        assert.equal(link.example, term.example[locale]);
      }
      assert.deepEqual(await page.locator('.explanation > h4:visible').allTextContents(),
        topic.sections.map((s) => s.explanation.title[locale]));
      assert.deepEqual(await page.locator('.explanation > p:visible').allTextContents(),
        topic.sections.flatMap((s) => s.explanation.paragraphs.map((p) => p[locale])));
      const readingLinks = await page.locator('.reading-source').evaluateAll((links) =>
        links.map((link) => [link.closest('section').id, link.hash]));
      const sources = lessonSources.filter((q) => q.topicId === topic.id);
      assert.deepEqual(readingLinks.sort(), sources.map((q) => [q.noteAnchor, '#' + q.id]).sort());
      assert.equal(await page.locator('.case-study > h4:visible').count(), topic.sections.length);
      assert.equal(await page.locator('.section-dates:has(a) summary').count(), topic.sections.length);
      assert.equal(await page.locator('.compare').count(), topic.sections.filter((s) => s.comparison).length);
    }
  }
  await page.setViewportSize({ width, height: 830 });
  for (const [path, section, id] of lookupExamples) {
    await checkLookup(page, root, width, path, section, id);
  }
}

async function checkLookup(page, root, width, path, section, id) {
  await page.goto(root + path + '#' + section);
  const term = page.locator(`#${section} a[id^="word-"][data-term="${id}"]`);
  await term.evaluate((el) => el.scrollIntoView({ block: 'center' }));
  const dialog = page.getByRole('dialog');
  await term.focus();
  const position = await page.evaluate(() => scrollY);
  await term.press('Enter');
  assert(await dialog.locator('button').evaluate((el) => document.activeElement === el));
  const pronunciation = dialog.locator('[data-pronunciation=yue]');
  await pronunciation.press('Enter');
  assert.equal(await pronunciation.getAttribute('aria-pressed'), 'true');
  await page.keyboard.press('Escape');
  await page.waitForSelector('dialog [aria-pressed=true]', { state: 'detached' });
  assert(await term.evaluate((el) => document.activeElement === el));
  assert.equal(await page.evaluate(() => scrollY), position);
  if (width < 800) await term.tap();
  else await term.click();
  await dialog.locator('button').click();
  assert(await term.evaluate((el) => document.activeElement === el));
  await term.press('Enter');
  await dialog.locator('.full-entry').press('Enter');
  await page.waitForURL(root + 'glossary/#term-' + id);
  const entry = page.locator('#term-' + id);
  assert.equal(await entry.locator('.more a').first().evaluate((a) => a.href), root + path + '#' + section);
  assert(await entry.evaluate((el) => el.matches(':target') && el.getBoundingClientRect().top < innerHeight));
  await page.locator('[data-recall]').click();
  assert(await entry.locator('.example').isHidden());
  await entry.locator('[data-reveal-memory]').click();
  assert(await entry.locator('.example').isVisible());
  await page.goBack();
  await page.waitForFunction(({ id, position }) => document.activeElement.dataset.term === id && scrollY === position, { id, position });
  await page.emulateMedia({ media: 'print' });
  await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  assert.equal(await page.locator('.terms details:not([open])').count(), 0);
  assert.equal(await term.evaluate((el) => getComputedStyle(el).textDecorationLine), 'none');
  assert(await page.locator('.compare').isVisible());
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  await page.emulateMedia({ media: 'screen' });
  assert.equal(await page.locator('.terms details[open]').count(), 0);
}

async function checkGradeNavigation(page, root) {
  for (const grade of ['s2', 's3']) {
    const { questions, sets } = data('quizzes', grade);
    const first = questions[0];
    await page.goto(root + 'revision/');
    await page.locator('[data-filter=grade]').selectOption(grade);
    assert.equal(await page.locator('[data-item]:visible').count(), sets.length);
    await page.locator('[data-filter=period]').selectOption(first.periodId);
    assert.equal(await page.locator('[data-item]:visible').count(), sets.filter((s) => s.periodId === first.periodId).length);
    await page.locator(`[data-item] a[href$="/revision/topic-${first.topicId}/"]`).click();
    await answer(page, first, true);
    await page.locator(`#${first.id} [data-explain] a`).first().click();
    assert(page.url().endsWith(`/${grade}/${first.periodId}/${first.topicId}/#${first.noteAnchor}`));
    await checkWidth(page);
    await openLessonGuide(page);
    await page.locator(`.shortcuts a[href="#visual-${first.topicId}"]`).click();
    assert(await page.locator('.lesson-visual:target svg').isVisible());
    await checkLessonGuideState(page);
    await openLessonGuide(page);
    await page.locator(`.shortcuts a[href$="#map-${first.topicId}"]`).click();
    assert(await page.locator(`#map-${first.topicId} svg`).isVisible());
    await checkWidth(page);
    for (const name of ['timeline', 'figures', 'glossary']) {
      await page.goto(root + name + '/');
      await page.locator('[data-filter=grade]').selectOption(grade);
      assert.equal(await page.locator('[data-item]:visible').count(), data(name, grade).length);
    }
  }
}

async function checkPronunciation(page, root) {
  await page.goto(root + 'glossary/');
  assert.equal(await page.locator('[data-pronunciation]').count(), glossary.length * 2);
  assert(!await page.evaluate(() => performance.getEntriesByType('resource').some((r) => r.name.endsWith('.mp3'))));
  const term = page.locator('#term-commanderies');
  for (const query of ['jùn xiàn zhì', 'junxianzhi', 'gwan6 jyun6 zai3', 'gwanjyunzai']) {
    await page.locator('[data-filter=query]').fill(query);
    assert(await term.isVisible());
  }
  for (const lang of ['yue', 'cmn']) {
    const link = term.locator('[data-pronunciation=' + lang + ']');
    const request = page.waitForResponse((res) => res.url().endsWith('commanderies-' + lang + '.mp3'));
    await link.press('Space');
    assert((await request).ok());
    assert.equal(await term.locator('[aria-pressed=true]').count(), 1);
  }
  await page.waitForSelector('#term-commanderies [aria-pressed=true]', { state: 'detached' });
  assert(await term.locator('[role=alert]').isHidden());
}

async function checkFigureReadings(page, root) {
  await page.goto(root + 'figures/');
  assert.equal(await page.locator('[data-pronunciation]').count(), figures.length * 2);
  const names = await page.locator('[data-memory]').evaluateAll((entries) => entries.map((row) => ({
    id: row.id,
    readings: Array.from(row.querySelectorAll('[data-pronunciation]'), (el) =>
      [el.getAttribute('href'), el.querySelector('[lang]').textContent]),
  })));
  for (const { id, readings } of names) {
    const figure = figures.find((f) => id === 'name-' + f.id);
    const path = 'https://kochiuyu.github.io/hk-chhist-audio-2/pronunciation/figures/' + (figure.audioId ?? figure.id);
    assert.deepEqual(readings, [[path + '-yue.mp3', figure.jyutping], [path + '-cmn.mp3', figure.pinyin]]);
  }

  const card = page.locator('#person-confucius');
  for (const query of ['kǒng zǐ', 'kongzi', 'hung2 zi2', 'hungzi']) {
    await page.locator('[data-filter=query]').fill(query);
    assert(await card.isVisible());
  }
  const cantonese = card.locator('[data-pronunciation=yue]');
  await cantonese.press('Enter');
  assert.equal(await cantonese.getAttribute('aria-pressed'), 'true');
  await page.locator('[data-recall]').click();
  assert(await cantonese.isHidden());
  assert.equal(await cantonese.getAttribute('aria-pressed'), 'false');
  await card.locator('[data-reveal-memory]').click();
  assert(await cantonese.isVisible());
  await card.locator('a.more[href$="figures/confucius/"]').click();
  await page.waitForURL(root + 'figures/confucius/');
  const mandarin = page.locator('[data-pronunciation=cmn]');
  await mandarin.press('Space');
  assert.equal(await mandarin.getAttribute('aria-pressed'), 'true');
  await page.waitForSelector('[data-pronunciation][aria-pressed=true]', { state: 'detached' });
  assert(await page.locator('.readings [role=alert]').isHidden());
  await checkWidth(page);
}

async function checkFilters(page, root) {
  for (const [path, query] of [['timeline', '757'], ['figures', '孔子'], ['glossary', '造纸']]) {
    await page.goto(root + path + '/');
    await checkWidth(page);
    const visible = page.locator('[data-item]:visible');
    const total = await visible.count();
    await page.locator('[data-filter=query]').fill(query);
    await page.waitForURL(/[?&]query=/);
    await page.reload();
    const found = await visible.count();
    assert(found > 0 && found < total);
    await page.locator('[data-recall]').click();
    assert.equal(await page.locator('[data-memory]:visible').count(), 0);
    await page.locator('[data-reveal-memory]:visible').first().press('Space');
    assert.equal(await page.locator('[data-memory]:visible').count(), 1);
    await page.locator('[data-clear-filters]').click();
    assert.equal(await visible.count(), total);
  }
}

async function checkPlaces(page, root) {
  const placesNav = page.locator('#main-menu a[href$="/places/"]');
  assert.equal(await placesNav.count(), 1);
  await page.goto(root + 'places/');
  await page.waitForSelector('[data-places-ready="true"]');
  assert.equal(await page.locator('#main-menu a[aria-current="page"]').getAttribute('href'), new URL(root + 'places/').pathname);
  assert.equal(await page.locator('[data-place-card]').count(), 25);
  assert.equal(await page.locator('[data-place-row]').count(), 25);
  assert.equal(await page.locator('[data-places-period]').count(), 15);
  assert.equal(await page.locator('[data-place-cluster]').count(), 4);
  assert.equal(await page.locator('[data-places-canvas]').getAttribute('data-lod-tier'), '1');
  await page.locator('[data-places-cluster-toggle]').click();
  await waitForPlacesIdle(page);
  const nationalPins = await page.locator('[data-place-pin]:not(.is-hidden)').count();
  assert(nationalPins >= 16 && nationalPins <= 22, `National all-pins view should show 16–22 hubs, found ${nationalPins}`);
  await checkPlaceLabels(page);
  await page.locator('[data-places-cluster-toggle]').click();
  await waitForPlacesIdle(page);
  assert.equal(await page.locator('[data-place-cluster]').count(), 4);
  await page.locator('[data-places-search]').fill(root.includes('/en/') ? "Chang'an" : '長安');
  await page.waitForTimeout(200);
  assert.equal(await page.locator('[data-place-pin]:not(.is-hidden)').count(), 1);
  assert.equal(await page.locator('[data-place-pin="xian"]').evaluate((node) => node.classList.contains('is-hidden')), false);
  await page.locator('[data-place-pin="xian"]').click({ force: true });
  await waitForPlacesIdle(page);
  assert(await page.locator('[data-places-detail]').isVisible());
  assert.match(await page.locator('[data-places-modern]').innerText(), root.includes('/en/') ? /Xi.?an/ : /西安/);
  assert(await page.locator('[data-places-visitable]').isVisible());
  assert.match(await page.locator('[data-places-visitable-name]').innerText(), root.includes('/en/') ? /Xi.?an City Wall/ : /西安城[牆墙]/);
  assert.equal(await page.locator('[data-place-card="xian"] img').count(), 1);
  assert.match(await page.locator('[data-place-card="xian"] .places-sites-badge').textContent(), root.includes('/en/') ? /9 sites/ : root.includes('/zh-cn/') ? /9 处古迹/ : /9 處古蹟/);
  assert(await page.locator('[data-places-gallery]').isVisible());
  assert.match(await page.locator('[data-places-gallery-count]').innerText(), /1\s*\/\s*9/);
  const xianAuto = await page.evaluate(() => document.querySelector('[data-places]').__placesMap.getLod());
  assert(xianAuto.zoom >= 14, `Clicking Xi'an should auto-zoom to tier 5, zoom ${xianAuto.zoom}`);
  assert.equal(await page.locator('[data-places-canvas]').getAttribute('data-lod-tier'), '5');
  assert((xianAuto.landmarks || []).length >= 8, `Xi'an auto-zoom should show landmark pins, found ${(xianAuto.landmarks || []).length}`);
  await page.locator('[data-places-gallery-next]').click();
  assert.match(await page.locator('[data-places-gallery-count]').innerText(), /2\s*\/\s*9/);
  assert.match(await page.locator('[data-places-visitable-name]').innerText(), root.includes('/en/') ? /Giant Wild Goose Pagoda/ : /大雁塔/);
  const afterGallery = await page.evaluate(() => document.querySelector('[data-places]').__placesMap.getLod());
  assert(afterGallery.zoom >= 14, `Gallery paging should keep the landmark zoom, zoom ${afterGallery.zoom}`);
  await page.locator('[data-places-zoom-landmarks]').click();
  await waitForPlacesIdle(page);
  const xianLod = await page.evaluate(() => document.querySelector('[data-places]').__placesMap.getLod());
  assert(xianLod.zoom >= 14, `Zoom to landmarks should reach tier 5, zoom ${xianLod.zoom}`);
  assert.equal(await page.locator('[data-places-canvas]').getAttribute('data-lod-tier'), '5');
  assert((xianLod.landmarks || []).length >= 8, `Xi'an tier 5 should show landmark pins, found ${(xianLod.landmarks || []).length}`);
  await checkLandmarkLabels(page);
  await checkCapitalAutoZoom(page);
  await page.locator('[data-places-search]').fill(root.includes('/en/') ? 'Chaoge' : '朝歌');
  await page.waitForTimeout(200);
  assert.equal(await page.locator('[data-place-pin]:not(.is-hidden)').count(), 1);
  await page.locator('[data-place-pin="chaoge"]').click({ force: true });
  assert(await page.locator('[data-places-visitable]').isVisible());
  assert.match(await page.locator('[data-places-visitable-badge]').innerText(), root.includes('/en/') ? /Illustrated scene/ : root.includes('/zh-cn/') ? /港漫场景插画/ : /港漫場景插畫/);
  assert.match(await page.locator('[data-places-visitable-illustration-credit]').innerText(), root.includes('/en/') ? /Original historical illustration/ : root.includes('/zh-cn/') ? /原创港漫历史插画/ : /原創港漫歷史插畫/);
  assert.equal(await page.locator('[data-place-card="chaoge"] img').count(), 1);
  await page.locator('[data-places-search]').fill('');
  await page.waitForTimeout(200);
  await page.locator('[data-places-region="hongkong"]').click();
  await waitForPlacesIdle(page);
  assert.equal(await page.locator('[data-place-pin]:not(.is-hidden)').count(), 21);
  await checkPlaceLabels(page);
  await page.locator('[data-places-region="jiangnan"]').click();
  await waitForPlacesIdle(page);
  const jiangnanLod = await page.evaluate(() => document.querySelector('[data-places]').__placesMap.getLod());
  assert(jiangnanLod.zoom >= 1.8 && jiangnanLod.zoom < 3.8, `Jiangnan preset should land in the regional tier, zoom ${jiangnanLod.zoom}`);
  assert(jiangnanLod.shown >= 12 && jiangnanLod.shown <= 28, `Jiangnan regional view should stay calm, shown ${jiangnanLod.shown}`);
  assert(jiangnanLod.shown < jiangnanLod.available, 'Jiangnan regional view should hide secondary sites');
  assert.match(await page.locator('[data-places-pin-count]').innerText(), root.includes('/en/') ? /Zoom in for more/ : /放大查看更多/);
  await checkPlaceLabels(page);
  await page.locator('[data-places-region="all"]').click();
  await waitForPlacesIdle(page);
  await page.locator('[data-places-cluster-toggle]').click();
  await waitForPlacesIdle(page);
  await page.locator('[data-places-period="tang"]').click();
  await waitForPlacesIdle(page);
  assert.equal(await page.locator('[data-place-cluster]').count(), 0);
  assert.equal(await page.locator('[data-places-period="tang"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('[data-places-period="all"]').getAttribute('aria-pressed'), 'false');
  assert.equal(await page.locator('[data-place-label="xian"]').textContent(), root.includes('/en/') ? 'Chang’an' : root.includes('/zh-cn/') ? '长安' : '長安');
  assert.equal(await page.locator('[data-place-pin="xian"]').evaluate((node) => node.classList.contains('is-hidden')), false);
  assert.equal(await page.locator('[data-place-pin="luoyang"]').evaluate((node) => node.classList.contains('is-hidden')), false);
  assert.equal(await page.locator('[data-place-pin="yangzhou"]').evaluate((node) => node.classList.contains('is-hidden')), false);
  assert.equal(await page.locator('[data-place-pin="guangzhou"]').evaluate((node) => node.classList.contains('is-hidden')), false);
  assert.equal(await page.locator('[data-place-pin="dunhuang"]').evaluate((node) => node.classList.contains('is-hidden')), false);
  await checkPlaceLabels(page);
  await page.locator('[data-places-period="tang"]').click();
  await waitForPlacesIdle(page);
  await page.locator('[data-places-period="sui"]').click();
  await waitForPlacesIdle(page);
  assert.equal(await page.locator('[data-place-label="xian"]').textContent(), root.includes('/en/') ? 'Daxing' : root.includes('/zh-cn/') ? '大兴' : '大興');
  await page.locator('[data-places-period="tang"]').click();
  await waitForPlacesIdle(page);
  assert.equal(await page.locator('[data-places-period="sui"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('[data-places-period="tang"]').getAttribute('aria-pressed'), 'true');
  assert.match(await page.locator('[data-places-count]').textContent(), root.includes('/en/') ? /relevant places/ : /相關地點|相关地点/);
  const xianSuiTang = await page.locator('[data-place-row="xian"] [data-period-name]').textContent();
  assert.match(xianSuiTang, root.includes('/en/') ? /Daxing\s*→\s*Chang/ : root.includes('/zh-cn/') ? /大兴\s*→\s*长安/ : /大興\s*→\s*長安/);
  await page.locator('[data-places-period="sui"]').click();
  await page.locator('[data-places-period="tang"]').click();
  await waitForPlacesIdle(page);
  assert.equal(await page.locator('[data-places-period="all"]').getAttribute('aria-pressed'), 'true');
  await page.locator('[data-places-period="qin"]').click();
  await waitForPlacesIdle(page);
  await page.locator('[data-places-search]').fill(root.includes('/en/') ? 'Shenzhen' : '深圳');
  await page.waitForTimeout(250);
  assert.equal(await page.locator('[data-place-pin="shenzhen"]:not(.is-hidden)').count(), 0);
  await page.locator('[data-places-search]').fill('');
  await page.waitForTimeout(250);
  const qinCount = await page.locator('[data-places-count]').textContent();
  assert.match(qinCount, root.includes('/en/') ? /relevant places/ : /相關地點|相关地点/);
  await page.locator('[data-places-period="han"]').click();
  await waitForPlacesIdle(page);
  assert.equal(await page.locator('[data-places-period="qin"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('[data-places-period="han"]').getAttribute('aria-pressed'), 'true');
  const qinHanCount = await page.locator('[data-places-count]').textContent();
  assert.notEqual(qinCount, qinHanCount);
  await page.locator('[data-places-period="all"]').click();
  await waitForPlacesIdle(page);
  await checkWidth(page);
  await checkPlaceLabels(page);
  await page.locator('[data-places-period="northern-song"]').click();
  await waitForPlacesIdle(page);
  assert.equal(await page.locator('[data-place-label="kaifeng"]').textContent(), root.includes('/en/') ? 'Dongjing (Bianjing)' : root.includes('/zh-cn/') ? '东京（汴京）' : '東京（汴京）');
  await checkPlaceLabels(page);
  await page.locator('[data-places-period="southern-song"]').click();
  await waitForPlacesIdle(page);
  assert.equal(await page.locator('[data-place-pin="kaifeng"]').evaluate((node) => node.classList.contains('is-hidden')), false);
  assert.equal(await page.locator('[data-place-pin="hangzhou"]').evaluate((node) => node.classList.contains('is-hidden')), false);
  await page.locator('[data-places-period="all"]').click();
  await waitForPlacesIdle(page);
  if (await page.locator('[data-place-cluster]').count() !== 4) {
    await page.locator('[data-places-cluster-toggle]').click();
    await waitForPlacesIdle(page);
  }
  assert.equal(await page.locator('[data-place-cluster]').count(), 4);
}

async function waitForPlacesIdle(page) {
  await page.waitForFunction(() => {
    const root = document.querySelector('[data-places]');
    return root && root.getAttribute('data-places-ready') === 'true' && !root.hasAttribute('data-places-animating');
  });
}

async function checkCapitalAutoZoom(page) {
  const capitals = [
    ['beijing', 9],
    ['xian', 9],
    ['nanjing', 8],
    ['luoyang', 7],
    ['hangzhou', 7],
    ['guangzhou', 8],
    ['kaifeng', 7],
    ['suzhou', 7],
    ['chengdu', 7],
    ['shanghai', 8],
  ];
  await page.locator('[data-places-search]').fill('');
  await page.waitForTimeout(200);
  for (const [id, count] of capitals) {
    await page.evaluate((placeId) => document.querySelector('[data-places]').__placesMap.selectPlace(placeId), id);
    await waitForPlacesIdle(page);
    const lod = await page.evaluate(() => document.querySelector('[data-places]').__placesMap.getLod());
    assert(lod.zoom >= 14, `${id} auto-zoom should reach tier 5, zoom ${lod.zoom}`);
    assert((lod.landmarks || []).length >= count, `${id} should show ${count} landmarks, found ${(lod.landmarks || []).length}`);
    assert.equal((lod.landmarkLabels || []).length, (lod.landmarks || []).length, `${id} should label every visible landmark`);
    await checkLandmarkLabels(page);
  }
  await page.locator('[data-places-zoom="reset"]').click();
  await waitForPlacesIdle(page);
  if (await page.locator('[data-places-cluster-toggle]').getAttribute('aria-pressed') !== 'true') {
    await page.locator('[data-places-cluster-toggle]').click();
    await waitForPlacesIdle(page);
  }
}

async function checkLandmarkLabels(page) {
  await waitForPlacesIdle(page);
  const boxes = await page.locator('[data-landmark-label]').evaluateAll((labels) => labels
    .filter((label) => {
      const pin = label.closest('[data-landmark-pin]');
      return pin && !pin.classList.contains('is-hidden') && !pin.classList.contains('is-label-hidden');
    })
    .map((label) => ({
      id: label.getAttribute('data-landmark-label'),
      x: Number(label.dataset.boxX),
      y: Number(label.dataset.boxY),
      w: Number(label.dataset.boxW),
      h: Number(label.dataset.boxH),
    })));
  const view = await page.locator('[data-places-canvas]').evaluate((canvas) => {
    const [x, y, width, height] = String(canvas.dataset.viewBox || canvas.dataset.homeViewbox || '0 0 100 100').trim().split(/\s+/).map(Number);
    return { x, y, width, height };
  });
  for (const box of boxes) {
    assert(Number.isFinite(box.x) && Number.isFinite(box.y) && box.w > 0 && box.h > 0, `Missing landmark label box ${box.id}`);
    assert(box.x >= view.x - 1 && box.y >= view.y - 1 && box.x + box.w <= view.x + view.width + 1 && box.y + box.h <= view.y + view.height + 1, `Clipped landmark label ${box.id}`);
  }
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i];
      const b = boxes[j];
      const hit = a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
      assert(!hit, `Overlapping landmark labels ${a.id} and ${b.id}`);
    }
  }
}

async function checkPlaceLabels(page) {
  await waitForPlacesIdle(page);
  const boxes = await page.locator('[data-place-label]').evaluateAll((labels) => labels
    .filter((label) => {
      const pin = label.closest('[data-place-pin]');
      return pin && !pin.classList.contains('is-hidden') && !pin.classList.contains('is-label-hidden');
    })
    .map((label) => ({
      id: label.getAttribute('data-place-label'),
      x: Number(label.dataset.boxX),
      y: Number(label.dataset.boxY),
      w: Number(label.dataset.boxW),
      h: Number(label.dataset.boxH),
    })));
  const view = await page.locator('[data-places-canvas]').evaluate((canvas) => {
    const [x, y, width, height] = String(canvas.dataset.viewBox || canvas.dataset.homeViewbox || '0 0 100 100').trim().split(/\s+/).map(Number);
    return { x, y, width, height };
  });
  for (const box of boxes) {
    assert(Number.isFinite(box.x) && Number.isFinite(box.y) && box.w > 0 && box.h > 0, `Missing label box ${box.id}`);
    assert(box.x >= view.x - 1 && box.y >= view.y - 1 && box.x + box.w <= view.x + view.width + 1 && box.y + box.h <= view.y + view.height + 1, `Clipped label ${box.id}`);
  }
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i];
      const b = boxes[j];
      const hit = a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
      assert(!hit, `Overlapping labels ${a.id} and ${b.id}`);
    }
  }
}

async function checkEvents(page, root) {
  const eventsNav = page.locator('#main-menu a[href$="/events/"]');
  assert.equal(await eventsNav.count(), 1);
  await page.goto(root + 'events/');
  await checkWidth(page);
  assert.equal(await page.locator('#main-menu a[aria-current="page"]').getAttribute('href'), new URL(root + 'events/').pathname);
  assert.equal(await page.locator('h1').innerText(), root.includes('/en/') ? 'Important events' : '重要事件');
  assert.equal(await page.locator('.period-block').count(), 9);
  assert.equal(await page.locator('#event-row-feudal-effects-841bc').count(), 1);
  assert.equal(await page.locator('#event-row-late-tang-805').count(), 1);
  for (const id of [
    'plural-unity-7000bc',
    'plural-unity-5000bc',
    'xia-shang-zhou-1800bc',
    'yinxu-workshops',
    'lu-acreage-tax',
    'nine-ranks',
    'northern-wei-land',
    'three-heads',
    'kaihuang-law',
    'grotto-art-460',
    'tuen-mun-tang',
    'late-ming-1581',
  ]) {
    assert.equal(await page.locator(`#event-row-${id}`).count(), 1, `missing important event ${id}`);
  }
  const noneLabel = root.includes('/en/') ? 'None yet' : '未有';
  assert((await page.locator('.pill-none').filter({ hasText: noneLabel }).count()) > 0);
  const comicLabel = root.includes('/en/') ? 'Comic' : root.includes('/zh-cn/') ? '漫画' : '漫畫';
  const diagramLabel = root.includes('/en/') ? 'Diagram' : root.includes('/zh-cn/') ? '图解' : '圖解';
  const simulationLabel = root.includes('/en/') ? 'Simulation' : root.includes('/zh-cn/') ? '模拟' : '模擬';
  assert((await page.locator('#event-row-kaihuang-law .pill-comic').count()) > 0);
  assert.equal(await page.locator('#event-row-grotto-art-460 .pill-diagram').innerText(), diagramLabel);
  assert.equal(await page.locator('#event-row-tuen-mun-tang .pill-simulation').innerText(), simulationLabel);
  assert.equal(await page.locator('#event-row-xia-start .pill-comic').innerText(), comicLabel);
  const total = await page.locator('[data-event-row]').count();
  assert(total > 237, `expected expanded important-event table, got ${total}`);
  await page.locator('[data-events-filter="comic"]').click();
  const comicRows = await page.locator('[data-event-row]:visible').count();
  assert(comicRows > 0 && comicRows < total);
  await page.locator('[data-events-filter="diagram"]').click();
  const diagramRows = await page.locator('[data-event-row]:visible').count();
  assert(diagramRows > 0 && diagramRows < total);
  await page.locator('[data-events-filter="simulation"]').click();
  const simulationRows = await page.locator('[data-event-row]:visible').count();
  assert(simulationRows > 0 && simulationRows < total);
  await page.locator('[data-events-filter="needs-comic"]').click();
  const needsComic = await page.locator('[data-event-row]:visible').count();
  assert(needsComic > 0 && needsComic < total);
  assert.equal(await page.locator('[data-event-row]:visible .pill-comic').count(), 0);
  await page.locator('[data-events-filter="all"]').click();
  assert.equal(await page.locator('[data-event-row]:visible').count(), total);
  await checkWidth(page);
  await page.locator('#event-row-xia-start a.pill-comic').click();
  await page.waitForURL(/\/s1\/prehistoric-xia-shang-zhou\/origin-of-chinese-ethnicities\/#comic-yu-shang-dynasties$/);
  await page.goto(root + 'events/');
  await page.locator('#event-row-grotto-art-460 a.pill-diagram').click();
  await page.waitForURL(/#diagram-cave-temples-cultural-exchange$/);
  await page.goto(root + 'events/');
  await page.locator('#event-row-tuen-mun-tang a.pill-simulation').click();
  await page.waitForURL(/#sim-tang-guangzhou-tuen-mun$/);
  await page.goto(root + 'events/');
  const viewport = page.viewportSize();
  await page.setViewportSize({ width: 390, height: 844 });
  await checkWidth(page);
  if (viewport) await page.setViewportSize(viewport);
}

async function checkTimeline(page, root) {
  await page.goto(root + 'timeline/');
  const rows = page.locator('.timeline [data-item]');
  const ordered = await rows.evaluateAll((items) => items.map((item) => item.id));
  assert.deepEqual(ordered, timeline.map((event) => 'event-' + event.id));
  const maps = await rows.evaluateAll((items) => items.map((item) => [
    item.id, item.querySelector('.study a[href*="#map-"]')?.hash,
  ]));
  const destinations = new Map(maps);
  for (const event of timeline) {
    if (event.mapId) assert.equal(destinations.get('event-' + event.id), '#map-' + event.mapId);
  }
  for (const [first, next] of [
    ['weihai-fall', 'revolution-hk-1895'],
    ['yuan-oath', 'warlords-1912-2'],
    ['surrender-nanjing', 'hk-occupation-1945'],
    ['tianjin-assault', 'beiping-agreement'],
    ['peace-draft', 'civil-war-overview-1949'],
  ]) {
    const pos = ordered.indexOf('event-' + first);
    assert(pos >= 0 && pos < ordered.indexOf('event-' + next), first + ' must precede ' + next);
  }
  await page.locator('#timeline-level').selectOption('supplement');
  await page.reload();
  assert.equal(await page.locator('.timeline [data-item]:visible').count(),
    timeline.filter((event) => event.level === 'supplement').length);
  await page.goto(root + 's3/republic-of-china/#timeline');
  const ids = await rows.evaluateAll((items) => items.map((item) => item.id));
  assert(ids.includes('event-demands-1915') && ids.indexOf('event-demands-1915') < ids.indexOf('event-yuan-death-1916'));
  const first = rows.first();
  await first.locator('summary').press('Enter');
  assert(await first.locator('.explanation').isVisible());
  assert.equal(await first.locator('.study a').count(), 4);
  const expand = page.locator('[data-expand-timeline]');
  await expand.click();
  assert.equal(await page.locator('.timeline details[open]').count(), ids.length);
  await checkWidth(page);
  await expand.click();
  assert.equal(await page.locator('.timeline details[open]').count(), 0);
  await page.locator('#timeline-query').fill('1915');
  await page.waitForURL((url) => url.searchParams.get('query') === '1915');
  await page.reload();
  assert.equal(new URL(page.url()).hash, '#timeline');
  assert(await page.locator('#event-demands-1915').isVisible());
  assert.equal(await page.locator('#timeline-query').inputValue(), '1915');
  await page.locator('#event-yuan-death-1916').waitFor({ state: 'hidden' });
  assert(await page.locator('#event-yuan-death-1916').isHidden());
}

async function checkTimelineExplorer(page, root) {
  await page.goto(root + 'timeline/');
  await checkWidth(page);
  const svg = page.locator('[data-timeline-explorer] svg[data-ruler]');
  assert(await svg.isVisible());
  assert.equal(await page.locator('[data-regime="wei"]').count(), 1);
  assert.equal(await page.locator('[data-regime="shu-han"]').count(), 1);
  assert.equal(await page.locator('[data-regime="wu"]').count(), 1);
  const nodes = svg.locator('[data-timeline-node]');
  const span = () => svg.evaluate(({ dataset }) => Number(dataset.viewEnd) - Number(dataset.viewStart));
  const reset = page.locator('[data-jump="full"]');
  const period = page.locator('[data-jump-select]');
  await nodes.first().waitFor();
  const counts = await nodes.evaluateAll(items => items.map(item => Number(item.dataset.count)));
  assert(counts.every(count => Number.isInteger(count) && count > 0));
  assert.equal(counts.reduce((sum, n) => sum + n, 0), timeline.length);
  const fullSpan = await span();
  // Count the events, but also verify that every marker can be targeted.
  assert(await nodes.evaluateAll(items => items.every((item, i) => {
    const box = item.getBoundingClientRect();
    return box.width >= 43 && items.slice(i + 1).every(other => {
      const next = other.getBoundingClientRect();
      return box.right <= next.left || next.right <= box.left ||
        box.bottom <= next.top || next.bottom <= box.top;
    });
  })));
  const largest = Math.max(...counts);
  assert(largest > 1, 'The overview should group crowded events');
  await nodes.nth(counts.indexOf(largest)).click();
  assert(await span() < fullSpan, 'Selecting a cluster should zoom in');
  await reset.click();
  assert.equal(await span(), fullSpan);

  await period.selectOption('qing');
  assert(Number(await svg.getAttribute('data-view-start')) > 1500);
  const qingSpan = await span();
  await page.locator('[data-zoom="in"]').click();
  const closer = await span();
  assert(closer > 0 && closer < qingSpan);
  await page.locator('[data-zoom="out"]').click();
  assert(await span() > closer);
  const slider = page.locator('[data-zoom-slider]');
  await slider.press('End');
  const narrowest = await span();
  assert.equal(narrowest, 1);
  assert(await page.locator('[data-zoom="in"]').isDisabled());
  const year = Number(await svg.getAttribute('data-view-start'));
  await svg.press('ArrowRight');
  assert.equal(Number(await svg.getAttribute('data-view-start')), year + 1);
  await svg.press('ArrowLeft');
  assert.equal(Number(await svg.getAttribute('data-view-start')), year);
  await svg.press('-');
  assert(await span() > narrowest);
  await slider.press('Home');
  assert.equal(await span(), fullSpan);
  await page.locator('#timeline-strand').selectOption('cultural');
  await page.waitForFunction(() => !document.querySelector('[data-timeline-node]:not([data-strand="cultural"])'));
  assert.equal(await nodes.evaluateAll(items => items.reduce((sum, item) => sum + Number(item.dataset.count), 0)),
    timeline.filter(event => event.strand === 'cultural').length);
  await page.locator('[data-clear-filters]').click();
  await period.selectOption('qin-han');
  assert(Number(await svg.getAttribute('data-view-start')) < 0);
  assert(Number(await svg.getAttribute('data-view-end')) < 400);
  await page.locator('[data-level-set="core"]').click();
  assert.equal(await page.locator('#timeline-level').inputValue(), 'core');
  assert.equal(await page.locator('.timeline [data-item]:visible').count(),
    timeline.filter((event) => event.level === 'core').length);

  // These events share a strand and start on the same day, even at maximum zoom.
  await page.goto(root + 'timeline/#event-peace-draft');
  await svg.locator('[data-timeline-node][aria-pressed="true"]').click();
  const cluster = page.locator('[data-cluster]');
  await cluster.locator('[data-pick-event="peace-draft"]').waitFor();
  await cluster.locator('[data-pick-event="civil-war-overview-1949"]').click();
  assert.equal(new URL(page.url()).hash, '#event-civil-war-overview-1949');
  const row = page.locator('#event-civil-war-overview-1949');
  assert(await row.locator('details').evaluate(panel => panel.open));
  const inspector = page.locator('[data-inspector-body]');
  assert(await inspector.isVisible());
  assert((await inspector.innerText()).includes(await row.locator('strong').innerText()));
  await page.locator('[data-recall]').click();
  assert(await inspector.isHidden());
  assert(await svg.isHidden());
  await page.locator('[data-recall]').click();
  assert(await svg.isVisible());
  await checkWidth(page);
}

async function answer(page, question, correct) {
  const field = page.locator('#' + question.id);
  const index = correct ? question.answer : (question.answer + 1) % question.options.length;
  await field.locator('input').nth(index).check();
  await field.locator('[data-check]').click();
  assert(await field.locator('[data-explain]').isVisible());
  assert.equal(await field.evaluate((node) => node.classList.contains('is-correct')), correct);
}

async function checkEventPractice(page, root) {
  for (const grade of grades) {
    const { sets, questions } = data('quizzes', grade);
    const set = sets.find((s) => s.id === grade + '-timeline');
    await page.goto(root + 'timeline/');
    await page.locator(`a[href$="/revision/${set.id}/"]`).click();
    assert.equal(await page.locator('[data-quiz-q]').count(), set.questionIds.length);
    for (const skill of ['sequence', 'connection']) {
      const question = questions.find((q) => q.timeline?.skill === skill);
      const field = page.locator('#' + question.id);
      assert.equal(await field.locator('.event-list li').count(), skill === 'sequence' ? 3 : 0);
      assert(await field.locator('.event-key').isHidden());
      await answer(page, question, skill === 'connection');
      const links = field.locator('.event-key a');
      assert.equal(await links.count(), question.timeline.eventIds.length);
      assert(await links.first().isVisible());
      const ids = await links.evaluateAll((items) => items.map((item) => item.hash.slice('#event-'.length)));
      assert.deepEqual(ids, data('timeline', grade).filter((e) => question.timeline.eventIds.includes(e.id)).map((e) => e.id));
      await checkWidth(page);
    }
    const link = page.locator('.event-key a:visible').first();
    const target = await link.evaluate((a) => a.hash);
    await link.click();
    await page.waitForURL(root + 'timeline/' + target);
    await page.locator('.timeline li' + target + ':target details[open]').waitFor({ state: 'visible' });
  }
}

async function checkReasoningPractice(page, root) {
  for (const grade of grades) {
    const { sets, questions } = data('quizzes', grade);
    for (const kind of ['comparisons', 'causes']) {
      const set = sets.find((s) => s.id === `${grade}-${kind}`);
      await page.goto(root + grade + '/');
      await page.locator(`.practice a[href$="/revision/${set.id}/"]`).click();
      await page.waitForURL(root + 'revision/' + set.id + '/');
      assert.equal(await page.locator('[data-quiz-q]').count(), set.questionIds.length);
      const last = questions.find((q) => q.id === set.questionIds.at(-1));
      await answer(page, last, false);
      await answer(page, last, true);
      await checkWidth(page);
      await page.locator(`#${last.id} [data-explain] a`).first().click();
      await page.waitForURL(`${root}${grade}/${last.periodId}/${last.topicId}/#${last.noteAnchor}`);
      assert(await page.locator('[data-quiz-q]').count() >= 20);
    }
  }
}

async function checkWrittenPractice(page, root) {
  await page.goto(root + 's1/qin-han/qin-unification/');
  await openLessonGuide(page);
  await page.locator('.shortcuts a[href*="/studies/question/"]').click();
  await page.waitForURL(root + 'studies/question/qin-unification/');
  assert.equal(await page.locator('.materials figure').count(), 3);
  assert.equal(await page.locator('.model[open]').count(), 0);
  await page.locator('textarea').first().fill('A student response');
  await page.locator('.model summary').first().click();
  await page.locator('[data-award]').first().selectOption('1');
  assert.equal(await page.locator('output').first().textContent(), '1 / 12');
  await checkWidth(page);
  await page.evaluate(() => { window.print = () => {}; });
  for (const mode of ['blank', 'key']) {
    await page.locator('[data-print-paper="' + mode + '"]').click();
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('.solution:visible').count(), mode === 'key' ? 3 : 0);
    assert.equal(await page.locator('.writing-space:visible').count(), mode === 'blank' ? 3 : 0);
    assert.equal(await page.locator('textarea:visible').count(), 0);
    await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
    await page.emulateMedia({ media: 'screen' });
  }
  assert.equal(await page.locator('.model[open]').count(), 1);
  assert.equal(await page.locator('textarea').first().inputValue(), 'A student response');
  await page.locator('.next a').last().click();
  assert(await page.locator('.unit:target').isVisible());
  await page.locator('.unit:target .unit-points summary').click();
  assert(await page.locator('.unit:target .unit-points li a').first().isVisible());
  await page.locator('.unit:target aside summary').click();
  assert.equal(await page.locator('.unit:target aside details li').count(), 3);
  await checkWidth(page);
  await page.locator('#papers a[href$="/studies/paper/"]').click();
  await page.waitForURL(root + 'studies/paper/');
  assert.equal(await page.locator('[data-part]').count(), 8);
  assert.equal(await page.locator('[data-award]').count(), 22);
  await page.locator('[data-award]').evaluateAll((selects) => {
    for (const select of selects) select.selectedIndex = select.options.length - 1;
    selects[0].dispatchEvent(new Event('change', { bubbles: true }));
  });
  assert.equal(await page.locator('output').last().textContent(), '40 / 40');
  await checkWidth(page);

  await page.locator('a[href$="/exams/#papers"]').click();
  const papers = data('papers', 'dse');
  assert.equal(await page.locator('#papers a').count(), papers.length + 1);
  for (const { id } of papers) {
    await page.goto(root + 'studies/paper/' + id + '/');
    assert.equal(await page.locator('[data-part]').count(), 6);
    assert.equal(await page.locator('.paper-set blockquote[cite]').count(), 4);
    assert.equal(await page.locator('.paper-set svg').count(), 2);
    assert.equal(await page.locator('.paper-set img').count(), 2);
    await page.locator('.paper-set img').evaluateAll((imgs) => Promise.all(imgs.map((img) => img.decode())));
    await page.locator('[data-award]').evaluateAll((selects) => {
      for (const field of selects) field.selectedIndex = field.length - 1;
      selects[0].dispatchEvent(new Event('change', { bubbles: true }));
    });
    assert.equal(await page.locator('output').last().textContent(), '40 / 40');
    await page.locator('.model summary').last().click();
    await checkWidth(page);
  }
  await page.goto(root + 'studies/s6/');
  await page.locator('.course-list a[href$="/s6/c10/"]').click();
  assert.equal(await page.locator('#sources blockquote').count(), 2);
  assert.equal(await page.locator('.reading').count(), 4);
  assert.equal(await page.locator('.cases h3').count(), 2);
  assert.equal(await page.locator('#workshop img').count(), 2);
  await page.locator('#workshop img').evaluateAll((imgs) => Promise.all(imgs.map((i) => i.decode())));
  await page.locator('#visual summary').click();
  await page.locator('#visual select').selectOption('3');
  assert.equal(await page.locator('#visual output').textContent(), '3 / 4');
  await openLessonLink(page, 'dbq');
  const exercise = page.locator('#dbq');
  assert.equal(await exercise.locator('svg').count(), 1);
  assert.equal(await exercise.locator('blockquote[cite]').count(), 1);
  await exercise.locator('img').evaluate((img) => img.decode());
  await exercise.locator('textarea').first().fill('Practice draft');
  for (const summary of await exercise.locator('summary').all()) await summary.click();
  const fields = exercise.locator('[data-course-mark]');
  assert.equal(await fields.count(), 7);
  await fields.first().selectOption('0');
  assert.equal(await exercise.locator('.total output').textContent(), '0 / 16');
  await fields.evaluateAll((items) => {
    for (const item of items) item.selectedIndex = item.length - 1;
    items[0].dispatchEvent(new Event('change', { bubbles: true }));
  });
  assert.equal(await exercise.locator('.total output').textContent(), '16 / 16');
  await exercise.locator('summary').last().click();
  await page.evaluate(() => { window.print = () => {}; });
  for (const mode of ['print', 'key']) {
    await exercise.locator('[data-question-' + mode + ']').click();
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('.course > :visible').count(), 1);
    assert.equal(await exercise.locator('.response:visible').count(), mode === 'key' ? 3 : 0);
    assert.equal(await exercise.locator('.paper-lines:visible').count(), mode === 'key' ? 0 : 3);
    assert.equal(await exercise.locator('textarea:visible').count(), 0);
    await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
    await page.emulateMedia({ media: 'screen' });
  }
  assert.equal(await exercise.locator('details[open]').count(), 2);
  assert.equal(await exercise.locator('textarea').first().inputValue(), 'Practice draft');
  assert.equal(await page.locator('[data-only-question],[data-solutions]').count(), 0);
  await checkWidth(page);
  const chapter = page.locator('#in-depth');
  await page.locator('.jump a[href="#in-depth"]').click();
  assert.equal(await chapter.locator('.argument tbody tr').count(), 3);
  assert.equal(await chapter.locator('#chapter-texts .extracts blockquote[cite]').count(), 3);
  await chapter.locator('#chapter-dates summary').click();
  await chapter.locator('#chapter-maps > summary').click();
  assert.equal(await chapter.locator('#chapter-maps svg:visible').count(), 2);
  await checkWidth(page);
  await openLessonLink(page, 'chapter-texts');
  const steps = chapter.locator('#chapter-texts:target .step');
  assert.equal(await steps.count(), 3);
  const draft = chapter.locator('[data-draft]');
  const count = chapter.locator('.draft b');
  const refs = steps.first().locator('.references button');
  const preview = steps.first().locator('.reference');
  assert(await draft.isDisabled());
  await steps.first().locator('textarea').fill('My reasoning');
  await steps.last().locator('textarea').fill('  ');
  assert.equal(await count.textContent(), '1');
  await steps.last().locator('textarea').fill('史料互證\n第二行');
  assert.equal(await count.textContent(), '2');
  for (const i of [0, 2, 1]) {
    await refs.nth(i).press('Enter');
    assert.equal(await steps.locator('[aria-expanded=true]').count(), 1);
    assert.equal(await preview.locator('blockquote').textContent(), await chapter.locator('.extracts blockquote').nth(i).textContent());
    assert.equal(await preview.locator('figcaption').textContent(), await chapter.locator('.extracts figcaption').nth(i).textContent());
  }
  await refs.nth(1).click();
  assert(await preview.isHidden());
  await refs.first().click();
  await steps.first().locator('summary').click();
  assert.equal(await steps.locator('p:visible').count(), 1);
  await checkWidth(page);
  const [file] = await Promise.all([page.waitForEvent('download'), draft.click()]);
  assert.equal(file.suggestedFilename(), 'HKDSE-' + await draft.getAttribute('data-draft') + '.txt');
  const text = readFileSync(await file.path(), 'utf8');
  assert(text.includes('My reasoning') && text.includes('史料互證\n第二行'));
  assert(text.includes(await chapter.locator('.practice h3').textContent()));
  for (const link of await chapter.locator('.extracts a').all()) {
    assert(text.includes(await link.evaluate((a) => a.href)));
  }
  assert(!text.includes(await steps.first().locator('details p').textContent()));
  assert(!text.includes('Practice draft'));
  await chapter.locator('[data-source-print]').click();
  await page.emulateMedia({ media: 'print' });
  assert.equal(await chapter.locator('details:visible,textarea:visible,.opening:visible').count(), 0);
  assert.equal(await steps.locator('h4:visible').count(), 3);
  assert.equal(await chapter.locator('blockquote:visible').count(), 3);
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  await page.emulateMedia({ media: 'screen' });
  assert.equal(await page.locator('[data-source-sheet]').count(), 0);
  const openBeforePrint = await chapter.locator('details').evaluateAll(list => list.map(el => el.open));
  await chapter.locator('[data-chapter-print]').click();
  await page.emulateMedia({ media: 'print' });
  assert.equal(await page.locator('.course > :visible').count(), 1);
  assert.equal(await chapter.locator('details:not([open])').count(), 0);
  assert(await chapter.locator('.claim p').last().isVisible());
  assert.equal(await steps.locator('p:visible').count(), 3);
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  await page.emulateMedia({ media: 'screen' });
  assert.deepEqual(await chapter.locator('details').evaluateAll(list => list.map(el => el.open)), openBeforePrint);
  assert(await preview.isVisible());
  assert.equal(await count.textContent(), '2');
  assert.equal(await steps.locator('p:visible').count(), 1);
  assert.equal(await steps.first().locator('textarea').inputValue(), 'My reasoning');
  assert.equal(await exercise.locator('textarea').first().inputValue(), 'Practice draft');
  await openLessonLink(page, 'notes');
  assert.equal(await page.locator('#notes:target .reading').count(), 4);
  await page.locator('#essay summary').click();
  assert.equal(await page.locator('#essay .focus:visible').count(), 4);
  assert.equal(await page.locator('#essay .response p:not(.note)').count(), 5);
  await page.locator('#essay select').first().selectOption('4');
  assert.equal(await page.locator('#essay output').textContent(), '4 / 25');
  await checkWidth(page);
  await page.locator('.page-actions a[href$="/studies/exams/"]').click();
  assert.equal(await page.locator('#s6-3 li').count(), 3);
  assert.equal(await page.locator('.option li').count(), 24);
  assert.equal(await page.locator('#questions a[href$="#dbq"]').count(), 45);
  await checkWidth(page);
  const mock = page.locator('#mock-planner a');
  assert.equal(await mock.count(), 7);
  await mock.last().click();
  assert.equal(await page.locator('#mock-exam textarea').count(), 3);
  await page.locator('#essay-timer [data-toggle]').click();
  await page.locator('#essay-timer [data-reset]').click();
  assert.equal(await page.locator('[role="timer"]').innerText(), '80:00');
  await page.locator('#mock-1 summary').click();
  await page.locator('#mock-1 select').nth(1).selectOption('9');
  assert.equal(await page.locator('#mock-1 output').textContent(), '9 / 25');
  await checkWidth(page);
}


async function checkWrittenDrafts(page, root) {
  const path = 'studies/s6/c10/';
  const panel = page.locator('#drafts');
  const steps = page.locator('#chapter-texts textarea');
  const clearPage = panel.locator('[data-clear-drafts="page"]');
  const erase = panel.locator('dialog [value="erase"]');
  // The preceding practice test left two drafts in this browser.
  await page.goto(root + path);
  assert.equal(await steps.first().inputValue(), 'My reasoning');
  assert.equal(await steps.last().inputValue(), '史料互證\n第二行');
  assert.equal(await page.locator('.draft b').textContent(), '2');
  assert.equal(await page.locator('#dbq textarea').first().inputValue(), 'Practice draft');
  assert(await page.locator('[data-draft]').isEnabled());
  await page.locator('[data-switch]').nth(1).click();
  const mapAnswer = page.locator('#map-question-1-entry');
  await mapAnswer.fill('Map 2');
  await page.reload();
  await panel.locator('[data-resume-draft]').click();
  await mapAnswer.waitFor({ state: 'visible' });
  assert.equal(await mapAnswer.inputValue(), 'Map 2');
  await clearPage.click();
  await page.keyboard.press('Escape');
  assert.equal(await mapAnswer.inputValue(), 'Map 2');
  await clearPage.click();
  await erase.click();
  await clearPage.waitFor({ state: 'hidden' });
  assert(await page.locator('[data-draft]').isDisabled());
  assert.equal(await page.locator('.draft b').textContent(), '0');
  await page.reload();
  assert(await page.locator('textarea').evaluateAll((fields) => fields.every((field) => !field.value)));
  await page.goto(root + 'studies/paper/');
  await page.locator('textarea').last().fill('My comparison');
  await page.goto(root + 'studies/#drafts');
  const entries = panel.locator('li:visible a');
  assert.equal(await entries.count(), 2);
  await entries.first().click();
  assert.equal(await page.locator('textarea').last().inputValue(), 'My comparison');
  await page.goto(root + 'revision/#drafts');
  await panel.locator('[data-clear-drafts="all"]').click();
  await checkWidth(page);
  await erase.click();
  await panel.locator('ul').waitFor({ state: 'hidden' });
  await page.goto(root + 'studies/question/qin-unification/');
  assert.equal(await page.locator('textarea').first().inputValue(), '');
}

async function openLessonLink(page, id) {
  const extra = page.locator('.compact .all-links');
  await extra.locator('summary').press('Enter');
  await extra.locator('a[href="#' + id + '"]').click();
  assert.equal(await extra.getAttribute('open'), null);
}

async function checkA3Reading(page, root) {
  await page.goto(root + 'studies/s4/a3/');
  const chapter = page.locator('#in-depth');
  const reading = chapter.locator('#textbook');
  assert(await chapter.locator('#period-overview').isVisible());
  assert.equal(await reading.locator('.reading-section').count(), 8);
  assert(await reading.locator('.evidence blockquote[cite]').count() >= 6);
  const maps = reading.locator('.map-pair svg');
  assert.equal(await maps.count(), 2);
  for (const map of await maps.all()) {
    assert(await map.isVisible());
    assert.equal(await map.locator('g.map-pin').count(), 2);
  }
  await checkWidth(page);

  // The narrative can change teaching order without changing published quiz links.
  const points = data('requirements', 'dse').a3.rows.flatMap((row, i) =>
    row.parts.map((_, j) => `#study-a3-${i + 1}-${j + 1}`)).sort();
  assert.equal(points.length, 7);
  assert.deepEqual(await reading.locator('.study-point').evaluateAll(nodes => nodes.map(n => '#' + n.id).sort()), points);
  await openLessonLink(page, 'requirements');
  const guide = page.locator('.outline #requirements');
  await guide.locator('.background[href="#period-overview"]').press('Enter');
  await chapter.locator('#period-overview:target').waitFor();
  const links = guide.locator('ul a[href^="#study-a3-"]');
  assert.deepEqual(await links.evaluateAll(nodes => nodes.map(n => n.hash).sort()), points);
  await links.last().click();
  await reading.locator('.study-point:target').waitFor();

  const milestones = chapter.locator('#milestones li');
  const dates = chapter.locator('#chapter-dates tbody tr');
  assert.equal(await milestones.count(), 10);
  assert.equal(await dates.count(), 22);
  const targets = await milestones.evaluateAll(items =>
    items.map(item => item.querySelector('a[href^="#chapter-date-"]')?.hash));
  const rows = await dates.evaluateAll(nodes => nodes.map(n => '#' + n.id));
  assert.equal(new Set(targets).size, 10);
  for (const target of targets) assert(rows.includes(target), `Unknown A3 milestone ${target}`);
  await milestones.last().locator('a[href^="#chapter-date-"]').press('Enter');
  await chapter.locator('#chapter-dates ' + targets.at(-1) + ':target').waitFor();
  await checkWidth(page);

  await page.locator('.jump a[href="#chapter-summary"]').press('Enter');
  const summary = chapter.locator('#chapter-summary:target');
  await summary.waitFor();
  assert.equal(await summary.locator('table tbody tr:visible').count(), 3);
  const currentViewport = page.viewportSize();
  if (await page.locator('html[lang="en"]').count()) await page.setViewportSize({ width: 360, height: 800 });
  const stacked = await page.evaluate(() => document.documentElement.lang.startsWith('en') && matchMedia('(max-width: 42rem)').matches);
  assert.equal(await summary.locator('.mobile-label:visible').count(), stacked ? 6 : 0);
  if (stacked) assert(await summary.locator('td').evaluateAll(cells =>
    cells.every(cell => cell.clientWidth === cell.scrollWidth && cell.clientWidth > 0.7 * innerWidth)));
  await checkWidth(page);
  await page.setViewportSize(currentViewport);

  await page.evaluate(() => { window.print = () => {}; });
  for (const kind of ['source', 'chapter']) {
    await chapter.locator('[data-' + kind + '-print]').click();
    await page.emulateMedia({ media: 'print' });
    assert.equal(await reading.isVisible(), kind === 'chapter');
    assert.equal(await chapter.locator('#chapter-texts .extracts blockquote:visible').count(), 3);
    assert.equal(await chapter.locator('textarea:visible').count(), 0);
    await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
    await page.emulateMedia({ media: 'screen' });
  }
  await page.locator('.jump a[href="#self-check"]').click();
  const quiz = page.locator('#self-check');
  assert.equal(await quiz.locator('[data-quiz-q]').count(), 40);
  assert.equal(await quiz.locator('[data-kind="choice"]').count(), 30);
  await quiz.locator('[data-mode="blank"]').press('Enter');
  assert.equal(await quiz.locator('[data-quiz-q]:visible').count(), 10);
  assert.equal(await quiz.locator('[data-fill]:visible').count(), 10);
  await checkWidth(page);
}

async function checkSeniorPractice(page, root) {
  await checkA3Reading(page, root);
  for (const [grade, code] of [['s6', 'c14'], ['s5', 'b12'], ['s4', 'a1']]) {
    await page.goto(root + 'studies/' + grade + '/' + code + '/');
    const reading = page.locator('#textbook');
    assert.equal(await page.locator('.compact a:visible').count(), 3);
    assert.equal(await reading.locator('.map-pair svg:visible').count(), 2);
    assert.equal(await reading.locator('.map-pair .map-pin').count(), 4);
    assert.equal(await reading.locator('.evidence blockquote[cite]').count(), 6);
    const dates = await reading.locator('#milestones li').count();
    assert(dates >= 6 && dates <= 10);
    await openLessonLink(page, 'chapter-index');
    await reading.locator('#chapter-index[open]').waitFor();
    await reading.locator('#chapter-index ol a').last().click();
    await reading.locator('.reading-section > h3:target').waitFor();
    const guide = page.locator('.outline');
    await openLessonLink(page, 'requirements');
    await guide.locator('#requirements:target').waitFor();
    assert.equal(await guide.locator('.background').count(), grade === 's6' ? 0 : 1);
    const points = page.locator('.study-point');
    assert.deepEqual(await guide.locator('ul a').evaluateAll(links => links.map(link => link.hash)),
      await points.evaluateAll(nodes => nodes.map(node => '#' + node.id)));
    assert.deepEqual(await guide.locator('ul a').allTextContents(),
      await points.locator(':scope > h3').evaluateAll(nodes => nodes.map(node => node.lastChild.textContent.trim())));
    await guide.locator('ul a').last().click();
    const point = page.locator('.study-point:target');
    assert(await point.locator('p').first().isVisible());
    await point.locator('.return').click();
    await guide.locator('.try').click();
    const question = page.locator('#context:target');
    assert.equal(await question.locator('blockquote').textContent(), await page.locator('#source-test blockquote').textContent());
    await question.locator('summary').press('Enter');
    for (const field of await question.locator('select').all()) await field.selectOption('2');
    assert.equal(await question.locator('output').textContent(), '4 / 4');
    await checkWidth(page);
  }
  await openLessonLink(page, 'turning-points');
  const path = page.locator('#turning-points:target');
  assert.equal(await path.locator(':scope > ol > li').count(), 3);
  assert(await path.locator('.challenge details p').isHidden());
  await path.locator('.challenge summary').press('Enter');
  assert(await path.locator('.challenge details p').isVisible());
  await checkWidth(page);
  await openLessonLink(page, 'source-test');
  const evidence = page.locator('#source-test:target');
  assert.equal(await evidence.locator('blockquote[cite]').count(), 1);
  await evidence.locator('textarea').fill('Check the speaker');
  await page.reload();
  assert.equal(await evidence.locator('textarea').inputValue(), 'Check the speaker');
  await evidence.locator('summary').click();
  for (const field of await evidence.locator('select').all()) await field.selectOption('2');
  assert.equal(await evidence.locator('output').textContent(), '4 / 4');
  await evidence.locator('textarea').fill('');
  await checkWidth(page);
  await page.goto(root + 'studies/exams/');
  assert.equal(await page.locator('#revise > details').count(), 12);
  await page.locator('#revise-b11 > summary').click();
  await page.locator('#revise-b11 details summary').click();
  assert.match(await page.locator('#revise-b11 .solution').innerText(), /150/);
  await page.locator('#revise-b11 a').click();
  const chart = page.locator('#compare');
  assert.equal(await chart.locator('.bar').count(), 25);
  await chart.locator('.cover input').check();
  assert(await chart.locator('.effect span').first().isHidden());
  await chart.locator('.cover input').uncheck();
  assert(await chart.locator('.effect span').first().isVisible());
  await chart.locator('.paired-map summary').click();
  assert(await chart.locator('svg').isVisible());
  await checkWidth(page);
  await page.locator('#entry-term').click();
  const dialog = page.locator('dialog.lookup[open]');
  assert.equal(await dialog.locator('[data-pronunciation]').count(), 2);
  await page.keyboard.press('Escape');
  assert(await page.locator('#entry-term').evaluate(node => document.activeElement === node));
  await page.goto(root + 'studies/s6/c10/');
  await page.locator('#chapter-people > summary').click();
  assert.equal(await page.locator('#profile-ho-kai [data-pronunciation]').count(), 2);
  await page.goto(root + 'studies/exams/#electives');
  assert.equal(await page.locator('#electives a').count(), 6);
  await page.locator('#electives a').first().click();
  assert.equal(await page.locator('#seminar blockquote[cite]').count(), 1);
  await page.locator('#elective-entry').fill('Revision exercise');
  await page.reload();
  assert.equal(await page.locator('#elective-entry').inputValue(), 'Revision exercise');
  await page.locator('#elective summary').click();
  for (const field of await page.locator('#elective select').all()) await field.selectOption('2');
  assert.equal(await page.locator('#elective output').textContent(), '8 / 8');
  await checkWidth(page);
  await page.locator('#elective-entry').fill('');
}

async function checkDraftPrivacy() {
  const context = await browser.newContext({ viewport: { width: 375, height: 830 } });
  context.setDefaultTimeout(5000);
  context.on('weberror', (event) => errors.push(event.error().message));
  const page = await context.newPage();
  const route = 'studies/s4/a5/';
  await page.goto(base + route);
  const second = await context.newPage();
  await second.goto(base + 'en/' + route);
  const input = page.locator('#step-0');
  // Even two input events within one clock tick must resume at the last edit.
  await page.evaluate(() => {
    const now = Date.now;
    const tick = now();
    Date.now = () => tick;
    try {
      for (const id of ['step-2', 'step-1', 'step-2']) {
        const field = document.getElementById(id);
        field.value += '字';
        field.dispatchEvent(new Event('input', { bubbles: true }));
      }
    } finally {
      Date.now = now;
    }
  });
  await page.reload();
  assert.equal(await page.locator('[data-resume-draft]').getAttribute('href'), '#step-2');
  await input.fill('我認為…\nEvidence');
  await second.waitForFunction(() => document.querySelector('#step-0').value === '我認為…\nEvidence');
  await second.locator('#essay-entry').fill('Essay draft');
  await page.goto(base + 'zh-cn/' + route);
  assert.equal(await input.inputValue(), '我認為…\nEvidence');
  assert.equal(await page.locator('#essay-entry').inputValue(), 'Essay draft');
  await input.fill('');
  await page.reload();
  assert.equal(await input.inputValue(), '');
  await page.evaluate(() => {
    localStorage.setItem('hk-chhist-quiz-progress', '{}');
    localStorage.setItem('hk-chhist-locale', 'zh-CN');
  });
  const all = page.locator('[data-clear-drafts="all"]');
  await all.click();
  await page.locator('#drafts [value="cancel"]').click();
  assert.equal(await page.locator('#essay-entry').inputValue(), 'Essay draft');
  await all.click();
  await page.locator('#drafts [value="erase"]').click();
  await second.waitForFunction(() => document.querySelector('#essay-entry').value === '');
  assert.deepEqual(await page.evaluate(() => [localStorage.getItem('hk-chhist-quiz-progress'), localStorage.getItem('hk-chhist-locale')]), ['{}', 'zh-CN']);
  await second.close();
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => { throw new DOMException('Full', 'QuotaExceededError'); };
  });
  await page.reload();
  await input.fill('Keep this answer');
  assert.equal(await input.inputValue(), 'Keep this answer');
  assert(await page.locator('[data-draft-status].error').isVisible());
  assert(await page.locator('[data-draft]').isEnabled());
  await context.close();
}

async function checkDraftTransfer() {
  // Each page has an isolated browser profile. Transfer only the downloaded file.
  const source = await openPage(375);
  const target = await openPage(320);
  const route = 'studies/s5/b2/';
  const incoming = '梁啟超\n<em>變法</em> ☀';
  await source.goto(base + route);
  await source.locator('#step-1').fill(incoming);
  await source.locator('#context-entry').fill('Historical context');
  await source.locator('#essay-entry').fill('Same essay');
  await source.goto(base + 'studies/paper/');
  const paper = source.locator('textarea').first();
  await paper.fill('Evidence from the map');
  await source.evaluate(() => localStorage.setItem('unrelated', 'private'));
  await source.goto(base + 'studies/#drafts');
  const [download] = await Promise.all([
    source.waitForEvent('download'), source.locator('[data-export]').click(),
  ]);
  assert.match(download.suggestedFilename(), /\.json$/);
  const bytes = readFileSync(await download.path());
  const backup = JSON.parse(bytes);
  assert.equal(backup.answers.length, 4);
  assert(!bytes.includes('private'));
  await source.close();

  await target.goto(base + 'en/' + route);
  await target.locator('#step-1').fill('Local answer');
  await target.locator('#essay-entry').fill('Same essay');
  await target.goto(base + 'en/revision/#drafts');
  const transfer = target.locator('#draft-transfer');
  const state = () => target.evaluate(() => ({ ...localStorage }));
  const original = await state();
  const load = (buffer = bytes) => transfer.locator('input[type=file]').setInputFiles({
    name: 'backup.json', mimeType: 'application/json', buffer,
  });
  const preview = transfer.locator('[data-preview]');
  const apply = transfer.locator('[data-apply]');
  const error = transfer.locator('[data-transfer-status].error');
  for (const invalid of [
    '{',
    JSON.stringify({ ...backup, version: 99 }),
    JSON.stringify({ ...backup, answers: [{ ...backup.answers[0], updated: Number.MAX_SAFE_INTEGER }] }),
    JSON.stringify({ ...backup, answers: [...backup.answers, backup.answers[0]] }),
    JSON.stringify({ ...backup, answers: [...backup.answers, { ...backup.answers[0], id: 'unrelated' }] }),
  ]) {
    await load(Buffer.from(invalid));
    await error.waitFor();
    assert(await preview.isHidden());
    assert.deepEqual(await state(), original);
  }
  await load();
  await preview.waitFor();
  for (const kind of ['new', 'different', 'same']) {
    assert.equal(await preview.locator('[data-' + kind + ']').textContent(), kind === 'new' ? '2' : '1');
  }
  assert.equal(await apply.locator('span').textContent(), '2');
  const conflict = preview.locator('.choice').filter({ hasText: 'Local answer' });
  await conflict.locator('summary').click();
  assert.equal(await conflict.locator('[data-incoming]').textContent(), incoming);
  assert.equal(await conflict.locator('em').count(), 0);
  await checkWidth(target);
  await transfer.locator('[data-cancel-import]').click();
  assert.deepEqual(await state(), original);

  await load();
  await apply.click();
  await target.goto(base + 'zh-cn/studies/paper/');
  assert.equal(await target.locator('textarea').first().inputValue(), 'Evidence from the map');
  await target.goto(base + 'zh-cn/studies/#drafts');
  await load();
  await preview.waitFor();
  assert(await apply.isDisabled());
  await conflict.locator('input').check();
  await apply.click();
  await target.goto(base + 'zh-cn/' + route);
  assert.equal(await target.locator('#step-1').inputValue(), incoming);
  assert.equal(await target.locator('#context-entry').inputValue(), 'Historical context');
  assert.equal(await target.locator('#essay-entry').inputValue(), 'Same essay');

  // Simulate running out of storage after replacing one existing answer.
  await target.goto(base + 'en/studies/#drafts');
  await target.evaluate((before) => {
    localStorage.clear();
    for (const [key, value] of Object.entries(before)) localStorage.setItem(key, value);
    const set = Storage.prototype.setItem;
    let writes = 0;
    Storage.prototype.setItem = function (key, value) {
      if (++writes === 2) throw new DOMException('Full', 'QuotaExceededError');
      set.call(this, key, value);
    };
  }, original);
  await load();
  await conflict.locator('input').check();
  await apply.click();
  await error.waitFor();
  assert.deepEqual(await state(), original);
  await target.close();
}

async function checkPrinting(page, root) {
  await page.goto(root + 'revision/s1-sources/');
  await page.evaluate(() => { window.print = () => {}; });
  const first = page.locator('[data-quiz-q]').first();
  await first.locator('input').first().check();
  await first.locator('[data-check]').click();
  await page.locator('[data-print-quiz=worksheet]').click();
  await page.emulateMedia({ media: 'print' });
  assert.equal(await page.locator('[data-explain]:visible').count(), 0);
  const styles = await first.locator('label').evaluateAll((options) => options.map((option) => {
    const style = getComputedStyle(option);
    return style.backgroundColor + style.borderColor;
  }));
  assert.equal(new Set(styles).size, 1, 'Blank sheet must not show a previous choice');
  await page.emulateMedia({ media: 'screen' });
  await page.locator('[data-print-quiz=answers]').click();
  await page.emulateMedia({ media: 'print' });
  assert.equal(await page.locator('.right-answer:visible').count(), questions.filter((q) => q.source).length);
  assert.equal(await page.locator('.quiz-options:visible').count(), 0);
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  await page.emulateMedia({ media: 'screen' });
  assert(await first.locator('input').first().isChecked());
  assert(await first.locator('[data-explain]').isVisible());

  await page.goto(root + 'revision/s2-pictures/');
  await page.evaluate(() => { window.print = () => {}; });
  await page.locator('[data-print-quiz=worksheet]').click();
  await page.waitForSelector('html[data-print-mode=worksheet]');
  await page.emulateMedia({ media: 'print' });
  const images = page.locator('.quiz-picture img:visible');
  assert.equal(await images.count(), data('quizzes', 's2').sets.find((s) => s.id === 's2-pictures').questionIds.length);
  assert(await images.evaluateAll((nodes) => nodes.every((img) => img.naturalWidth > 0)));
  await page.emulateMedia({ media: 'screen' });
  await page.locator('[data-print-quiz=answers]').click();
  await page.emulateMedia({ media: 'print' });
  assert.equal(await images.count(), 0);
  await page.emulateMedia({ media: 'screen' });
}

async function checkLessonMedia(page, root) {
  const lesson = root + 's1/qin-han/qin-unification/';
  await page.goto(lesson);
  for (const id of ['period-overview', 'chapter-summary', 'self-check']) {
    await page.locator(`.lesson-guide > a[href="#${id}"]`).click();
    assert(await page.locator(`#${id}:target`).isVisible());
  }
  for (const kind of ['source', 'maps']) {
    const answer = page.locator(`#reading-${kind} details`);
    await answer.locator('summary').press('Enter');
    assert(await answer.locator('p').isVisible());
    await checkWidth(page);
    await answer.locator('summary').press('Enter');
    assert(await answer.locator('p').isHidden());
  }
  const outline = page.locator('.outline');
  await outline.locator('summary').press('Enter');
  const requirements = outline.locator('a.requirement');
  assert.equal(await requirements.count(), 16);
  assert(await requirements.evaluateAll(links => links.every(a => document.getElementById(a.hash.slice(1)))));
  const review = page.locator('.points a.requirement');
  assert.deepEqual((await review.evaluateAll(links => links.map(a => a.hash.slice(1)))).sort(),
    (await page.locator('.study-point').evaluateAll(points => points.map(p => p.id))).sort());
  assert.equal(await page.locator('.source-check').count(), 9);
  await outline.locator('a[href="#study-qin-law"]').click();
  const law = page.locator('#study-qin-law:target');
  assert(await law.isVisible());
  const evidence = page.locator('#study-qin-law ~ .source-check').first();
  await evidence.locator('summary').press('Enter');
  assert(await evidence.locator('details p').isVisible());
  await evidence.locator('summary').press('Enter');
  await law.locator('a[href="#requirements"]').click();
  assert(await page.locator('#requirements:target').isVisible());
  await outline.locator('summary').press('Enter');
  await openLessonGuide(page);
  const index = page.locator('.media-shortcuts:has(a[href="#diagram-lingqu-flash-locks"])');
  const canal = page.locator('#qin-measures .case-study .lesson-media[data-after="case-1"] [data-lesson-player]');
  assert.equal(await page.locator('[data-lesson-player][open]').count(), 0);
  assert.equal(await page.locator('#qin-measures .case-study [data-after="case-2"] #comic-lingqu-lingnan').count(), 1);
  assert.equal(await page.locator('#qin-measures .explanation #sim-qin-unification-war').count(), 1);
  assert.equal(await page.locator('#qin-fall #sim-qin-expansion-collapse').count(), 1);
  await index.locator('summary').press('Enter');
  await index.locator('a[href="#diagram-lingqu-flash-locks"]').click();
  await canal.locator('[data-inst-diagram]:visible').waitFor();
  await canal.locator('[data-diagram-next]').click();
  await canal.locator(':scope > summary').press('Enter');
  assert(await canal.locator('[data-inst-diagram]').isHidden());
  await canal.locator(':scope > summary').press('Enter');
  assert.equal(await canal.locator('[data-inst-diagram]').getAttribute('data-stage'), '2');
  await checkWidth(page);
  await page.goto(lesson + '#war-simulation');
  assert(await page.locator('#war-simulation #sim-qin-unification-war').isVisible());

  const senior = root + 'studies/s4/a2/';
  await page.goto(senior);
  const diagram = page.locator('#in-depth .opening [data-inst-diagram]');
  const simulation = page.locator('#turning-points [data-war-sim]');
  assert.equal(await diagram.getAttribute('data-stage'), '2');
  assert.equal(await simulation.getAttribute('data-phase'), '1');
  await page.locator('.compact .all-links summary').click();
  await page.locator('.jump a[href^="#sim-"]').click();
  assert(await simulation.isVisible());
  await checkWidth(page);
  await page.goto(senior + '?step=1#' + await simulation.getAttribute('id'));
  assert(await simulation.isVisible());
  assert.equal(await simulation.getAttribute('data-phase'), '0');
  await page.goto(senior + '?stage=practice#' + await diagram.getAttribute('id'));
  assert(await diagram.locator('[data-diagram-practice]').isVisible());
  await checkWidth(page);
}

async function checkChapterPractice(page, root) {
  await page.goto(root + 's1/qin-han/qin-unification/#self-check');
  const visible = page.locator('[data-quiz-q]:visible');
  const blanks = page.locator('[data-mode=blank]');
  const total = page.locator('[data-progress] [data-total]');
  assert.equal(await visible.count(), 40);
  await page.locator('[data-mode=choice]').click();
  assert.equal(await visible.count(), 30);
  const [question] = data('s1', 'practice')['qin-unification'];
  await answer(page, question, true);
  await blanks.click();
  assert.equal(await total.innerText(), '10');
  assert.equal(await visible.count(), 10);
  const first = page.locator('#q-blank-qin-unification-1');
  const input = first.locator('input');
  await input.press('Enter');
  assert.equal(await page.locator('[data-progress-checked]').innerText(), '0');
  assert(await first.locator('[data-explain]').isHidden());
  await input.fill('渠');
  await input.press('Enter');
  assert(await first.locator('.right-answer').isVisible());
  assert.equal(await page.locator('[data-progress-missed]').innerText(), '1');
  await page.locator('[data-retry-missed]').click();
  assert.equal(await visible.count(), 1);
  assert.equal(await input.inputValue(), '');
  for (const form of ['灵渠', '靈渠', '  LÍNG QÚ  ']) {
    await input.fill(form);
    assert(await first.locator('[data-explain]').isHidden());
    await input.press('Enter');
    assert.equal(await page.locator('[data-progress-right]').innerText(), '1');
    assert(await first.locator('[data-explain]').isVisible());
    assert(await first.evaluate((el) => el.classList.contains('is-correct')));
  }
  await first.locator('[data-reset]').click();
  assert.equal(await input.inputValue(), '');
  await page.locator('[data-retry-missed]').click();
  assert.equal(await visible.count(), 10);
  await page.locator('[data-mode=all]').click();
  assert.equal(await page.locator('[data-progress-right]').innerText(), '2');
  await checkWidth(page);

  await page.goto(root + 'revision/');
  await page.selectOption('#revision-grade', 's4');
  assert.equal(await page.locator('[data-item]:visible').count(), 11);
  await page.selectOption('#revision-period', 's4-1');
  assert.equal(await page.locator('[data-item]:visible').count(), 3);
  await page.locator('[data-item] a[href$="/revision/topic-a1/"]').click();
  assert.equal(await visible.count(), 40);
  await page.locator('[data-mode=choice]').click();
  assert.equal(await visible.count(), 30);
  for (const [selector, count] of [['.quiz-map svg', 1], ['.quiz-picture img', 1],
    ['.source blockquote', 2], ['.event-list li', 3], ['.pairs li', 6], ['.extract', 1]]) {
    assert.equal(await visible.locator(selector).count(), count, selector);
  }
  const chapter = data('s4', 'practice').a1;
  const matching = chapter.find(q => q.matching);
  await answer(page, matching, true);
  const sequence = chapter.find(q => q.timeline?.skill === 'sequence');
  await answer(page, sequence, true);
  assert.equal(await page.locator('#' + sequence.id + ' .event-key a:visible').count(), 3);
  assert.equal(await page.locator('[data-progress-right]').innerText(), '2');
  await checkWidth(page);
  await blanks.click();
  const senior = page.locator('#q-blank-a1-1');
  await senior.locator('input').fill('Wu');
  await senior.locator('[data-check]').click();
  assert(await senior.locator('.right-answer').isVisible());
  await page.evaluate(() => { window.print = () => {}; });
  for (const mode of ['worksheet', 'answers']) {
    await page.locator('[data-print-quiz=' + mode + ']').click();
    await page.emulateMedia({ media: 'print' });
    assert.equal(await visible.count(), 10);
    assert.equal(await page.locator('[data-fill]:visible').count(), 0);
    assert.equal(await page.locator('.right-answer:visible').count(), mode === 'answers' ? 10 : 0);
    await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
    await page.emulateMedia({ media: 'screen' });
  }
  await senior.locator('[data-explain] a[href*="#study-"]').click();
  await page.waitForURL(root + 'studies/s4/a1/#study-a1-1-1');
  assert(await page.locator('#study-a1-1-1').isVisible());
  await page.locator('.jump a[href="#self-check"]').click();
  assert.equal(await page.locator('[data-progress-missed]').innerText(), '1');
  await checkWidth(page);
  // The same result can be revised in a different language.
  await page.goto((root === base ? base + 'en/' : base) + 'revision/missed/');
  assert.equal(await visible.count(), 1);
  await senior.locator('input').fill('武庚');
  await senior.locator('input').press('Enter');
  assert(await page.locator('[data-review-done]').isVisible());
  await page.goto(root + 'revision/');
  await page.locator('[data-clear-progress]').click();
  await page.locator('[data-erase]').click();
}

async function checkReview(page, root) {
  const source = questions.find((q) => q.source);
  const map = questions.find((q) => q.map && q.periodId !== source.periodId);
  await page.goto(`${root}s1/${source.periodId}/${source.topicId}/#${source.id}`);
  // Diagram practice and map layers have their own inputs, independent of the lesson quiz.
  const diagram = page.locator('[data-inst-diagram]').first();
  await page.locator('[data-lesson-player]:has([data-inst-diagram]) > summary').first().click();
  await diagram.locator('[data-practice-toggle]').click();
  const practiceChoice = diagram.locator('[data-mc] input').first();
  await practiceChoice.check();
  await answer(page, source, false);
  await page.locator('[data-retry-missed]').click();
  assert.equal(await page.locator('[data-quiz-q]:visible').count(), 1);
  assert.equal(await page.locator('[data-quiz-q] input:checked').count(), 0);
  assert(await practiceChoice.isChecked());
  assert.equal(await page.locator('[data-explain]:visible').count(), 0);

  await page.goto(root + 'revision/s1-maps/');
  assert.equal(await page.locator('[data-progress-checked]').innerText(), '0');
  await answer(page, map, false);
  await page.goto(root + 'revision/');
  assert.equal(await page.locator('[data-progress-missed]').innerText(), '2');
  await page.locator('[data-review-link]').click();
  // The review page starts with every question hidden until saved results load.
  await page.locator('#' + source.id).waitFor({ state: 'visible' });
  await page.locator('#' + map.id).waitFor({ state: 'visible' });
  assert.equal(await page.locator('[data-quiz-q]:visible').count(), 2);
  await answer(page, source, true);
  await page.locator(`#${source.id} [data-continue]`).click();
  assert(page.url().endsWith('#' + map.id));
  await page.reload();
  await page.locator('#' + map.id).waitFor({ state: 'visible' });
  assert.equal(await page.locator('[data-quiz-q]:visible').count(), 1);
  await answer(page, map, true);
  assert(await page.locator('[data-review-done]').isVisible());
  await page.goto(root + 'revision/');
  await page.locator('[data-clear-progress]').click();
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('[data-progress-right]').innerText(), '2');
  await page.locator('[data-clear-progress]').click();
  await page.locator('[data-erase]').click();
  await page.reload();
  assert.equal(await page.locator('[data-progress-checked]').innerText(), '0');
}

async function checkComics(page, root) {
  assert.equal(await page.locator('#main-menu a[href$="/comics/"]').count(), 1);
  await page.goto(root + 'comics/');
  assert.equal(await page.locator('#main-menu a[aria-current="page"]').getAttribute('href'), new URL(root + 'comics/').pathname);
  await checkWidth(page);
  const visible = page.locator('[data-item]:visible');
  assert.equal(await visible.count(), comics.length);
  await page.locator('[data-filter=query]').fill('赤壁');
  await page.waitForURL(/[?&]query=/);
  await page.reload();
  const found = await visible.count();
  assert(found > 0 && found < comics.length, `Expected filtered comics for 赤壁, got ${found}/${comics.length}`);
  await page.locator('[data-clear-filters]').click();
  assert.equal(await visible.count(), comics.length);
  await page.locator('[data-filter=period]').selectOption('qin-han');
  assert.equal(await visible.count(), comics.filter((comic) => comic.periodId === 'qin-han').length);
  await page.locator('[data-clear-filters]').click();
  assert.equal(await visible.count(), comics.length);
  const firstLink = page.locator('.comic-card .card-actions a.more').first();
  const href = await firstLink.getAttribute('href');
  const firstId = href.match(/\/comics\/([^/]+)\/$/)?.[1];
  assert(firstId, `Unexpected comic link href: ${href}`);
  const firstComic = comics.find((comic) => comic.id === firstId);
  await firstLink.click();
  await page.waitForURL(new RegExp(`/comics/${firstId}/$`));
  assert.equal(await page.locator('#main-menu a[aria-current="page"]').getAttribute('href'), new URL(root + 'comics/').pathname);
  await checkWidth(page);
  const strip = page.locator(`[data-comic="${firstId}"]`);
  assert.equal(await strip.locator('.comic-panel').count(), firstComic.panels.length);
  const before = await strip.getAttribute('data-overlays');
  await strip.locator('[data-comic-toggle]').click();
  assert.equal(await strip.getAttribute('data-overlays'), before === 'on' ? 'off' : 'on');
  await strip.locator('[data-comic-toggle]').click();
  assert.equal(await strip.getAttribute('data-overlays'), before);

  // Reader modes: Focus panel stepping, cross-comic transition, Theater, and Stream loading
  const reader = page.locator('[data-comic-reader]');
  assert.equal(await reader.getAttribute('data-mode'), 'focus');
  const activeEntry = reader.locator('[data-comic-entry][data-active-entry="true"]');
  assert.equal(await activeEntry.getAttribute('data-entry-id'), firstId);
  assert.equal(await activeEntry.locator('.comic-panels > li[data-active-panel="true"]').count(), 1);
  assert.equal(await activeEntry.locator('[data-panel-dot]').count(), 0);
  assert.equal(await reader.locator('[data-panel-dot]').count(), firstComic.panels.length);

  // Click right side of active stage -> Panel 2, ArrowLeft -> Panel 1
  const activeStage = activeEntry.locator('.comic-panels > li[data-active-panel="true"] .stage');
  await activeStage.scrollIntoViewIfNeeded();
  const stageBox = await activeStage.boundingBox();
  assert(stageBox, 'Active comic stage must have a bounding box');
  await page.mouse.click(stageBox.x + stageBox.width * 0.78, stageBox.y + stageBox.height * 0.5);
  assert.equal(await reader.locator('[data-panel-dot="1"]').getAttribute('aria-current'), 'step');
  await page.keyboard.press('ArrowLeft');
  assert.equal(await reader.locator('[data-panel-dot="0"]').getAttribute('aria-current'), 'step');

  // Jump to last panel via dot -> Next seamlessly loads comic #2 -> Prev returns to comic #1 last panel
  const lastDot = firstComic.panels.length - 1;
  await reader.locator(`[data-panel-dot="${lastDot}"]`).click();
  assert.equal(await reader.locator(`[data-panel-dot="${lastDot}"]`).getAttribute('aria-current'), 'step');
  const secondComic = comics[comics.findIndex((comic) => comic.id === firstId) + 1];
  assert(secondComic, 'Expected a second comic after the first comic');
  await reader.locator('[data-focus-next]').click();
  await page.waitForURL(new RegExp(`/comics/${secondComic.id}/$`));
  assert.equal(await reader.locator('[data-comic-entry][data-active-entry="true"]').getAttribute('data-entry-id'), secondComic.id);
  assert.equal(await reader.locator('[data-panel-dot="0"]').getAttribute('aria-current'), 'step');
  await reader.locator('[data-focus-prev]').click();
  await page.waitForURL(new RegExp(`/comics/${firstId}/$`));
  assert.equal(await reader.locator('[data-comic-entry][data-active-entry="true"]').getAttribute('data-entry-id'), firstId);
  assert.equal(await reader.locator(`[data-panel-dot="${lastDot}"]`).getAttribute('aria-current'), 'step');

  // Theater fullscreen toggle + Escape exit
  await reader.locator('[data-theater-btn]').click();
  assert.equal(await reader.getAttribute('data-fullscreen'), 'true');
  await page.keyboard.press('Escape');
  assert.equal(await reader.getAttribute('data-fullscreen'), 'false');

  // Switch to Stream mode and verify continuous append + zero overflow
  await reader.locator('[data-mode-btn="stream"]').click();
  assert.equal(await reader.getAttribute('data-mode'), 'stream');
  await checkWidth(page);
  const initialCount = await reader.locator('[data-comic-entry]').count();
  if (initialCount < 2) {
    await reader.locator('[data-stream-load-btn]').click();
    await page.waitForFunction(() => document.querySelectorAll('[data-comic-entry]').length >= 2);
  }
  assert((await reader.locator('[data-comic-entry]').count()) >= 2);
  await checkWidth(page);

  // Per-layer student toggles on first comic
  await reader.locator('[data-mode-btn="focus"]').click();
  assert.equal(await reader.getAttribute('data-mode'), 'focus');
  const activeStrip = reader.locator('[data-comic-entry][data-active-entry="true"] [data-comic]');
  if ((await activeStrip.getAttribute('data-overlays')) !== 'on') {
    await activeStrip.locator('[data-comic-toggle]').click();
  }
  const plateChip = activeStrip.locator('[data-layer-toggle="nameplates"]');
  if ((await plateChip.count()) > 0) {
    await plateChip.click();
    assert.equal(await activeStrip.getAttribute('data-layer-nameplates'), 'off');
    assert.equal(await activeStrip.locator('.nameplate:visible').count(), 0);
    await plateChip.click();
    assert.equal(await activeStrip.getAttribute('data-layer-nameplates'), 'on');
  }
  const captionChip = activeStrip.locator('[data-layer-toggle="caption"]');
  await captionChip.click();
  assert.equal(await activeStrip.getAttribute('data-layer-caption'), 'off');
  assert.equal(await activeStrip.locator('.caption-bar:visible').count(), 0);
  await captionChip.click();
  assert.equal(await activeStrip.getAttribute('data-layer-caption'), 'on');

  // Verify all 4 text layers are clickable links and bubble toggle works on S2 pilot strip
  await page.goto(root + 'comics/chenqiao-song-founding/');
  const s2Strip = page.locator('[data-comic="chenqiao-song-founding"]');
  if ((await s2Strip.getAttribute('data-overlays')) !== 'on') {
    await s2Strip.locator('[data-comic-toggle]').click();
  }
  await checkWidth(page);
  const firstPanel = s2Strip.locator('.comic-panel').first();
  assert.match(await firstPanel.locator('a.nameplate').first().getAttribute('href'), /\/figures\/#person-zhou-shizong$/);
  assert.match(await firstPanel.locator('a.narration').getAttribute('href'), /\/timeline\/#event-song-960$/);
  assert.match(await firstPanel.locator('a.bubble').first().getAttribute('href'), /\/figures\/zhou-shizong\/$/);
  assert.match(await firstPanel.locator('a.caption-link').getAttribute('href'), /\/s2\/song-yuan\/five-dynasties-song-unification\/#song-founding-policies$/);
  const bubbleChip = s2Strip.locator('[data-layer-toggle="bubbles"]');
  await bubbleChip.click();
  assert.equal(await s2Strip.getAttribute('data-layer-bubbles'), 'off');
  assert.equal(await firstPanel.locator('.bubble:visible').count(), 0);
  assert(await firstPanel.locator('.narration').isVisible());
  await bubbleChip.click();
  assert.equal(await s2Strip.getAttribute('data-layer-bubbles'), 'on');

  // Reset persisted comic layer preference for subsequent tests
  await page.evaluate(() => localStorage.removeItem('hkchhist-comic-layers'));
}

try {
  browser = await chromium.launch({ executablePath });
  for (const [prefix, width] of [['', 375], ['zh-cn/', 320], ['en/', 1200]]) {
    const root = base + prefix;
    const page = await openPage(width, { hasTouch: width < 800 });
    await page.goto(root);
    if (width < 800) {
      await page.locator('.menu-toggle').press('Enter');
      assert(await page.locator('#main-menu').isVisible());
      await page.keyboard.press('Escape');
      assert(await page.locator('#main-menu').isHidden());
    }
    await checkPeriodGuides(page, root);
    const simNav = page.locator('#main-menu a[href$="/simulations/"]');
    assert.equal(await simNav.count(), 1);
    const diagramNav = page.locator('#main-menu a[href$="/diagrams/"]');
    assert.equal(await diagramNav.count(), 1);
    if (width < 800) await page.locator('.menu-toggle').click();
    await diagramNav.click();
    await page.waitForURL(root + 'diagrams/');
    assert.equal(await diagramNav.getAttribute('aria-current'), 'page');
    const picker = page.locator('[data-diagram-picker]');
    const ids = await picker.locator('option').evaluateAll(options => options.map(option => option.value));
    assert.equal(new Set(ids).size, await page.locator('[data-diagram-panel]').count());
    await picker.selectOption(ids.at(-1));
    assert.equal(await page.locator('[data-diagram-panel]:visible').getAttribute('data-diagram-panel'), ids.at(-1));
    await checkWidth(page);
    if (width < 800) await page.locator('.menu-toggle').click();
    await simNav.click();
    await page.waitForURL(root + 'simulations/');
    assert.equal(await page.locator('#main-menu a[aria-current="page"]').getAttribute('href'), new URL(root + 'simulations/').pathname);
    await checkWidth(page);
    await page.goto(root);
    await page.locator('.guide summary').first().press('Space');
    await page.locator('.topic-list a').first().click();
    await checkWidth(page);
    await page.locator('.wordmark').click();
    assert(await page.locator('[data-resume]').isVisible());
    await checkMaps(page, root);
    await checkFilters(page, root);
    await checkComics(page, root);
    await checkPlaces(page, root);
    await checkEvents(page, root);
    await checkTimeline(page, root);
    await checkTimelineExplorer(page, root);
    await checkPronunciation(page, root);
    await checkFigureReadings(page, root);
    await checkTermLinks(page, root, width);
    await checkLessonMedia(page, root);
    await checkReview(page, root);
    await checkChapterPractice(page, root);
    await checkPrinting(page, root);
    await checkWrittenPractice(page, root);
    await checkWrittenDrafts(page, root);
    await checkSeniorPractice(page, root);
    await checkGradeNavigation(page, root);
    await checkEventPractice(page, root);
    await checkReasoningPractice(page, root);
    await page.close();
    console.log(`Checked ${prefix || 'zh-HK'} at ${width}px`);
  }

  for (const [prefix, width, height] of [['', 1280, 900], ['zh-cn/', 390, 844], ['en/', 390, 844]]) {
    const root = base + prefix;
    const page = await openPage(width, { hasTouch: width < 800 });
    await page.setViewportSize({ width, height });
    await checkTimelineExplorer(page, root);
    await page.close();
    console.log(`Checked timeline explorer ${prefix || 'zh-HK'} at ${width}x${height}`);
  }

  for (const [prefix, width, height] of [
    ['', 1280, 900],
    ['', 390, 844],
    ['zh-cn/', 1280, 900],
    ['zh-cn/', 390, 844],
    ['en/', 1280, 900],
    ['en/', 390, 844],
  ]) {
    const root = base + prefix;
    const page = await openPage(width, { hasTouch: width < 800 });
    await page.setViewportSize({ width, height });
    await page.goto(root + 'places/');
    await checkPlaces(page, root);
    await checkWidth(page);
    await page.close();
    console.log(`Checked places ${prefix || 'zh-HK'} at ${width}x${height}`);
  }

  await checkDraftPrivacy();
  await checkDraftTransfer();
  const offline = await openPage(375, { javaScriptEnabled: false });
  await offline.goto(base + 'en/studies/s4/a5/');
  assert(await offline.locator('#drafts').isHidden());
  const autosaveNote = offline.locator('noscript p').filter({ hasText: 'Autosave requires JavaScript' });
  assert(await autosaveNote.isVisible());
  assert.match(await autosaveNote.innerText(), /Autosave requires JavaScript/);
  await offline.goto(base + 'en/s1/qin-han/');
  assert.equal(await offline.locator('[data-map-view]:visible').count(), atlas['map-qin-han'].length);
  await offline.locator('.quiz-q summary').first().click();
  assert(await offline.locator('.quiz-q details[open] strong').first().isVisible());
  for (const [path, section, id] of lookupExamples) {
    await offline.goto(base + 'en/' + path);
    await offline.locator(`#${section} a[id^="word-"][data-term="${id}"]`).click();
    await offline.waitForURL(base + 'en/glossary/#term-' + id);
    assert(await offline.locator(`#term-${id} .example`).isVisible());
    for (const code of ['yue', 'cmn']) {
      const audio = offline.locator(`#term-${id} [data-pronunciation=${code}]`);
      assert.equal(await audio.getAttribute('href'),
        `https://kochiuyu.github.io/hk-chhist-audio-2/pronunciation/${id}-${code}.mp3`);
    }
  }
  await offline.goto(base + 'figures/mao-zedong-prc/');
  assert.equal(await offline.locator('[data-pronunciation=yue]').getAttribute('href'),
    'https://kochiuyu.github.io/hk-chhist-audio-2/pronunciation/figures/mao-zedong-yue.mp3');
  await offline.close();
  if (process.env.SKIP_NAMEPLATES !== '1') {
    await checkNameplates(browser, base);
  }
  assert.deepEqual(errors, []);
  console.log('Browser checks passed.');
} finally {
  await browser?.close();
  await server.stop();
}
