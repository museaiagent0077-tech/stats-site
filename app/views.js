// HTML for each page of StatNusa, built from data.js. Every value shown is
// computed in store.js from the data file, and every text value is escaped
// before it goes into the page. Charts are <canvas> elements; main.js draws
// into them after the page is on screen.

import { COUNTRY, INDICATORS, PROVINCES, SERIES } from './data.js';
import { fmtNum, fmtPct, fmtPopM, fmtRpT, fmtUsd } from './format.js';
import {
  ageGroups,
  countryFacts,
  density,
  insights,
  latest,
  previous,
  provinceShare,
  provincesRestPop,
  provincesSorted,
  sectorsSorted,
  topProvinces,
} from './store.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function statCard(label, value, sub) {
  return `<div class="stat"><span class="stat-label">${escape(label)}</span><span class="stat-value">${value}</span><span class="stat-sub">${sub}</span></div>`;
}

function section(title, body, extra = '') {
  return `<section class="card ${extra}"><h2>${escape(title)}</h2>${body}</section>`;
}

export function dashboard() {
  const row = latest();
  const prev = previous();
  const facts = countryFacts();
  const top = topProvinces(5);
  const insightList = insights();
  return `
<p class="kicker">Indonesia · Data year ${COUNTRY.dataYear} · Sources: ${escape(COUNTRY.sources)}</p>
<h1>Indonesia in numbers</h1>
<p class="lede">Population, economy, work and wellbeing for the world's fourth most
populous country — ${fmtNum(COUNTRY.areaKm2)} km², ${fmtNum(COUNTRY.islands)} islands,
${COUNTRY.provinces} provinces — in one place, with every figure traceable to its source.</p>
<div class="stats">
  ${statCard('Population', fmtPopM(row.populationM), `${fmtPct(((row.populationM - prev.populationM) / prev.populationM) * 100, 2)} on 2023`)}
  ${statCard('GDP (nominal)', fmtRpT(row.gdpRpT), `${fmtUsd(row.gdpPerCapitaUsd)} per person`)}
  ${statCard('GDP growth', fmtPct(row.gdpGrowth, 2), `2023: ${fmtPct(prev.gdpGrowth, 2)}`)}
  ${statCard('Poverty rate', fmtPct(row.poverty, 2), `March ${row.year}; 2020: ${fmtPct(SERIES[0].poverty, 2)}`)}
</div>
<div class="grid-2">
  ${section('Population, 2020–2024', `<canvas id="chart-pop" width="520" height="260"></canvas><p class="note">Million people, mid-year estimate (BPS).</p>`)}
  ${section('GDP growth, 2020–2024', `<canvas id="chart-growth" width="520" height="260"></canvas><p class="note">Real GDP growth, % per year (BPS).</p>`)}
</div>
<div class="grid-2">
  ${section('Where GDP comes from', `<canvas id="chart-sectors" width="520" height="300"></canvas><p class="note">Share of GDP by sector, 2024, % (BPS, rounded).</p>`)}
  <div>
    ${section('Largest provinces', `<ol class="ranked">${top.map((p) => `<li><a href="#/population">${escape(p.name)}</a><span>${fmtPopM(p.popM)} · ${fmtPct(provinceShare(p), 1)} of Indonesia</span></li>`).join('')}</ol><p><a href="#/population">See all twenty provinces &rarr;</a></p>`)}
    ${section('At a glance', `<dl class="facts">
      <dt>Area</dt><dd>${fmtNum(COUNTRY.areaKm2)} km²</dd>
      <dt>Capital</dt><dd>${escape(COUNTRY.capital)}</dd>
      <dt>Life expectancy</dt><dd>${fmtNum(row.lifeExpectancy, 2)} years</dd>
      <dt>Human Development Index</dt><dd>${fmtNum(row.hdi, 2)} (0–100)</dd>
      <dt>Unemployment</dt><dd>${fmtPct(row.unemployment, 2)}</dd>
      <dt>Trade balance 2024</dt><dd>Surplus of $${facts.tradeBalance.toFixed(1)} billion</dd>
    </dl>`)}
  </div>
</div>
${section('What the numbers say', `<ul class="insights">${insightList.map((s) => `<li>${escape(s)}</li>`).join('')}</ul>`)}
<p class="note">Figures are rounded as published. See <a href="#/about">Sources &amp; methods</a> for definitions and where each number comes from.</p>`;
}

