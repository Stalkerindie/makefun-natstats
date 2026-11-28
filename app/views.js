import { AGE_GROUPS, CATEGORIES, ECONOMIC_SECTORS, INDICATORS, ISLAND_SHARES, PROVINCES, SOURCE_NOTE, YEARS, indicatorById, valueAt } from './data.js';
import { buildDonutChart, buildGroupedBars, buildIndexedCompareChart, buildLineChart, formatChange, formatDecimal, formatIndicatorValue, legendHtml } from './charts.js';

const LOWER_IS_BETTER = new Set(['inflasi', 'pengangguran', 'kemiskinan', 'stunting', 'rasio-ketergantungan', 'emisi-per-kapita']);

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

export function yearToolbar(state) {
  const options = YEARS.map((year, index) => `<option value="${index}" ${index === state.yearIndex ? 'selected' : ''}>${year}</option>`).join('');
  return `<section class="toolbar" aria-label="Pengatur tahun data"><label>Tahun data <select id="yearSelect" data-action="year">${options}</select></label><span class="source-note">${SOURCE_NOTE}</span></section>`;
}

function deltaClass(indicator, current, previous) {
  if (previous === undefined || current === previous) return 'flat';
  const improved = LOWER_IS_BETTER.has(indicator.id) ? current < previous : current > previous;
  return improved ? '' : 'down';
}

export function renderKpiCard(indicatorId, state) {
  const indicator = indicatorById(indicatorId);
  const current = valueAt(indicator, state.yearIndex);
  const previous = state.yearIndex > 0 ? valueAt(indicator, state.yearIndex - 1) : undefined;
  return `<article class="kpi-card"><div class="label">${indicator.name}</div><div class="value">${formatIndicatorValue(indicator, current)}</div><div class="meta">${indicator.source} · ${YEARS[state.yearIndex]}<br>${indicator.description}</div><span class="delta ${deltaClass(indicator, current, previous)}">${formatChange(indicator, current, previous)}</span></article>`;
}

function pageHead(kicker, title, lead) {
  return `<section class="page-head"><p class="eyebrow" style="color:#0d6e6e">${kicker}</p><h1>${title}</h1><p>${lead}</p></section>`;
}

function indicatorTable(indicators, state, compact = false) {
  const rows = indicators.map((indicator) => {
    const current = valueAt(indicator, state.yearIndex);
    const previous = state.yearIndex > 0 ? valueAt(indicator, state.yearIndex - 1) : undefined;
    return `<tr><td><button class="row-link" type="button" data-action="select-indicator" data-id="${indicator.id}">${indicator.name}</button><br><small>${indicator.description}</small></td><td>${indicator.category}</td><td><strong>${formatIndicatorValue(indicator, current)}</strong><br><small>${formatChange(indicator, current, previous)}</small></td><td>${indicator.source}<br><small>${YEARS[state.yearIndex]}</small></td></tr>`;
  }).join('');
  return `<div class="table-wrap"><table><thead><tr><th>Indikator</th><th>Kategori</th><th>Nilai ${YEARS[state.yearIndex]}</th><th>Sumber</th></tr></thead><tbody>${rows}</tbody></table></div>${compact ? '' : ''}`;
}

function miniBars(items, formatter = (value) => formatDecimal(value, 1)) {
  const max = Math.max(...items.map((item) => item.value));
  return `<div class="mini-bars">${items.map((item) => `<div class="mini-bar"><span>${item.label}</span><span class="track"><span class="fill" style="display:block;width:${Math.max(4, (item.value / max) * 100)}%;background:${item.color ?? '#0d6e6e'}"></span></span><strong>${formatter(item.value)}</strong></div>`).join('')}</div>`;
}

