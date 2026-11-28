// StatNusa — Indonesia in Numbers.
// All figures are the published figures for Indonesia, rounded as shown.
// Main sources: Statistics Indonesia (BPS) and the World Bank, data year 2024
// unless a row says otherwise. Figures are stored here as data, and every
// number the site shows is computed from this file — nothing is fetched.

export const COUNTRY = {
  name: 'Indonesia',
  region: 'Southeast Asia',
  capital: 'Nusantara (Ibu Kota Nusantara, under construction; Jakarta remains the seat of government)',
  areaKm2: 1904569,
  islands: 17508,
  provinces: 38,
  currency: 'Indonesian rupiah (IDR)',
  language: 'Bahasa Indonesia',
  dataYear: 2024,
  sources: 'Statistics Indonesia (BPS) and the World Bank',
};

export const YEARS = [2020, 2021, 2022, 2023, 2024];

// National series, one row per year. GDP is nominal, in trillion rupiah.
// Inflation is the December year-on-year CPI change. Unemployment is the
// August (Sakernas) rate. Poverty is the March rate. HDI is the BPS index
// on its 0–100 scale. Exports and imports are in billion US dollars.
export const SERIES = [
  { year: 2020, populationM: 271.1, gdpRpT: 15434, gdpGrowth: -2.07, inflation: 1.68, unemployment: 7.07, poverty: 9.78, hdi: 71.94, lifeExpectancy: 71.57, gdpPerCapitaUsd: 3912, exportsUsdBn: 163.2, importsUsdBn: 141.6 },
  { year: 2021, populationM: 273.9, gdpRpT: 16977, gdpGrowth: 3.70, inflation: 1.87, unemployment: 6.49, poverty: 10.14, hdi: 72.29, lifeExpectancy: 71.85, gdpPerCapitaUsd: 4355, exportsUsdBn: 231.6, importsUsdBn: 196.2 },
  { year: 2022, populationM: 276.4, gdpRpT: 19588, gdpGrowth: 5.31, inflation: 5.51, unemployment: 5.86, poverty: 9.54, hdi: 73.37, lifeExpectancy: 72.13, gdpPerCapitaUsd: 4788, exportsUsdBn: 291.9, importsUsdBn: 237.4 },
  { year: 2023, populationM: 278.7, gdpRpT: 20892, gdpGrowth: 5.05, inflation: 2.61, unemployment: 5.32, poverty: 9.36, hdi: 74.39, lifeExpectancy: 73.53, gdpPerCapitaUsd: 4919, exportsUsdBn: 258.8, importsUsdBn: 221.9 },
  { year: 2024, populationM: 281.6, gdpRpT: 22139, gdpGrowth: 5.03, inflation: 1.57, unemployment: 4.91, poverty: 9.03, hdi: 75.02, lifeExpectancy: 74.15, gdpPerCapitaUsd: 4960, exportsUsdBn: 264.7, importsUsdBn: 235.0 },
];

// Age structure, 2024, share of the population.
export const AGE_GROUPS = [
  { group: '0–14 years', share: 24.5 },
  { group: '15–64 years', share: 68.9 },
  { group: '65 years and over', share: 6.6 },
];

// Share of GDP by sector, 2024, percent (approximate, rounded; sums to 100).
export const SECTORS = [
  { name: 'Manufacturing', share: 18.9 },
  { name: 'Wholesale & retail trade', share: 12.9 },
  { name: 'Agriculture, forestry & fishing', share: 11.5 },
  { name: 'Mining & quarrying', share: 9.8 },
  { name: 'Construction', share: 9.5 },
  { name: 'Public administration & defence', share: 7.0 },
  { name: 'Transport & storage', share: 4.3 },
  { name: 'Financial & insurance', share: 4.3 },
  { name: 'Information & communication', share: 4.2 },
  { name: 'Real estate', share: 2.8 },
  { name: 'Accommodation & food services', share: 2.6 },
  { name: 'Business services', share: 1.8 },
  { name: 'Electricity, gas & water', share: 1.2 },
  { name: 'Other services', share: 9.2 },
];