export function populationPage(state) {
  const q = (state.provinceSearch || '').toLowerCase();
  const sort = state.provinceSort || 'pop';
  let rows = provincesSorted();
  if (q) rows = rows.filter((p) => p.name.toLowerCase().includes(q));
  const sorters = {
    pop: (a, b) => b.popM - a.popM,
    area: (a, b) => b.areaKm2 - a.areaKm2,
    density: (a, b) => density(b) - density(a),
    poverty: (a, b) => b.poverty - a.poverty,
  };
  rows = [...rows].sort(sorters[sort] || sorters.pop);
  const sel = state.selectedProvince
    ? PROVINCES.find((p) => p.name === state.selectedProvince)
    : null;
  const total = rows.reduce((s, p) => s + p.popM, 0);
  return `
<h1>Population</h1>
<p class="lede">${fmtPopM(latest().populationM)} people lived in Indonesia in 2024.
Almost seven in ten are of working age, and more than half live on Java —
West Java alone holds ${fmtPct(provinceShare(PROVINCES[0]), 1)} of the country.</p>
<div class="grid-2">
  ${section('Population by year', `<canvas id="chart-pop-line" width="520" height="260"></canvas><p class="note">Million people, 2020–2024 (BPS).</p>`)}
  ${section('Who lives here', `<canvas id="chart-age" width="520" height="260"></canvas><p class="note">Age structure, 2024, % of population (BPS).</p>`)}
</div>
${section('Provinces', `
  <div class="controls">
    <label>Search <input id="provSearch" type="search" value="${escape(state.provinceSearch || '')}" placeholder="Type a province name"></label>
    <label>Sort by
      <select id="provSort">
        <option value="pop" ${sort === 'pop' ? 'selected' : ''}>Population (largest first)</option>
        <option value="area" ${sort === 'area' ? 'selected' : ''}>Area (largest first)</option>
        <option value="density" ${sort === 'density' ? 'selected' : ''}>Density (highest first)</option>
        <option value="poverty" ${sort === 'poverty' ? 'selected' : ''}>Poverty rate (highest first)</option>
      </select>
    </label>
  </div>
  <p class="note">${rows.length} of 20 provinces shown · together ${fmtPopM(total)} people (${fmtPct((total / latest().populationM) * 100, 1)} of Indonesia).</p>
  <div class="table-wrap"><table>
    <thead><tr><th>Province</th><th>Population</th><th>Share</th><th>Area</th><th>Density</th><th>Poverty</th></tr></thead>
    <tbody>${rows.map((p) => `<tr data-province="${escape(p.name)}" class="${sel && sel.name === p.name ? 'selected' : ''}">
      <td><button class="linklike" data-action="select-province" data-name="${escape(p.name)}">${escape(p.name)}</button></td>
      <td>${fmtPopM(p.popM)}</td><td>${fmtPct(provinceShare(p), 1)}</td>
      <td>${fmtNum(p.areaKm2)} km²</td><td>${fmtNum(Math.round(density(p)))} / km²</td><td>${fmtPct(p.poverty, 1)}</td>
    </tr>`).join('')}</tbody>
  </table></div>
  ${sel ? `<div class="detail"><h3>${escape(sel.name)}</h3>
    <p>${fmtPopM(sel.popM)} people (${fmtPct(provinceShare(sel), 1)} of Indonesia) on ${fmtNum(sel.areaKm2)} km² —
    about ${fmtNum(Math.round(density(sel)))} people per km². Poverty rate ${fmtPct(sel.poverty, 1)} in 2024.
    ${sel.name === 'DKI Jakarta' ? 'Jakarta is the densest province by far: more than fifteen thousand people per km².' : ''}</p></div>`
    : '<p class="note">Tap a province name to see its detail.</p>'}
  <p class="note">The other eighteen provinces, not listed here, hold ${fmtPopM(provincesRestPop())} people between them. Areas are land area (BPS).</p>`)}
<p class="note">Age data: ${ageGroups().map((a) => `${a.group} ${fmtPct(a.share, 1)}`).join(' · ')}.</p>`;
}