export function renderDashboard(state) {
  const population = indicatorById('populasi');
  const growth = indicatorById('pertumbuhan-pdb');
  const inflation = indicatorById('inflasi');
  const unemployment = indicatorById('pengangguran');
  const chart = buildLineChart({
    years: YEARS,
    selectedIndex: state.yearIndex,
    series: [
      { name: 'Pertumbuhan PDB', color: '#0d6e6e', values: growth.values },
      { name: 'Inflasi', color: '#d95f4b', values: inflation.values },
      { name: 'Pengangguran', color: '#e9a13b', values: unemployment.values },
    ],
    formatter: (value) => `${formatDecimal(value, 1)}%`,
  });
  const topics = [
    ['Demografi', 'Siapa yang tinggal di Indonesia?', 'Populasi, kota, kepadatan, dan struktur usia.', '#/demografi', 'populasi'],
    ['Ekonomi', 'Bagaimana ekonomi bergerak?', 'PDB, harga, kerja, perdagangan, dan kemiskinan.', '#/ekonomi', 'pertumbuhan-pdb'],
    ['Kesehatan', 'Seberapa sehat penduduknya?', 'Harapan hidup, gizi, imunisasi, dan layanan.', '#/kesehatan', 'harapan-hidup'],
    ['Pendidikan', 'Seberapa jauh sekolah menjangkau?', 'Literasi, lama sekolah, dan partisipasi jenjang.', '#/pendidikan', 'literasi'],
    ['Wilayah', 'Di mana orang dan peluang berada?', 'Pulau, provinsi, kepadatan, dan kesenjangan.', '#/wilayah', 'urbanisasi'],
    ['Data', 'Cari angka yang kamu butuhkan', 'Saring 32 indikator, urutkan tabel, unduh CSV.', '#/data', 'internet'],
  ].map(([kicker, title, text, href, indicatorId]) => {
    const indicator = indicatorById(indicatorId);
    return `<a class="topic-card" href="${href}"><span class="topic-kicker">${kicker}</span><h3>${title}</h3><p>${text}</p><strong>${formatIndicatorValue(indicator, valueAt(indicator, state.yearIndex))}</strong><br><small>${indicator.name} · ${indicator.source} · ${YEARS[state.yearIndex]}</small></a>`;
  }).join('');
  return `
    <section class="hero">
      <div>
        <p class="eyebrow">Indonesia dalam angka</p>
        <h1>Negara kepulauan, dibaca lewat datanya.</h1>
        <p class="lead">Jelajahi populasi, ekonomi, kesehatan, pendidikan, dan wilayah Indonesia dengan grafik yang bisa disaring per tahun dan indikator yang bisa dicari.</p>
        <div class="hero-actions"><a href="#/data">Cari indikator</a><a class="secondary" href="#/ekonomi">Lihat ekonomi</a><a class="secondary" href="#/wilayah">Peta wilayah</a></div>
      </div>
      <aside class="hero-panel"><span>Populasi ${YEARS[state.yearIndex]}</span><strong>${formatIndicatorValue(population, valueAt(population, state.yearIndex))}</strong><small>${population.source}. Jawa menampung 56,1% penduduk; sisanya tersebar di Sumatera, Sulawesi, Kalimantan, Bali–Nusa Tenggara, Maluku, dan Papua.</small></aside>
    </section>
    ${yearToolbar(state)}
    <section class="kpi-grid" aria-label="Indikator utama">${['populasi', 'pdb-nominal', 'inflasi', 'harapan-hidup'].map((id) => renderKpiCard(id, state)).join('')}</section>
    <section class="grid-2">
      <article class="panel"><div class="panel-head"><div><h2>Mesin ekonomi: tumbuh, harga, kerja</h2><p>Pertumbuhan PDB, inflasi, dan pengangguran dalam satu skala persen. Garis kuning menandai tahun terpilih.</p></div><span class="source-pill">BPS · ${YEARS[state.yearIndex]}</span></div><div class="chart-wrap">${chart}</div>${legendHtml([{ label: 'Pertumbuhan PDB', color: '#0d6e6e' }, { label: 'Inflasi', color: '#d95f4b' }, { label: 'Pengangguran', color: '#e9a13b' }])}</article>
      <article class="panel"><h2>Di mana penduduk tinggal?</h2><p>Distribusi penduduk menurut kelompok pulau besar.</p><div class="chart-wrap">${buildDonutChart(ISLAND_SHARES, '56,1%')}</div>${legendHtml(ISLAND_SHARES)}</article>
    </section>
    <section class="topic-grid" aria-label="Topik statistik">${topics}</section>
    <section class="grid-2">
      <article class="panel"><h2>Sorotan untuk dibaca cepat</h2><ul class="insight-list"><li><strong>Inflasi mereda:</strong> dari 4,21% pada 2022 menjadi ${formatIndicatorValue(inflation, valueAt(inflation, state.yearIndex))} pada ${YEARS[state.yearIndex]}.</li><li><strong>Gizi membaik:</strong> stunting turun ke ${formatIndicatorValue(indicatorById('stunting'), valueAt(indicatorById('stunting'), state.yearIndex))} pada ${YEARS[state.yearIndex]}.</li><li><strong>Digital meluas:</strong> pengguna internet mencapai ${formatIndicatorValue(indicatorById('internet'), valueAt(indicatorById('internet'), state.yearIndex))} penduduk.</li></ul></article>
      <article class="panel"><h2>Indikator kunci ${YEARS[state.yearIndex]}</h2>${indicatorTable(['populasi', 'pdb-per-kapita', 'pengangguran', 'kemiskinan', 'literasi', 'internet'].map(indicatorById), state, true)}</article>
    </section>`;
}

