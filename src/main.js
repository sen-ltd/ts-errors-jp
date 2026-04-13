import { ERRORS, CATEGORIES, findByCode, searchErrors, filterByCategory } from './errors.js';
import { MESSAGES } from './i18n.js';

const $ = (id) => document.getElementById(id);

// ── State ────────────────────────────────────────────────────────────────────

const state = {
  query: '',
  category: 'all',
  lang: 'ja',
  expanded: new Set(), // expanded card codes
};

// ── URL persistence ──────────────────────────────────────────────────────────

function readQuery() {
  const q = new URLSearchParams(location.search);
  if (q.has('lang')) state.lang = q.get('lang') === 'en' ? 'en' : 'ja';
  if (q.has('q')) state.query = q.get('q');
  if (q.has('cat')) state.category = q.get('cat');
}

function writeQuery() {
  const q = new URLSearchParams();
  q.set('lang', state.lang);
  if (state.query) q.set('q', state.query);
  if (state.category !== 'all') q.set('cat', state.category);
  history.replaceState(null, '', `${location.pathname}?${q.toString()}`);
}

// ── i18n helpers ─────────────────────────────────────────────────────────────

function applyMessages() {
  const m = MESSAGES[state.lang];
  document.title = m.title;
  document.documentElement.lang = state.lang;
  $('title').textContent = m.title;
  $('subtitle').textContent = m.subtitle;
  $('search-input').placeholder = m.searchPlaceholder;
  $('category-label').textContent = m.categoryLabel;
  $('lang-label').textContent = m.langLabel;
  $('footer').textContent = m.footer;
}

// ── Language selector ─────────────────────────────────────────────────────────

function buildLangOptions() {
  const sel = $('lang-select');
  sel.innerHTML = '';
  for (const lang of ['ja', 'en']) {
    const opt = document.createElement('option');
    opt.value = lang;
    opt.textContent = lang === 'ja' ? '日本語' : 'English';
    if (lang === state.lang) opt.selected = true;
    sel.appendChild(opt);
  }
}

// ── Category buttons ──────────────────────────────────────────────────────────

function buildCategoryButtons() {
  const container = $('categories');
  container.innerHTML = '';
  for (const cat of CATEGORIES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cat-btn' + (state.category === cat.id ? ' active' : '');
    btn.dataset.catId = cat.id;
    btn.textContent = cat.label[state.lang];
    btn.addEventListener('click', () => {
      state.category = cat.id;
      buildCategoryButtons();
      renderList();
      writeQuery();
    });
    container.appendChild(btn);
  }
}

// ── Escape HTML helper ────────────────────────────────────────────────────────

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── Render list ───────────────────────────────────────────────────────────────

function getFilteredErrors() {
  let list = filterByCategory(state.category);
  if (state.query.trim()) {
    const searchResult = new Set(searchErrors(state.query, state.lang).map((e) => e.code));
    list = list.filter((e) => searchResult.has(e.code));
  }
  return list;
}

function renderCard(e) {
  const m = MESSAGES[state.lang];
  const expanded = state.expanded.has(e.code);
  const causeItems = e.causes[state.lang]
    .map((c) => `<li>${esc(c)}</li>`)
    .join('');
  const flags = e.relatedFlags.length
    ? e.relatedFlags.map((f) => `<code class="flag">${esc(f)}</code>`).join(' ')
    : '—';

  const card = document.createElement('div');
  card.className = `error-card cat-${e.category}`;
  card.dataset.code = e.code;

  card.innerHTML = `
    <div class="card-header" role="button" tabindex="0" aria-expanded="${expanded}">
      <div class="card-left">
        <span class="error-code">${esc(e.code)}</span>
        <span class="category-badge cat-badge-${e.category}">${esc(e.category)}</span>
      </div>
      <div class="card-title">
        <div class="title-en">${esc(e.title.en)}</div>
        <div class="title-ja">${esc(e.title.ja)}</div>
      </div>
      <button class="expand-btn" type="button" aria-label="${expanded ? m.collapseLabel : m.expandLabel}">
        <span class="chevron ${expanded ? 'open' : ''}">▶</span>
      </button>
    </div>
    <div class="card-desc">${esc(e.description[state.lang])}</div>
    <div class="card-detail" ${expanded ? '' : 'hidden'}>
      <div class="detail-section">
        <div class="detail-label">${esc(m.causesLabel)}</div>
        <ul class="causes-list">${causeItems}</ul>
      </div>
      <div class="detail-cols">
        <div class="detail-section">
          <div class="detail-label">${esc(m.exampleLabel)}</div>
          <pre class="code-block error-block"><code>${esc(e.example)}</code></pre>
        </div>
        <div class="detail-section">
          <div class="detail-label">${esc(m.fixLabel)}</div>
          <pre class="code-block fix-block"><code>${esc(e.fix)}</code></pre>
        </div>
      </div>
      <div class="detail-section flags-section">
        <span class="detail-label">${esc(m.flagsLabel)}:</span>
        <span class="flags-list">${flags}</span>
      </div>
    </div>
  `;

  // Toggle on header click or Enter/Space
  const header = card.querySelector('.card-header');
  const detail = card.querySelector('.card-detail');
  const chevron = card.querySelector('.chevron');
  const expandBtn = card.querySelector('.expand-btn');

  function toggle() {
    const isOpen = !detail.hidden;
    detail.hidden = isOpen;
    chevron.classList.toggle('open', !isOpen);
    header.setAttribute('aria-expanded', String(!isOpen));
    expandBtn.setAttribute('aria-label', !isOpen ? m.collapseLabel : m.expandLabel);
    if (!isOpen) state.expanded.delete(e.code);
    else state.expanded.add(e.code);
  }

  header.addEventListener('click', toggle);
  header.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); toggle(); }
  });

  return card;
}

function renderList() {
  const m = MESSAGES[state.lang];
  const container = $('list');
  container.innerHTML = '';
  const results = getFilteredErrors();

  const countEl = $('result-count');
  countEl.textContent = `${results.length} / ${ERRORS.length}`;

  if (results.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = m.noResults;
    container.appendChild(empty);
    return;
  }

  const frag = document.createDocumentFragment();
  for (const e of results) {
    frag.appendChild(renderCard(e));
  }
  container.appendChild(frag);
}

// ── Wire events ───────────────────────────────────────────────────────────────

function wireEvents() {
  $('search-input').addEventListener('input', (ev) => {
    state.query = ev.target.value;
    renderList();
    writeQuery();
  });

  $('lang-select').addEventListener('change', (ev) => {
    state.lang = ev.target.value;
    applyMessages();
    buildLangOptions();
    buildCategoryButtons();
    renderList();
    writeQuery();
  });
}

// ── Theme toggle ──────────────────────────────────────────────────────────────

function initTheme() {
  const root = document.documentElement;
  const saved = localStorage.getItem('ts-errors-theme');
  if (saved === 'light') root.classList.add('light');

  $('theme-toggle').addEventListener('click', () => {
    root.classList.toggle('light');
    localStorage.setItem(
      'ts-errors-theme',
      root.classList.contains('light') ? 'light' : 'dark',
    );
  });
}

// ── Bootstrap ─────────────────────────────────────────────────────────────────

readQuery();
applyMessages();
buildLangOptions();
buildCategoryButtons();
wireEvents();
initTheme();
if (state.query) $('search-input').value = state.query;
renderList();