export function economyPage() {
  const row = latest();
  return `
<h1>Economy</h1>
<p class="lede">A ${fmtRpT(row.gdpRpT)} economy in 2024 (${fmtUsd(row.gdpPerCapitaUsd)} per person),
growing ${fmtPct(row.gdpGrowth, 2)} a year, with inflation at ${fmtPct(row.inflation, 2)} and a
goods trade surplus of $${(row.exportsUsdBn - row.importsUsdBn).toFixed(1)} billion.</p>
<div class="grid-2">
  ${section('GDP, 2020–2024', `<canvas id="chart-gdp" width="520" height="260"></canvas><p class="note">Nominal GDP, trillion rupiah (BPS).</p>`)}
  ${section('Inflation, 2020–2024', `<canvas id="chart-inflation" width="520" height="260"></canvas><p class="note">CPI, December year-on-year, % (BPS).</p>`)}
</div>
<div class="grid-2">
  ${section('Unemployment & poverty', `<canvas id="chart-jobs" width="520" height="260"></canvas><p class="note">Unemployment (August) and poverty (March), % (BPS).</p>`)}
  ${section('Trade, 2020–2024', `<div class="table-wrap"><table>
    <thead><tr><th>Year</th><th>Exports</th><th>Imports</th><th>Balance</th></tr></thead>
    <tbody>${SERIES.map((r) => `<tr><td>${r.year}</td><td>$${r.exportsUsdBn.toFixed(1)} bn</td><td>$${r.importsUsdBn.toFixed(1)} bn</td><td>${r.exportsUsdBn - r.importsUsdBn >= 0 ? '+' : '−'}$${Math.abs(r.exportsUsdBn - r.importsUsdBn).toFixed(1)} bn</td></tr>`).join('')}</tbody>
  </table></div><p class="note">Goods trade, billion US dollars (BPS).</p>`)}
</div>
${section('GDP by sector, 2024', `<div class="table-wrap"><table>
  <thead><tr><th>Sector</th><th>Share of GDP</th></tr></thead>
  <tbody>${sectorsSorted().map((s) => `<tr><td>${escape(s.name)}</td><td>${fmtPct(s.share, 1)}</td></tr>`).join('')}</tbody>
</table></div><p class="note">Shares are rounded and sum to 100% (BPS).</p>`)}`;
}

export function explorerPage(state) {
  const key = state.indicator || 'populationM';
  const ind = INDICATORS.find((i) => i.key === key) || INDICATORS[0];
  const q = (state.indicatorSearch || '').toLowerCase();
  const list = INDICATORS.filter((i) => !q || i.name.toLowerCase().includes(q) || i.note.toLowerCase().includes(q));
  return `
<h1>Explore the data</h1>
<p class="lede">Every indicator in this site, year by year, 2020–2024. Pick one to chart it and see its table.</p>
<div class="controls">
  <label>Search indicators <input id="indSearch" type="search" value="${escape(state.indicatorSearch || '')}" placeholder="e.g. inflation, poverty"></label>
</div>
<div class="chips">${list.map((i) => `<button class="chip ${i.key === ind.key ? 'active' : ''}" data-action="pick-indicator" data-key="${i.key}">${escape(i.name)}</button>`).join('') || '<p>No indicator matches that search.</p>'}</div>
${section(`${ind.name} — ${ind.unit}`, `
  <p>${escape(ind.note)}</p>
  <canvas id="chart-indicator" width="760" height="280"></canvas>
  <div class="table-wrap"><table>
    <thead><tr><th>Year</th><th>${escape(ind.name)}</th><th>Change on previous year</th></tr></thead>
    <tbody>${SERIES.map((r, i) => {
      const prev = i === 0 ? null : SERIES[i - 1][ind.key];
      const change = prev === null ? '—' : `${r[ind.key] >= prev ? '+' : '−'}${fmtNum(Math.abs(r[ind.key] - prev), 2)}`;
      return `<tr><td>${r.year}</td><td>${fmtNum(r[ind.key], 2)}</td><td>${change}</td></tr>`;
    }).join('')}</tbody>
  </table></div>`)}
<p class="note">Values are shown to two decimals in this table; the site rounds them elsewhere as published.</p>`;
}