export function renderDemography(state) {
  const population = indicatorById('populasi');
  const topProvinces = [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 6).map((province) => ({ label: province.name, value: province.population, color: '#0d6e6e' }));
  return `${pageHead('Demografi', 'Penduduk yang terus bertambah, kota yang makin padat.', 'Indonesia melewati 283 juta penduduk pada 2024. Pertumbuhan melambat, urbanisasi naik, dan struktur usia masih didominasi penduduk produktif.')}${yearToolbar(state)}
  <section class="kpi-grid">${['populasi', 'urbanisasi', 'kepadatan', 'rasio-ketergantungan'].map((id) => renderKpiCard(id, state)).join('')}</section>
  <section class="panel"><div class="panel-head"><div><h2>Populasi 2019–2025</h2><p>Kurva naik stabil; laju tahunan menurun dari 1,31% ke 1,06%.</p></div><span class="source-pill">BPS / World Bank</span></div><div class="chart-wrap">${buildLineChart({ years: YEARS, selectedIndex: state.yearIndex, series: [{ name: 'Populasi', color: '#0d6e6e', values: population.values }], formatter: (value) => `${formatDecimal(value, 0)} jt` })}</div></section>
  <section class="grid-even"><article class="panel"><h2>Struktur usia</h2><p>Bonus demografi terlihat dari besarnya kelompok usia produktif.</p><div class="stacked">${AGE_GROUPS.map((group) => `<span style="width:${group.value}%;background:${group.color}">${formatDecimal(group.value, 1)}%</span>`).join('')}</div>${legendHtml(AGE_GROUPS)}<p><small>Sumber: BPS / World Bank, snapshot ${YEARS[state.yearIndex]}.</small></p></article><article class="panel"><h2>Provinsi terpadat penduduknya</h2><p>Enam provinsi dengan populasi terbesar dalam snapshot wilayah.</p>${miniBars(topProvinces, (value) => `${formatDecimal(value, 1)} jt`)}</article></section>
  <section class="panel"><h2>Tabel demografi</h2>${indicatorTable(INDICATORS.filter((item) => item.category === 'Demografi'), state)}</section>`;
}

