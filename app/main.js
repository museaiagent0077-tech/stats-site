// StatNusa: hash routes, one page per section, charts drawn after render.
// State lives in memory only — the site stores nothing on the device.
//
//   #/                dashboard
//   #/population      population by year, age structure, province table
//   #/economy         GDP, inflation, jobs, trade, sectors
//   #/explore         every indicator, 2020–2024
//   #/compare         two provinces side by side
//   #/about           sources & methods
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { INDICATORS, SERIES } from './data.js';
import { ageGroups, sectorsSorted, seriesFor } from './store.js';
import { drawBarChart, drawDonut, drawLineChart, drawTwoLines } from './charts.js';
import {
  aboutPage,
  comparePage,
  dashboard,
  economyPage,
  explorerPage,
  missing,
  populationPage,
} from './views.js';

const app = document.getElementById('app');

const state = {
  provinceSearch: '',
  provinceSort: 'pop',
  selectedProvince: null,
  indicator: 'populationM',
  indicatorSearch: '',
  compareA: 'West Java',
  compareB: 'DKI Jakarta',
};

function drawCharts(route) {
  const byId = (id) => document.getElementById(id);
  if (route === '' || route === 'dashboard') {
    const pop = byId('chart-pop');
    if (pop) {
      drawBarChart(pop, seriesFor('populationM').map((p) => ({ label: p.year, value: p.value })), {
        format: (v) => `${v.toFixed(0)}m`,
        label: (p) => p.value.toFixed(1),
      });
    }
    const growth = byId('chart-growth');
    if (growth) {
      drawLineChart(growth, seriesFor('gdpGrowth').map((p) => ({ label: p.year, value: p.value })), {
        format: (v) => `${v.toFixed(1)}%`,
        label: (p) => `${p.value.toFixed(2)}%`,
      });
    }
    const sectors = byId('chart-sectors');
    if (sectors) {
      const sorted = sectorsSorted();
      const top = sorted.slice(0, 7);
      const rest = sorted.slice(7).reduce((s, x) => s + x.share, 0);
      const slices = [...top.map((s) => ({ label: s.name, value: s.share })), { label: 'Other sectors', value: rest }];
      drawDonut(sectors, slices, { centerLabel: 'GDP 2024', centerSub: 'by sector' });
    }
  }
  if (route === 'population') {
    const line = byId('chart-pop-line');
    if (line) {
      drawLineChart(line, seriesFor('populationM').map((p) => ({ label: p.year, value: p.value })), {
        format: (v) => `${v.toFixed(0)}m`,
        label: (p) => p.value.toFixed(1),
      });
    }
    const age = byId('chart-age');
    if (age) {
      drawDonut(age, ageGroups().map((g) => ({ label: g.group, value: g.share })), {
        centerLabel: 'Age 2024',
        centerSub: 'share of people',
      });
    }
  }
  if (route === 'economy') {
    const gdp = byId('chart-gdp');
    if (gdp) {
      drawLineChart(gdp, seriesFor('gdpRpT').map((p) => ({ label: p.year, value: p.value })), {
        format: (v) => `${Math.round(v).toLocaleString('en-US')}`,
        label: (p) => `${p.value.toLocaleString('en-US')}`,
      });
    }
    const inf = byId('chart-inflation');
    if (inf) {
      drawLineChart(inf, seriesFor('inflation').map((p) => ({ label: p.year, value: p.value })), {
        format: (v) => `${v.toFixed(1)}%`,
        label: (p) => `${p.value.toFixed(2)}%`,
        color: '#b4552d',
      });
    }
    const jobs = byId('chart-jobs');
    if (jobs) {
      drawTwoLines(jobs, [
        { label: 'Unemployment', color: '#0b5e5b', points: seriesFor('unemployment').map((p) => ({ label: p.year, value: p.value })) },
        { label: 'Poverty', color: '#c98a1b', points: seriesFor('poverty').map((p) => ({ label: p.year, value: p.value })) },
      ], { format: (v) => `${v.toFixed(1)}%` });
    }
  }
  if (route === 'explore') {
    const chart = byId('chart-indicator');
    if (chart) {
      const ind = INDICATORS.find((i) => i.key === state.indicator) || INDICATORS[0];
      drawLineChart(chart, seriesFor(ind.key).map((p) => ({ label: p.year, value: p.value })), {
        format: (v) => v.toFixed(1),
        label: (p) => String(p.value),
      });
    }
  }
}

function wire(route) {
  document.querySelectorAll('.nav a').forEach((a) => {
    const r = a.getAttribute('data-route');
    a.classList.toggle('active', (route === '' && r === 'dashboard') || r === route);
  });
  if (route === 'population') {
    const search = document.getElementById('provSearch');
    if (search) {
      search.addEventListener('input', () => {
        state.provinceSearch = search.value;
        const q = search.value.toLowerCase();
        document.querySelectorAll('tbody tr').forEach((tr) => {
          tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none';
        });
      });
    }
    const sort = document.getElementById('provSort');
    if (sort) sort.addEventListener('change', () => { state.provinceSort = sort.value; render(); });
    document.querySelectorAll('[data-action="select-province"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedProvince = btn.getAttribute('data-name');
        render();
      });
    });
  }
  if (route === 'explore') {
    const search = document.getElementById('indSearch');
    if (search) {
      search.addEventListener('input', () => {
        state.indicatorSearch = search.value;
        const q = search.value.toLowerCase();
        document.querySelectorAll('.chip').forEach((chip) => {
          chip.style.display = chip.textContent.toLowerCase().includes(q) ? '' : 'none';
        });
      });
    }
    document.querySelectorAll('[data-action="pick-indicator"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.indicator = btn.getAttribute('data-key');
        render();
      });
    });
  }
  if (route === 'compare') {
    const a = document.getElementById('compareA');
    const b = document.getElementById('compareB');
    if (a) a.addEventListener('change', () => { state.compareA = a.value; render(); });
    if (b) b.addEventListener('change', () => { state.compareB = b.value; render(); });
  }
}

function render() {
  window.__shotReady = false;
  const hash = location.hash.replace(/^#\/?/, '');
  const route = hash.split('/')[0] || '';
  let html;
  let title = 'StatNusa — Indonesia in Numbers';
  if (route === '') { html = dashboard(); }
  else if (route === 'population') { html = populationPage(state); title = 'Population | StatNusa'; }
  else if (route === 'economy') { html = economyPage(); title = 'Economy | StatNusa'; }
  else if (route === 'explore') { html = explorerPage(state); title = 'Explore the data | StatNusa'; }
  else if (route === 'compare') { html = comparePage(state); title = 'Compare provinces | StatNusa'; }
  else if (route === 'about') { html = aboutPage(); title = 'Sources & methods | StatNusa'; }
  else { html = missing(); title = 'Not found | StatNusa'; }
  document.title = title;
  app.innerHTML = html;
  wire(route);
  drawCharts(route === '' ? 'dashboard' : route);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
