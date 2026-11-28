export function formatDecimal(value, decimals = 1) {
  const fixed = Number(value).toFixed(decimals);
  const [whole, fraction] = fixed.split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return fraction ? `${grouped},${fraction}` : grouped;
}

export function formatIndicatorValue(indicator, value) {
  const prefix = indicator.prefix ?? '';
  const suffix = indicator.suffix ?? '';
  return `${prefix}${formatDecimal(value, indicator.decimals ?? 1)}${suffix}`;
}

export function formatChange(indicator, current, previous) {
  if (previous === undefined) return 'tahun awal seri';
  const diff = current - previous;
  if (indicator.changeType === 'pp') {
    return `${diff > 0 ? '+' : ''}${formatDecimal(diff, 2)} poin dari tahun lalu`;
  }
  const pct = previous === 0 ? 0 : (diff / Math.abs(previous)) * 100;
  return `${pct > 0 ? '+' : ''}${formatDecimal(pct, 1)}% dari tahun lalu`;
}

function chartScale(values, height, top, bottom) {
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) { min -= 1; max += 1; }
  const pad = (max - min) * 0.16;
  min = min < 0 ? min - pad : Math.max(0, min - pad);
  max += pad;
  const y = (value) => top + ((max - value) / (max - min)) * (bottom - top);
  return { min, max, y };
}

export function buildLineChart({ years, series, selectedIndex, unit = '', formatter = (value) => formatDecimal(value, 1) }) {
  const width = 760;
  const height = 330;
  const left = 62;
  const right = 24;
  const top = 24;
  const bottom = 282;
  const allValues = series.flatMap((item) => item.values);
  const { min, max, y } = chartScale(allValues, height, top, bottom);
  const x = (index) => left + (index / Math.max(1, years.length - 1)) * (width - left - right);
  const grid = [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
    const value = min + (max - min) * ratio;
    const yy = y(value);
    return `<g><line x1="${left}" y1="${yy}" x2="${width - right}" y2="${yy}" stroke="#dce4dc" stroke-width="1"/><text x="${left - 10}" y="${yy + 4}" text-anchor="end" font-size="12" fill="#5d737b">${formatter(value)}</text></g>`;
  }).join('');
  const zeroLine = min < 0 && max > 0 ? `<line x1="${left}" y1="${y(0)}" x2="${width - right}" y2="${y(0)}" stroke="#102a33" stroke-width="1.4" stroke-dasharray="5 5"/>` : '';
  const lines = series.map((item) => {
    const points = item.values.map((value, index) => `${x(index)},${y(value)}`).join(' ');
    const dots = item.values.map((value, index) => `<circle cx="${x(index)}" cy="${y(value)}" r="${index === selectedIndex ? 6 : 3.6}" fill="${index === selectedIndex ? '#ffffff' : item.color}" stroke="${item.color}" stroke-width="3"><title>${item.name} ${years[index]}: ${formatter(value)}${unit}</title></circle>`).join('');
    const last = item.values[item.values.length - 1];
    return `<polyline points="${points}" fill="none" stroke="${item.color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${dots}<text x="${x(item.values.length - 1) - 4}" y="${y(last) - 12}" text-anchor="end" font-size="13" font-weight="800" fill="${item.color}">${formatter(last)}</text>`;
  }).join('');
  const labels = years.map((year, index) => `<text x="${x(index)}" y="312" text-anchor="middle" font-size="12" font-weight="${index === selectedIndex ? 900 : 600}" fill="${index === selectedIndex ? '#083f4d' : '#5d737b'}">${year}</text>`).join('');
  const selectedGuide = `<line x1="${x(selectedIndex)}" y1="${top}" x2="${x(selectedIndex)}" y2="${bottom}" stroke="#e9a13b" stroke-width="2" stroke-dasharray="4 5"/>`;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik garis">${grid}${zeroLine}${selectedGuide}${lines}${labels}</svg>`;
}