export function renderEconomy(state) {
  const metric = state.metric ?? 'pertumbuhan';
  const metricButtons = [['pertumbuhan', 'Pertumbuhan PDB'], ['inflasi', 'Inflasi'], ['pengangguran', 'Pengangguran'], ['perdagangan', 'Ekspor–Impor']].map(([value, label]) => `<button type="button" data-action="metric" data-value="${value}" class="${metric === value ? 'active' : ''}">${label}</button>`).join('');
  let chart;
  let chartTitle;
  let chartText;
  if (metric === 'perdagangan') {
    const exports = indicatorById('ekspor');
    const imports = indicatorById('impor');
    chart = buildGroupedBars({ years: YEARS, selectedIndex: state.yearIndex, groups: [{ name: 'Ekspor', color: '#0d6e6e', values: exports.values }, { name: 'Impor', color: '#d95f4b', values: imports.values }], formatter: (value) => formatDecimal(value, 0) });
    chartTitle = 'Ekspor dan impor barang';
    chartText = `Surplus perdagangan ${YEARS[state.yearIndex]} sebesar US$${formatDecimal(valueAt(exports, state.yearIndex) - valueAt(imports, state.yearIndex), 1)} miliar.`;
  } else {
    const indicator = indicatorById(metric === 'pertumbuhan' ? 'pertumbuhan-pdb' : metric);
    chart = buildLineChart({ years: YEARS, selectedIndex: state.yearIndex, series: [{ name: indicator.name, color: metric === 'inflasi' ? '#d95f4b' : '#0d6e6e', values: indicator.values }], formatter: (value) => `${formatDecimal(value, 1)}%` });
    chartTitle = indicator.name;
    chartText = `${indicator.description} Nilai ${YEARS[state.yearIndex]}: ${formatIndicatorValue(indicator, valueAt(indicator, state.yearIndex))}.`;
  }
  return `${pageHead('Ekonomi', 'Tumbuh sekitar lima persen, harga lebih terkendali.', 'Pilih metrik untuk mengganti grafik. Semua angka terhubung ke tahun terpilih dan tabel ekonomi di bawah.')}${yearToolbar(state)}
  <section class="kpi-grid">${['pertumbuhan-pdb', 'inflasi', 'pengangguran', 'kemiskinan'].map((id) => renderKpiCard(id, state)).join('')}</section>
  <section class="panel"><div class="panel-head"><div><h2>${chartTitle}</h2><p>${chartText}</p></div><span class="source-pill">BPS · ${YEARS[state.yearIndex]}</span></div><div class="segmented" aria-label="Pilih metrik ekonomi">${metricButtons}</div><div class="chart-wrap">${chart}</div>${metric === 'perdagangan' ? legendHtml([{ label: 'Ekspor', color: '#0d6e6e' }, { label: 'Impor', color: '#d95f4b' }]) : ''}</section>
  <section class="grid-even"><article class="panel"><h2>Struktur PDB menurut lapangan usaha</h2><p>Industri pengolahan tetap penyumbang terbesar, diikuti perdagangan dan pertanian.</p><div class="chart-wrap">${buildDonutChart(ECONOMIC_SECTORS, '18,7%')}</div>${legendHtml(ECONOMIC_SECTORS)}</article><article class="panel"><h2>Perdagangan ${YEARS[state.yearIndex]}</h2>${miniBars([{ label: 'Ekspor', value: valueAt(indicatorById('ekspor'), state.yearIndex), color: '#0d6e6e' }, { label: 'Impor', value: valueAt(indicatorById('impor'), state.yearIndex), color: '#d95f4b' }], (value) => `US$${formatDecimal(value, 1)} M`)}<p>Ekspor berada di atas impor pada tahun terpilih; selisihnya adalah surplus barang.</p></article></section>
  <section class="panel"><h2>Tabel ekonomi</h2>${indicatorTable(INDICATORS.filter((item) => item.category === 'Ekonomi'), state)}</section>`;
}

export function renderHealth(state) {
  const stunting = indicatorById('stunting');
  const access = [
    { label: 'Imunisasi lengkap', value: valueAt(indicatorById('imunisasi'), state.yearIndex), color: '#0d6e6e' },
    { label: 'Air minum layak', value: valueAt(indicatorById('air-layak'), state.yearIndex), color: '#2f6fb2' },
    { label: 'Akses listrik', value: valueAt(indicatorById('akses-listrik'), state.yearIndex), color: '#e9a13b' },
  ];
  return `${pageHead('Kesehatan', 'Umur lebih panjang, stunting menurun.', 'Indikator kesehatan menunjukkan perbaikan gizi dan imunisasi, sementara kapasitas tenaga serta fasilitas kesehatan terus ditambah.')}${yearToolbar(state)}
  <section class="kpi-grid">${['harapan-hidup', 'imunisasi', 'stunting', 'air-layak'].map((id) => renderKpiCard(id, state)).join('')}</section>
  <section class="grid-even"><article class="panel"><h2>Stunting balita menurun</h2><p>Prevalensi turun dari 27,7% pada 2019 menjadi ${formatIndicatorValue(stunting, valueAt(stunting, state.yearIndex))} pada ${YEARS[state.yearIndex]}.</p><div class="chart-wrap">${buildLineChart({ years: YEARS, selectedIndex: state.yearIndex, series: [{ name: 'Stunting', color: '#d95f4b', values: stunting.values }], formatter: (value) => `${formatDecimal(value, 0)}%` })}</div></article><article class="panel"><h2>Akses dasar ${YEARS[state.yearIndex]}</h2><p>Imunisasi, air layak, dan listrik berada di atas 94%.</p>${miniBars(access, (value) => `${formatDecimal(value, 1)}%`)}<p><small>Sumber: Kemenkes, BPS, ESDM · ${YEARS[state.yearIndex]}.</small></p></article></section>
  <section class="panel"><h2>Tabel kesehatan</h2>${indicatorTable(INDICATORS.filter((item) => item.category === 'Kesehatan'), state)}</section>`;
}

