(function () {
  var STORAGE_KEY = 'hk-chhist-locale';
  var PROGRESS_KEY = 'hk-chhist-quiz-progress';

  function saveLocale(locale) {
    try { localStorage.setItem(STORAGE_KEY, locale); } catch (e) {}
  }

  document.querySelectorAll('.lang-switch a[data-locale]').forEach(function (link) {
    link.addEventListener('click', function () {
      saveLocale(link.getAttribute('data-locale') || 'zh-HK');
    });
  });

  try {
    var stored = localStorage.getItem(STORAGE_KEY);
    var path = location.pathname.replace(/\/+$/, '') || '/';
    var base = '/hk-chhist';
    if (stored && (path === base || path === base + '/')) {
      if (stored === 'zh-CN') location.replace(base + '/zh-cn/');
      if (stored === 'en') location.replace(base + '/en/');
    }
  } catch (e) {}

  document.querySelectorAll('[data-print]').forEach(function (btn) {
    btn.addEventListener('click', function () { window.print(); });
  });

  function applyFilters(root) {
    var grade = (root.querySelector('[data-filter="grade"]') || {}).value || 'all';
    var period = (root.querySelector('[data-filter="period"]') || {}).value || 'all';
    var strand = (root.querySelector('[data-filter="strand"]') || {}).value || 'all';
    var query = ((root.querySelector('[data-filter="query"]') || {}).value || '').trim().toLowerCase();
    var items = root.querySelectorAll('[data-item]');
    var shown = 0;
    items.forEach(function (item) {
      var itemGrade = item.getAttribute('data-grade');
      var itemPeriod = item.getAttribute('data-period');
      var okGrade = grade === 'all' || itemGrade === grade || itemGrade === 'all';
      var okPeriod = period === 'all' || itemPeriod === period;
      var okStrand = strand === 'all' || item.getAttribute('data-strand') === strand;
      var hay = (item.getAttribute('data-search') || item.textContent || '').toLowerCase();
      var okQuery = !query || hay.indexOf(query) !== -1;
      var show = okGrade && okPeriod && okStrand && okQuery;
      item.hidden = !show;
      if (show) shown += 1;
    });
    var count = root.querySelector('[data-count]');
    if (count) count.textContent = String(shown);
    var empty = root.querySelector('[data-empty]');
    if (empty) empty.hidden = shown !== 0;
  }

  document.querySelectorAll('[data-filter-root]').forEach(function (root) {
    root.querySelectorAll('[data-filter]').forEach(function (field) {
      field.addEventListener('input', function () { applyFilters(root); });
      field.addEventListener('change', function () { applyFilters(root); });
    });
    applyFilters(root);
  });

  function readProgress() {
    try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}'); } catch (e) { return {}; }
  }
  function writeProgress(data) {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(data)); } catch (e) {}
  }

  function renderProgress() {
    var box = document.querySelector('[data-progress]');
    if (!box) return;
    var data = readProgress();
    var ids = Object.keys(data);
    var missed = ids.filter(function (id) { return data[id] === 'missed'; });
    var checked = box.querySelector('[data-progress-checked]');
    var missedEl = box.querySelector('[data-progress-missed]');
    var empty = box.querySelector('[data-progress-empty]');
    if (checked) checked.textContent = String(ids.length);
    if (missedEl) missedEl.textContent = String(missed.length);
    if (empty) empty.hidden = ids.length !== 0;
  }

  function bindQuiz(q) {
    if (q.dataset.bound === '1') return;
    q.dataset.bound = '1';
    var checkBtn = q.querySelector('[data-check]');
    var resetBtn = q.querySelector('[data-reset]');
    var feedback = q.querySelector('[data-feedback]');
    var explain = q.querySelector('[data-explain]');
    function clear() {
      q.classList.remove('is-correct', 'is-incorrect');
      if (feedback) { feedback.hidden = true; feedback.textContent = ''; }
      if (explain) explain.hidden = true;
    }
    q.addEventListener('change', clear);
    if (checkBtn) {
      checkBtn.addEventListener('click', function () {
        var selected = q.querySelector('input[type="radio"]:checked');
        var correct = q.getAttribute('data-answer');
        var qid = q.getAttribute('data-qid');
        if (!selected) {
          if (feedback) {
            feedback.hidden = false;
            feedback.textContent = q.getAttribute('data-choose') || '';
          }
          return;
        }
        var ok = selected.value === correct;
        q.classList.toggle('is-correct', ok);
        q.classList.toggle('is-incorrect', !ok);
        if (feedback) {
          feedback.hidden = false;
          feedback.textContent = ok ? (q.getAttribute('data-correct-text') || '') : (q.getAttribute('data-incorrect-text') || '');
        }
        if (explain) explain.hidden = false;
        if (qid) {
          var data = readProgress();
          data[qid] = ok ? 'correct' : 'missed';
          writeProgress(data);
          renderProgress();
        }
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        q.querySelectorAll('input[type="radio"]').forEach(function (r) { r.checked = false; });
        clear();
      });
    }
  }

  document.querySelectorAll('[data-quiz-q]').forEach(bindQuiz);

  var retry = document.querySelector('[data-retry-missed]');
  if (retry) {
    retry.addEventListener('click', function () {
      var data = readProgress();
      var missed = Object.keys(data).filter(function (id) { return data[id] === 'missed'; });
      document.querySelectorAll('[data-quiz-q]').forEach(function (q) {
        var id = q.getAttribute('data-qid');
        q.hidden = missed.length > 0 && missed.indexOf(id) === -1;
      });
    });
  }

  var clearBtn = document.querySelector('[data-clear-progress]');
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      writeProgress({});
      renderProgress();
      document.querySelectorAll('[data-quiz-q]').forEach(function (q) { q.hidden = false; });
    });
  }

  renderProgress();
})();