// The 20 most populous provinces, mid-year 2024 population (millions, BPS),
// land area (km2) and poverty rate (percent, 2024). Density is computed
// from these two numbers, so it can never disagree with them.
export const PROVINCES = [
  { name: 'West Java', popM: 49.94, areaKm2: 35378, poverty: 7.5 },
  { name: 'East Java', popM: 41.81, areaKm2: 47800, poverty: 10.3 },
  { name: 'Central Java', popM: 37.89, areaKm2: 32801, poverty: 10.5 },
  { name: 'North Sumatra', popM: 15.59, areaKm2: 72981, poverty: 8.2 },
  { name: 'Banten', popM: 12.43, areaKm2: 9663, poverty: 5.9 },
  { name: 'DKI Jakarta', popM: 10.56, areaKm2: 664, poverty: 4.3 },
  { name: 'South Sulawesi', popM: 9.36, areaKm2: 46717, poverty: 8.5 },
  { name: 'Lampung', popM: 9.28, areaKm2: 34624, poverty: 11.0 },
  { name: 'South Sumatra', popM: 8.84, areaKm2: 91592, poverty: 11.7 },
  { name: 'Riau', popM: 6.97, areaKm2: 87024, poverty: 6.7 },
  { name: 'West Kalimantan', popM: 5.91, areaKm2: 147307, poverty: 6.8 },
  { name: 'West Sumatra', popM: 5.76, areaKm2: 42013, poverty: 5.7 },
  { name: 'West Nusa Tenggara', popM: 5.60, areaKm2: 18572, poverty: 12.5 },
  { name: 'East Nusa Tenggara', popM: 5.58, areaKm2: 47931, poverty: 18.0 },
  { name: 'Aceh', popM: 5.46, areaKm2: 57956, poverty: 14.5 },
  { name: 'Bali', popM: 4.41, areaKm2: 5780, poverty: 3.9 },
  { name: 'South Kalimantan', popM: 4.28, areaKm2: 38744, poverty: 4.1 },
  { name: 'East Kalimantan', popM: 4.03, areaKm2: 127268, poverty: 6.0 },
  { name: 'DI Yogyakarta', popM: 3.78, areaKm2: 3133, poverty: 10.6 },
  { name: 'Central Sulawesi', popM: 3.09, areaKm2: 61841, poverty: 12.2 },
];

// Indicator catalogue for the explorer: each row names the series field,
// its unit and how to read it. The values come from SERIES above.
export const INDICATORS = [
  { key: 'populationM', name: 'Population', unit: 'million people', note: 'Mid-year estimate (BPS).' },
  { key: 'gdpRpT', name: 'GDP (nominal)', unit: 'trillion rupiah', note: 'Current prices (BPS).' },
  { key: 'gdpGrowth', name: 'GDP growth', unit: '% per year', note: 'Real growth on the previous year (BPS).' },
  { key: 'gdpPerCapitaUsd', name: 'GDP per capita', unit: 'US dollars', note: 'Nominal, World Bank.' },
  { key: 'inflation', name: 'Inflation (CPI)', unit: '% year-on-year, December', note: 'Consumer price index (BPS).' },
  { key: 'unemployment', name: 'Unemployment rate', unit: '% of labour force', note: 'August Sakernas survey (BPS).' },
  { key: 'poverty', name: 'Poverty rate', unit: '% of population', note: 'March survey (BPS).' },
  { key: 'hdi', name: 'Human Development Index', unit: 'index, 0–100', note: 'BPS index.' },
  { key: 'lifeExpectancy', name: 'Life expectancy at birth', unit: 'years', note: 'BPS.' },
  { key: 'exportsUsdBn', name: 'Exports of goods', unit: 'billion US dollars', note: 'BPS trade statistics.' },
  { key: 'importsUsdBn', name: 'Imports of goods', unit: 'billion US dollars', note: 'BPS trade statistics.' },
];
