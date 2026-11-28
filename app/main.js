import { CATEGORIES, DEFAULT_YEAR_INDEX, INDICATORS, YEARS, indicatorById, valueAt } from './data.js';
import { formatIndicatorValue } from './charts.js';
import { getFilteredIndicators, renderRoute } from './views.js';

const ROUTE_TITLES = {
  home: 'NusaData — Atlas Statistik Indonesia',
  demografi: 'Demografi Indonesia — NusaData',
  ekonomi: 'Ekonomi Indonesia — NusaData',
  kesehatan: 'Kesehatan Indonesia — NusaData',
  pendidikan: 'Pendidikan Indonesia — NusaData',
  wilayah: 'Wilayah Indonesia — NusaData',
  data: 'Penjelajah Data — NusaData',
};

const app = document.querySelector('#app');
const navLinks = [...document.querySelectorAll('#mainNav a')];
let state = readStateFromHash();

function readStateFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [routePart = '', queryPart = ''] = raw.split('?');
  const params = new URLSearchParams(queryPart);
  const route = ['demografi', 'ekonomi', 'kesehatan', 'pendidikan', 'wilayah', 'data'].includes(routePart) ? routePart : 'home';
  const yearParam = Number(params.get('year'));
  const yearIndex = Number.isInteger(yearParam) && yearParam >= 2019 && yearParam <= 2025 ? yearParam - 2019 : DEFAULT_YEAR_INDEX;
  const category = CATEGORIES.includes(params.get('cat')) ? params.get('cat') : 'Semua';
  return {
    route,
    yearIndex,
    metric: params.get('metric') ?? 'pertumbuhan',
    query: params.get('q') ?? '',
    category,
    sortKey: params.get('sort') ?? 'name',
    sortDir: params.get('dir') === 'desc' ? 'desc' : 'asc',
    selectedIndicator: params.get('ind') ?? 'populasi',
    compareIndicator: INDICATORS.some((item) => item.id === params.get('cmp')) ? params.get('cmp') : 'pengangguran',
    region: params.get('region') ?? 'Semua',
    provinceId: params.get('prov') ?? 'dki-jakarta',
  };
}

function routeHash(nextState) {
  const params = new URLSearchParams();
  if (nextState.yearIndex !== DEFAULT_YEAR_INDEX) params.set('year', String(YEARS[nextState.yearIndex]));
  if (nextState.route === 'ekonomi' && nextState.metric !== 'pertumbuhan') params.set('metric', nextState.metric);
  if (nextState.route === 'data') {
    if (nextState.query) params.set('q', nextState.query);
    if (nextState.category !== 'Semua') params.set('cat', nextState.category);
    if (nextState.sortKey !== 'name') params.set('sort', nextState.sortKey);
    if (nextState.sortDir !== 'asc') params.set('dir', nextState.sortDir);
    if (nextState.selectedIndicator !== 'populasi') params.set('ind', nextState.selectedIndicator);
    if (nextState.compareIndicator !== 'pengangguran') params.set('cmp', nextState.compareIndicator);
  }
  if (nextState.route === 'wilayah') {
    if (nextState.region !== 'Semua') params.set('region', nextState.region);
    if (nextState.provinceId !== 'dki-jakarta') params.set('prov', nextState.provinceId);
  }
  const base = nextState.route === 'home' ? '#/' : `#/${nextState.route}`;
  const suffix = params.toString();
  return suffix ? `${base}?${suffix}` : base;
}

function renderApp({ preserveSearchFocus = false } = {}) {
  const activeSearch = preserveSearchFocus ? document.querySelector('#indicatorSearch') : null;
  const selectionStart = activeSearch?.selectionStart ?? null;
  app.innerHTML = renderRoute(state);
  document.title = ROUTE_TITLES[state.route] ?? ROUTE_TITLES.home;
  navLinks.forEach((link) => link.classList.toggle('active', link.dataset.route === state.route));
  if (preserveSearchFocus) {
    const search = document.querySelector('#indicatorSearch');
    if (search) {
      search.focus();
      if (selectionStart !== null) search.setSelectionRange(selectionStart, selectionStart);
    }
  }
}

function updateState(patch, { replaceHash = true, preserveSearchFocus = false } = {}) {
  state = { ...state, ...patch };
  if (replaceHash) window.history.replaceState(null, '', routeHash(state));
  renderApp({ preserveSearchFocus });
}

function downloadCsv() {
  const rows = getFilteredIndicators(state).map((indicator) => [
    indicator.name,
    indicator.category,
    YEARS[state.yearIndex],
    formatIndicatorValue(indicator, valueAt(indicator, state.yearIndex)),
    indicator.unit,
    indicator.source,
  ]);
  const csv = [['Indikator', 'Kategori', 'Tahun', 'Nilai', 'Satuan', 'Sumber'], ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `nusadata-indikator-${YEARS[state.yearIndex]}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function handleAppClick(event) {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  if (action === 'metric') updateState({ metric: button.dataset.value });
  if (action === 'category') updateState({ category: button.dataset.value });
  if (action === 'province') updateState({ provinceId: button.dataset.id });
  if (action === 'download-csv') downloadCsv();
  if (action === 'reset-data') updateState({ query: '', category: 'Semua', sortKey: 'name', sortDir: 'asc', selectedIndicator: 'populasi', compareIndicator: 'pengangguran' });
  if (action === 'select-indicator') {
    const indicator = indicatorById(button.dataset.id);
    if (state.route === 'data') updateState({ selectedIndicator: indicator.id });
    else {
      state = { ...state, route: 'data', selectedIndicator: indicator.id, query: '', category: 'Semua' };
      window.location.hash = routeHash(state);
    }
  }
  if (action === 'sort') {
    const key = button.dataset.key;
    updateState({ sortKey: key, sortDir: state.sortKey === key && state.sortDir === 'asc' ? 'desc' : 'asc' });
  }
}

function handleAppChange(event) {
  const control = event.target.closest('[data-action]');
  if (!control) return;
  if (control.dataset.action === 'year') updateState({ yearIndex: Number(control.value) });
  if (control.dataset.action === 'region') updateState({ region: control.value });
  if (control.dataset.action === 'compare') updateState({ compareIndicator: control.value });
}

function handleAppInput(event) {
  if (event.target.id !== 'indicatorSearch') return;
  updateState({ query: event.target.value }, { preserveSearchFocus: true });
}

function handleGlobalSearch(event) {
  event.preventDefault();
  const input = document.querySelector('#globalSearchInput');
  state = { ...state, route: 'data', query: input.value.trim(), category: 'Semua' };
  window.location.hash = routeHash(state);
}

window.addEventListener('hashchange', () => {
  state = readStateFromHash();
  renderApp();
  window.scrollTo({ top: 0, behavior: 'instant' });
});
app.addEventListener('click', handleAppClick);
app.addEventListener('change', handleAppChange);
app.addEventListener('input', handleAppInput);
document.querySelector('#globalSearchForm').addEventListener('submit', handleGlobalSearch);
renderApp();