export function renderEducation(state) {
  const schooling = indicatorById('lama-sekolah');
  const levels = [
    { label: 'SD', value: valueAt(indicatorById('apm-sd'), state.yearIndex), color: '#0d6e6e' },
    { label: 'SMP', value: valueAt(indicatorById('apm-smp'), state.yearIndex), color: '#e9a13b' },
    { label: 'SMA/SMK', value: valueAt(indicatorById('apm-sma'), state.yearIndex), color: '#d95f4b' },
  ];
  return `${pageHead('Pendidikan', 'Hampir semua bisa membaca, sekolah makin lama.', 'Literasi dewasa mendekati 96,5%. Tantangan terbesar berada pada transisi ke jenjang menengah atas.')}${yearToolbar(state)}
  <section class="kpi-grid">${['literasi', 'lama-sekolah', 'apm-sma', 'guru-sertifikasi'].map((id) => renderKpiCard(id, state)).join('')}</section>
  <section class="grid-even"><article class="panel"><h2>Rerata lama sekolah</h2><p>Naik perlahan menuju sembilan tahun, setara tamat SMP.</p><div class="chart-wrap">${buildLineChart({ years: YEARS, selectedIndex: state.yearIndex, series: [{ name: 'Lama sekolah', color: '#2f6fb2', values: schooling.values }], formatter: (value) => formatDecimal(value, 1) })}</div></article><article class="panel"><h2>Partisipasi menurut jenjang ${YEARS[state.yearIndex]}</h2><p>Semakin tinggi jenjang, semakin besar celah partisipasi.</p>${miniBars(levels, (value) => `${formatDecimal(value, 1)}%`)}<p><small>Sumber: Kemdikbudristek / BPS · ${YEARS[state.yearIndex]}.</small></p></article></section>
  <section class="panel"><h2>Tabel pendidikan</h2>${indicatorTable(INDICATORS.filter((item) => item.category === 'Pendidikan'), state)}</section>`;
}