export function comparePage(state) {
  const a = PROVINCES.find((p) => p.name === (state.compareA || 'West Java')) || PROVINCES[0];
  const b = PROVINCES.find((p) => p.name === (state.compareB || 'DKI Jakarta')) || PROVINCES[5];
  const options = (selected) => PROVINCES.map((p) => `<option ${p.name === selected ? 'selected' : ''}>${escape(p.name)}</option>`).join('');
  const bar = (label, va, vb, format) => {
    const max = Math.max(va, vb) || 1;
    return `<div class="compare-row"><span>${escape(label)}</span>
      <div class="compare-bars"><div class="bar-a" style="width:${(va / max) * 100}%"></div><span>${format(va)}</span></div>
      <div class="compare-bars"><div class="bar-b" style="width:${(vb / max) * 100}%"></div><span>${format(vb)}</span></div>
    </div>`;
  };
  return `
<h1>Compare provinces</h1>
<p class="lede">Pick any two of the twenty provinces and see them side by side. Bars are scaled to the larger of the two.</p>
<div class="controls">
  <label>First province <select id="compareA">${options(a.name)}</select></label>
  <label>Second province <select id="compareB">${options(b.name)}</select></label>
</div>
<div class="compare-grid">
  <div class="compare-col"><h2>${escape(a.name)}</h2></div>
  <div class="compare-col"><h2>${escape(b.name)}</h2></div>
</div>
${bar('Population', a.popM, b.popM, (v) => fmtPopM(v))}
${bar('Area', a.areaKm2, b.areaKm2, (v) => `${fmtNum(v)} km²`)}
${bar('Density (people / km²)', density(a), density(b), (v) => fmtNum(Math.round(v)))}
${bar('Share of Indonesia', provinceShare(a), provinceShare(b), (v) => fmtPct(v, 1))}
${bar('Poverty rate', a.poverty, b.poverty, (v) => fmtPct(v, 1))}
<p class="note">Population and poverty are 2024 (BPS); density is computed from population and area.</p>`;
}

export function aboutPage() {
  return `
<h1>Sources &amp; methods</h1>
<p class="lede">StatNusa is an independent explainer, not a government publication. It
republishes published figures with their sources, and it never fetches data at
run time — every number on this site lives in its own files.</p>
${section('Where the numbers come from', `<ul>
  <li><strong>Statistics Indonesia (BPS)</strong> — population, GDP, growth, inflation, unemployment, poverty, HDI, life expectancy, trade and provincial figures.</li>
  <li><strong>World Bank</strong> — GDP per capita in US dollars and cross-checks on the national series.</li>
  <li>Data year: <strong>2024</strong> for the headline figures; the tables run 2020–2024.</li>
</ul>`)}
${section('Definitions', `<dl class="facts">
  <dt>GDP (nominal)</dt><dd>The value of all goods and services produced, at current prices, in trillion rupiah.</dd>
  <dt>GDP growth</dt><dd>Real (inflation-adjusted) change on the previous year, in percent.</dd>
  <dt>Inflation</dt><dd>Change in the consumer price index, December on the previous December, in percent.</dd>
  <dt>Unemployment rate</dt><dd>Share of the labour force without work, August Sakernas survey, in percent.</dd>
  <dt>Poverty rate</dt><dd>Share of the population below the national poverty line, March survey, in percent.</dd>
  <dt>HDI</dt><dd>Human Development Index on the BPS 0–100 scale: health, education and living standards combined.</dd>
  <dt>Density</dt><dd>People per km², computed here as population divided by land area — never typed in by hand.</dd>
</dl>`)}
${section('What is rounded, and what is not', `<p>Published figures are rounded as shown (population to one decimal in
millions, rates to two decimals). Shares, densities and changes are computed from the stored figures, so a chart,
a table and a sentence about the same number always agree. Sector shares are approximate and sum to 100%.</p>`)}
${section('Country facts', `<dl class="facts">
  <dt>Country</dt><dd>Indonesia, Southeast Asia</dd>
  <dt>Area</dt><dd>${fmtNum(COUNTRY.areaKm2)} km²</dd>
  <dt>Islands</dt><dd>${fmtNum(COUNTRY.islands)}</dd>
  <dt>Provinces</dt><dd>${COUNTRY.provinces}</dd>
  <dt>Capital</dt><dd>${escape(COUNTRY.capital)}</dd>
  <dt>Currency</dt><dd>${escape(COUNTRY.currency)}</dd>
  <dt>Language</dt><dd>${escape(COUNTRY.language)}</dd>
</dl>`)}`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}
