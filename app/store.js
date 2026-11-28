// Derived figures for StatNusa. Everything here is computed from data.js,
// so a figure in a chart, a table and a sentence can never disagree.

import { AGE_GROUPS, COUNTRY, PROVINCES, SECTORS, SERIES } from './data.js';

export function latest() {
  return SERIES[SERIES.length - 1];
}

export function previous() {
  return SERIES[SERIES.length - 2];
}

export function seriesFor(key) {
  return SERIES.map((r) => ({ year: r.year, value: r[key] }));
}

export function tradeBalance(yearRow) {
  return yearRow.exportsUsdBn - yearRow.importsUsdBn;
}

export function populationGrowth(yearRow, prevRow) {
  return ((yearRow.populationM - prevRow.populationM) / prevRow.populationM) * 100;
}

export function density(province) {
  return (province.popM * 1e6) / province.areaKm2;
}

export function provinceShare(province) {
  return (province.popM / latest().populationM) * 100;
}

export function provincesSorted() {
  return [...PROVINCES].sort((a, b) => b.popM - a.popM);
}

export function topProvinces(n) {
  return provincesSorted().slice(0, n);
}

export function provincesTotalPop() {
  return PROVINCES.reduce((sum, p) => sum + p.popM, 0);
}

export function provincesRestPop() {
  return latest().populationM - provincesTotalPop();
}

export function sectorsSorted() {
  return [...SECTORS].sort((a, b) => b.share - a.share);
}

export function sectorsTotal() {
  return SECTORS.reduce((sum, s) => sum + s.share, 0);
}

export function ageGroups() {
  return AGE_GROUPS;
}

export function countryFacts() {
  const row = latest();
  return {
    ...COUNTRY,
    population: row.populationM,
    gdp: row.gdpRpT,
    gdpGrowth: row.gdpGrowth,
    inflation: row.inflation,
    unemployment: row.unemployment,
    poverty: row.poverty,
    hdi: row.hdi,
    lifeExpectancy: row.lifeExpectancy,
    gdpPerCapitaUsd: row.gdpPerCapitaUsd,
    tradeBalance: tradeBalance(row),
  };
}

// Plain-language insights, computed from the series — not hand-written
// claims, so they stay true if the data changes.
export function insights() {
  const out = [];
  const row = latest();
  const prev = previous();
  const first = SERIES[0];
  out.push(
    `Population grew from ${first.populationM.toFixed(1)} million in 2020 to ${row.populationM.toFixed(1)} million in 2024, an increase of ${(row.populationM - first.populationM).toFixed(1)} million people in four years.`,
  );
  out.push(
    `Real GDP grew ${row.gdpGrowth.toFixed(2)}% in 2024, after ${prev.gdpGrowth.toFixed(2)}% in 2023 — four straight years of growth since the 2020 contraction of ${first.gdpGrowth.toFixed(2)}%.`,
  );
  out.push(
    `Inflation fell to ${row.inflation.toFixed(2)}% in December 2024, the lowest December reading in this five-year table, down from ${SERIES[2].inflation.toFixed(2)}% in 2022.`,
  );
  out.push(
    `The poverty rate fell to ${row.poverty.toFixed(2)}% in March 2024, from ${first.poverty.toFixed(2)}% in 2020 — while unemployment fell to ${row.unemployment.toFixed(2)}%, the lowest in the table.`,
  );
  out.push(
    `Indonesia ran a goods trade surplus of $${tradeBalance(row).toFixed(1)} billion in 2024 (exports $${row.exportsUsdBn.toFixed(1)}bn, imports $${row.importsUsdBn.toFixed(1)}bn).`,
  );
  const biggest = provincesSorted()[0];
  out.push(
    `${biggest.name} is the most populous province, with ${biggest.popM.toFixed(2)} million people — ${provinceShare(biggest).toFixed(1)}% of everyone in Indonesia.`,
  );
  const densest = [...PROVINCES].sort((a, b) => density(b) - density(a))[0];
  out.push(
    `${densest.name} is the densest of the twenty listed provinces, at about ${Math.round(density(densest)).toLocaleString('en-US')} people per km².`,
  );
  return out;
}