export function renderRegions(state) {
  const region = state.region ?? 'Semua';
  const regions = ['Semua', ...new Set(PROVINCES.map((province) => province.region))];
  const filtered = region === 'Semua' ? PROVINCES : PROVINCES.filter((province) => province.region === region);
  const selected = PROVINCES.find((province) => province.id === state.provinceId) ?? filtered[0] ?? PROVINCES[0];
  const rows = filtered.map((province) => `<tr><td><button class="row-link" type="button" data-action="province" data-id="${province.id}">${province.name}</button></td><td>${province.region}</td><td>${formatDecimal(province.population, 1)} jt</td><td>${formatDecimal(province.poverty, 1)}%</td><td>${formatDecimal(province.literacy, 1)}%</td><td>${formatDecimal(province.density, 0)}/km²</td></tr>`).join('');
  return `${pageHead('Wilayah', 'Jawa padat, timur luas, kesenjangan masih terasa.', 'Saring provinsi menurut kelompok wilayah, lalu klik nama provinsi untuk melihat profil ringkasnya.')}${yearToolbar(state)}
  <section class="grid-2"><article class="panel"><h2>Pangsa penduduk per kelompok pulau</h2><p>Jawa menampung mayoritas penduduk; Maluku dan Papua paling kecil pangsa populasinya.</p><div class="chart-wrap">${buildDonutChart(ISLAND_SHARES, '56,1%')}</div>${legendHtml(ISLAND_SHARES)}</article><aside class="detail-card"><span class="source-pill">Profil provinsi · ${YEARS[state.yearIndex]}</span><h2>${selected.name}</h2><div class="detail-value">${formatDecimal(selected.population, 1)} jt</div><p>${selected.region}. Kemiskinan ${formatDecimal(selected.poverty, 1)}%, literasi ${formatDecimal(selected.literacy, 1)}%, kepadatan ${formatDecimal(selected.density, 0)} jiwa/km².</p>${miniBars([{ label: 'Kemiskinan', value: selected.poverty, color: '#d95f4b' }, { label: 'Literasi', value: selected.literacy, color: '#0d6e6e' }], (value) => `${formatDecimal(value, 1)}%`)}<p><small>Sumber: BPS snapshot provinsi ${YEARS[state.yearIndex]}.</small></p></aside></section>
  <section class="panel"><div class="panel-head"><div><h2>Provinsi pilihan</h2><p>${filtered.length} provinsi tampil untuk wilayah ${region}.</p></div><label>Wilayah <select id="regionSelect" data-action="region">${regions.map((item) => `<option value="${item}" ${item === region ? 'selected' : ''}>${item}</option>`).join('')}</select></label></div><div class="table-wrap"><table><thead><tr><th>Provinsi</th><th>Wilayah</th><th>Populasi</th><th>Kemiskinan</th><th>Literasi</th><th>Kepadatan</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
}

export function getFilteredIndicators(state) {
  const query = (state.query ?? '').trim().toLowerCase();
  const filtered = INDICATORS.filter((indicator) => {
    const categoryOk = !state.category || state.category === 'Semua' || indicator.category === state.category;
    const haystack = `${indicator.name} ${indicator.category} ${indicator.source} ${indicator.description}`.toLowerCase();
    return categoryOk && (!query || haystack.includes(query));
  });
  const direction = state.sortDir === 'desc' ? -1 : 1;
  return filtered.sort((a, b) => {
    if (state.sortKey === 'value') return (valueAt(a, state.yearIndex) - valueAt(b, state.yearIndex)) * direction;
    if (state.sortKey === 'category') return a.category.localeCompare(b.category) * direction;
    if (state.sortKey === 'source') return a.source.localeCompare(b.source) * direction;
    return a.name.localeCompare(b.name) * direction;
  });
}

function compactChange(indicator, current, previous) {
  if (previous === undefined) return '—';
  const diff = current - previous;
  if (indicator.changeType === 'pp') return `${diff > 0 ? '+' : ''}${formatDecimal(diff, 2)} poin`;
  const pct = previous === 0 ? 0 : (diff / Math.abs(previous)) * 100;
  return `${pct > 0 ? '+' : ''}${formatDecimal(pct, 1)}%`;
}

function comparePanel(selected, state) {
  const compare = INDICATORS.find((item) => item.id === state.compareIndicator) ?? indicatorById('pengangguran');
  const same = compare.id === selected.id;
  const options = INDICATORS.map((item) => `<option value="${item.id}" ${item.id === compare.id ? 'selected' : ''}>${item.name}</option>`).join('');
  const chart = buildIndexedCompareChart({
    primary: { name: selected.name, values: selected.values, color: '#0d6e6e' },
    compare: same ? null : { name: compare.name, values: compare.values, color: '#d95f4b' },
    years: YEARS,
    selectedIndex: state.yearIndex,
  });
  const legendItems = [{ label: `${selected.name} · ${formatIndicatorValue(selected, valueAt(selected, state.yearIndex))}`, color: '#0d6e6e' }];
  if (!same) legendItems.push({ label: `${compare.name} · ${formatIndicatorValue(compare, valueAt(compare, state.yearIndex))}`, color: '#d95f4b' });
  const rows = YEARS.map((year, index) => {
    const current = valueAt(selected, index);
    const previous = index > 0 ? valueAt(selected, index - 1) : undefined;
    const selectedRow = index === state.yearIndex ? ' class="is-selected"' : '';
    return `<tr${selectedRow}><td>${year}</td><td><strong>${formatIndicatorValue(selected, current)}</strong></td><td>${same ? '—' : formatIndicatorValue(compare, valueAt(compare, index))}</td><td><span class="yoy ${deltaClass(selected, current, previous)}">${compactChange(selected, current, previous)}</span></td></tr>`;
  }).join('');
  return `<section class="compare-box" aria-label="Bandingkan indikator"><label for="compareSelect">Bandingkan dengan<select id="compareSelect" data-action="compare">${options}</select></label><div class="chart-wrap">${chart}</div>${legendHtml(legendItems)}<p class="compare-note">Indeks ${YEARS[0]} = 100; tabel nilai asli, baris kuning ${YEARS[state.yearIndex]}.</p>${same ? '<p class="compare-note">Pembanding sama dengan indikator utama — pilih indikator lain untuk melihat dua garis.</p>' : ''}<div class="compare-table-wrap"><table class="compare-table"><thead><tr><th>Tahun</th><th>${selected.name}</th><th>${compare.name}</th><th>Δ YoY</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
}