export function buildGroupedBars({ years, groups, selectedIndex, formatter = (value) => formatDecimal(value, 0) }) {
  const width = 760;
  const height = 330;
  const left = 58;
  const right = 20;
  const top = 26;
  const bottom = 282;
  const values = groups.flatMap((group) => group.values);
  const max = Math.max(...values) * 1.12;
  const y = (value) => bottom - (value / max) * (bottom - top);
  const slot = (width - left - right) / years.length;
  const barWidth = Math.min(24, slot / (groups.length + 1.4));
  const grid = [0, 0.5, 1].map((ratio) => {
    const value = max * ratio;
    return `<g><line x1="${left}" y1="${y(value)}" x2="${width - right}" y2="${y(value)}" stroke="#dce4dc"/><text x="${left - 8}" y="${y(value) + 4}" text-anchor="end" font-size="12" fill="#5d737b">${formatter(value)}</text></g>`;
  }).join('');
  const bars = years.map((year, yearIndex) => {
    const center = left + slot * yearIndex + slot / 2;
    const groupBars = groups.map((group, groupIndex) => {
      const value = group.values[yearIndex];
      const bx = center - (groups.length * barWidth) / 2 + groupIndex * barWidth;
      return `<rect x="${bx}" y="${y(value)}" width="${barWidth - 3}" height="${bottom - y(value)}" rx="5" fill="${group.color}" opacity="${yearIndex === selectedIndex ? 1 : 0.72}"><title>${group.name} ${year}: ${formatter(value)}</title></rect>`;
    }).join('');
    return `${groupBars}<text x="${center}" y="312" text-anchor="middle" font-size="12" font-weight="${yearIndex === selectedIndex ? 900 : 600}" fill="#5d737b">${year}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang perdagangan">${grid}${bars}</svg>`;
}

export function buildDonutChart(items, centerLabel) {
  const total = items.reduce((sum, item) => sum + item.value, 0);
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const segments = items.map((item) => {
    const length = (item.value / total) * circumference;
    const segment = `<circle cx="120" cy="120" r="${radius}" fill="none" stroke="${item.color}" stroke-width="34" stroke-dasharray="${length} ${circumference - length}" stroke-dashoffset="${-offset}" transform="rotate(-90 120 120)"><title>${item.label}: ${formatDecimal(item.value, 1)}%</title></circle>`;
    offset += length;
    return segment;
  }).join('');
  return `<svg viewBox="0 0 240 240" role="img" aria-label="Grafik donat">${segments}<text x="120" y="114" text-anchor="middle" font-size="25" font-weight="900" fill="#102a33">${centerLabel}</text><text x="120" y="138" text-anchor="middle" font-size="12" fill="#5d737b">total 100%</text></svg>`;
}

export function buildSparkline(values, selectedIndex, color = '#0d6e6e') {
  const width = 320;
  const height = 92;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const x = (index) => 10 + (index / Math.max(1, values.length - 1)) * (width - 20);
  const y = (value) => 12 + ((max - value) / range) * (height - 26);
  const points = values.map((value, index) => `${x(index)},${y(value)}`).join(' ');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik mini"><polyline points="${points}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x(selectedIndex)}" cy="${y(values[selectedIndex])}" r="6" fill="white" stroke="${color}" stroke-width="3"/></svg>`;
}

export function buildIndexedCompareChart({ primary, compare = null, years, selectedIndex }) {
  const width = 320;
  const height = 88;
  const left = 32;
  const right = 8;
  const top = 8;
  const bottom = 70;
  const indexSeries = (values) => {
    const base = values[0];
    return values.map((value) => (base === 0 ? 0 : (value / Math.abs(base)) * 100));
  };
  const series = [{ ...primary, indexed: indexSeries(primary.values) }];
  if (compare) series.push({ ...compare, indexed: indexSeries(compare.values) });
  const allValues = series.flatMap((item) => item.indexed);
  let min = Math.min(...allValues);
  let max = Math.max(...allValues);
  if (min === max) { min -= 5; max += 5; }
  const pad = (max - min) * 0.14;
  min -= pad;
  max += pad;
  const x = (index) => left + (index / Math.max(1, years.length - 1)) * (width - left - right);
  const y = (value) => top + ((max - value) / (max - min)) * (bottom - top);
  const grid = [0, 0.5, 1].map((ratio) => {
    const value = min + (max - min) * ratio;
    return `<g><line x1="${left}" y1="${y(value)}" x2="${width - right}" y2="${y(value)}" stroke="#dce4dc" stroke-width="1"/><text x="${left - 4}" y="${y(value) + 3}" text-anchor="end" font-size="9" fill="#5d737b">${formatDecimal(value, 0)}</text></g>`;
  }).join('');
  const zeroLine = min < 0 && max > 0 ? `<line x1="${left}" y1="${y(0)}" x2="${width - right}" y2="${y(0)}" stroke="#102a33" stroke-width="1" stroke-dasharray="4 4"/>` : '';
  const lines = series.map((item) => {
    const points = item.indexed.map((value, index) => `${x(index)},${y(value)}`).join(' ');
    const dots = item.indexed.map((value, index) => `<circle cx="${x(index)}" cy="${y(value)}" r="${index === selectedIndex ? 4.6 : 2.4}" fill="${index === selectedIndex ? '#ffffff' : item.color}" stroke="${item.color}" stroke-width="2.4"><title>${item.name} ${years[index]}: indeks ${formatDecimal(value, 1)}</title></circle>`).join('');
    return `<polyline points="${points}" fill="none" stroke="${item.color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${dots}`;
  }).join('');
  const labels = years.map((year, index) => `<text x="${x(index)}" y="84" text-anchor="middle" font-size="9" font-weight="${index === selectedIndex ? 900 : 600}" fill="${index === selectedIndex ? '#083f4d' : '#5d737b'}">${year}</text>`).join('');
  const selectedGuide = `<line x1="${x(selectedIndex)}" y1="${top}" x2="${x(selectedIndex)}" y2="${bottom}" stroke="#e9a13b" stroke-width="1.6" stroke-dasharray="3 4"/>`;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik perbandingan terindeks 2019 sama dengan 100">${grid}${zeroLine}${selectedGuide}${lines}${labels}</svg>`;
}

export function legendHtml(items) {
  return `<div class="legend">${items.map((item) => `<span><i style="background:${item.color}"></i>${item.label ?? item.name}</span>`).join('')}</div>`;
}