function sortButton(state, key, label) {
  const active = state.sortKey === key;
  const arrow = active ? (state.sortDir === 'desc' ? ' ↓' : ' ↑') : '';
  return `<button type="button" data-action="sort" data-key="${key}" aria-label="Urutkan menurut ${label}">${label}${arrow}</button>`;
}

export function renderDataExplorer(state) {
  const filtered = getFilteredIndicators(state);
  const selected = filtered.find((indicator) => indicator.id === state.selectedIndicator) ?? filtered[0] ?? indicatorById(state.selectedIndicator);
  const chips = CATEGORIES.map((category) => `<button type="button" data-action="category" data-value="${category}" class="${state.category === category ? 'active' : ''}">${category}</button>`).join('');
  const rows = filtered.map((indicator) => `<tr><td><button class="row-link" type="button" data-action="select-indicator" data-id="${indicator.id}">${indicator.name}</button><br><small>${indicator.unit}</small></td><td>${indicator.category}</td><td><strong>${formatIndicatorValue(indicator, valueAt(indicator, state.yearIndex))}</strong></td><td>${indicator.source}<br><small>${YEARS[state.yearIndex]}</small></td></tr>`).join('');
  const detail = selected ? `<aside class="detail-card"><span class="source-pill">${selected.category} · ${selected.source} · ${YEARS[state.yearIndex]}</span><h2>${selected.name}</h2><div class="detail-value">${formatIndicatorValue(selected, valueAt(selected, state.yearIndex))}</div><p>${selected.description}</p><button class="primary-btn" type="button" data-action="download-csv">Unduh CSV hasil saring</button>${comparePanel(selected, state)}</aside>` : '';
  return `${pageHead('Penjelajah data', 'Cari, saring, urutkan, lalu unduh.', 'Ketik kata kunci seperti inflasi atau stunting. Klik indikator untuk melihat trennya; tombol CSV mengunduh hasil saring saat ini.')}${yearToolbar(state)}
  <section class="data-layout"><article class="panel"><div class="search-box"><label for="indicatorSearch">Cari indikator</label><input id="indicatorSearch" type="search" value="${escapeHtml(state.query ?? '')}" placeholder="inflasi, stunting, internet…" autocomplete="off"></div><div class="chip-row" aria-label="Saring kategori">${chips}</div><p><strong>${filtered.length}</strong> indikator tampil untuk ${YEARS[state.yearIndex]}.</p>${filtered.length ? `<div class="table-wrap"><table><thead><tr><th>${sortButton(state, 'name', 'Indikator')}</th><th>${sortButton(state, 'category', 'Kategori')}</th><th>${sortButton(state, 'value', `Nilai ${YEARS[state.yearIndex]}`)}</th><th>${sortButton(state, 'source', 'Sumber')}</th></tr></thead><tbody>${rows}</tbody></table></div>` : `<div class="empty-state"><h2>Tidak ada indikator yang cocok</h2><p>Coba kata kunci lain atau reset saringan.</p><button class="primary-btn" type="button" data-action="reset-data">Reset saringan</button></div>`}</article>${detail}</section>`;
}

export function renderRoute(state) {
  if (state.route === 'demografi') return renderDemography(state);
  if (state.route === 'ekonomi') return renderEconomy(state);
  if (state.route === 'kesehatan') return renderHealth(state);
  if (state.route === 'pendidikan') return renderEducation(state);
  if (state.route === 'wilayah') return renderRegions(state);
  if (state.route === 'data') return renderDataExplorer(state);
  return renderDashboard(state);
}
