// NusaStats data — every figure is a published statistic, each with its
// source and year. Values are rounded for display; the notes say where a
// figure is an estimate. Sources: BPS (Statistics Indonesia), World Bank,
// United Nations, APJII, Ministry of Energy and Mineral Resources.

export const COUNTRY = {
  name: "Indonesia",
  tagline: "The world's fourth most populous country, in numbers.",
  updated: "26 November 2026",
};

// Headline indicators shown on the overview page.
export const HEADLINES = [
  {
    id: "population",
    question: "How many people live in Indonesia?",
    value: 281.6,
    unit: "million",
    display: "281.6",
    label: "people",
    change: "+0.8% a year",
    source: "BPS, mid-year estimate 2024",
    note: "Fourth largest population in the world, after India, China and the United States.",
  },
  {
    id: "gdp",
    question: "How big is the economy?",
    value: 22139,
    unit: "Rp trillion",
    display: "Rp 22,139tn",
    label: "GDP, current prices",
    change: "+5.03% real growth",
    source: "BPS, 2024",
    note: "About US$1.40 trillion at 2024 average exchange rates — the largest economy in Southeast Asia.",
  },
  {
    id: "gdp-per-capita",
    question: "How much is that per person?",
    value: 4960,
    unit: "US$",
    display: "US$ 4,960",
    label: "GDP per person",
    change: "+4.2% on 2023",
    source: "World Bank / BPS, 2024",
    note: "Indonesia passed the World Bank's upper-middle-income line in 2023.",
  },
  {
    id: "life-expectancy",
    question: "How long do people live?",
    value: 73.9,
    unit: "years",
    display: "73.9",
    label: "years · life expectancy at birth",
    change: "women 76.0 · men 71.9",
    source: "BPS, 2023",
    note: "The 2023 figure uses BPS's updated method; earlier years are not directly comparable.",
  },
  {
    id: "poverty",
    question: "How many people live in poverty?",
    value: 8.57,
    unit: "%",
    display: "8.57",
    label: "% of people below the poverty line",
    change: "down from 9.03% a year earlier",
    source: "BPS, September 2024",
    note: "About 24.1 million people — the lowest poverty rate Indonesia has recorded.",
  },
  {
    id: "unemployment",
    question: "How many people are out of work?",
    value: 4.76,
    unit: "%",
    display: "4.76",
    label: "% open unemployment rate",
    change: "down from 4.82% in Feb 2024",
    source: "BPS, February 2025",
    note: "About 7.3 million people unemployed; informal work still covers roughly 59% of jobs.",
  },
];

// GDP, nominal, Rp trillion (BPS) with real growth.
export const GDP_SERIES = [
  { year: 2019, nominal: 15834, growth: 5.02 },
  { year: 2020, nominal: 15443, growth: -2.07 },
  { year: 2021, nominal: 16977, growth: 3.7 },
  { year: 2022, nominal: 19588, growth: 5.31 },
  { year: 2023, nominal: 20892, growth: 5.05 },
  { year: 2024, nominal: 22139, growth: 5.03 },
];

// Shares of GDP by sector, 2024 (BPS), rounded.
export const SECTORS = [
  { name: "Manufacturing", share: 18.7 },
  { name: "Wholesale & retail trade", share: 13.0 },
  { name: "Agriculture, forestry & fishing", share: 12.5 },
  { name: "Construction", share: 9.8 },
  { name: "Mining & quarrying", share: 8.6 },
  { name: "Transport & storage", share: 6.5 },
  { name: "Information & communication", share: 4.5 },
  { name: "Finance & insurance", share: 4.2 },
  { name: "Other services", share: 22.2 },
];

// Population by age group, 2024, millions (BPS mid-year estimates, rounded).
export const AGE_PYRAMID = [
  { group: "0–4", male: 11.1, female: 10.6 },
  { group: "5–9", male: 12.1, female: 11.6 },
  { group: "10–14", male: 12.4, female: 11.9 },
  { group: "15–19", male: 11.9, female: 11.4 },
  { group: "20–24", male: 12.4, female: 11.9 },
  { group: "25–29", male: 12.1, female: 11.6 },
  { group: "30–34", male: 11.6, female: 11.2 },
  { group: "35–39", male: 11.1, female: 10.8 },
  { group: "40–44", male: 10.4, female: 10.2 },
  { group: "45–49", male: 9.4, female: 9.3 },
  { group: "50–54", male: 8.1, female: 8.1 },
  { group: "55–59", male: 6.5, female: 6.5 },
  { group: "60–64", male: 5.2, female: 5.3 },
  { group: "65+", male: 7.9, female: 9.3 },
];

// Life expectancy trend (BPS). 2023 uses the updated method.
export const LIFE_EXPECTANCY = [
  { year: 2019, value: 71.3 },
  { year: 2020, value: 71.5 },
  { year: 2021, value: 71.6 },
  { year: 2022, value: 71.9 },
  { year: 2023, value: 73.9 },
];

// Provinces, 2024: population in millions (BPS mid-year estimates, rounded
// to one decimal), area in thousand km2, and capital. 38 provinces.
export const PROVINCES = [
  { name: "West Java", pop: 50.4, area: 37.0, capital: "Bandung" },
  { name: "East Java", pop: 41.8, area: 47.8, capital: "Surabaya" },
  { name: "Central Java", pop: 37.9, area: 32.8, capital: "Semarang" },
  { name: "Yogyakarta", pop: 3.8, area: 3.1, capital: "Yogyakarta" },
  { name: "North Sumatra", pop: 15.6, area: 72.9, capital: "Medan" },
  { name: "Banten", pop: 12.4, area: 9.7, capital: "Serang" },
  { name: "Jakarta", pop: 10.6, area: 0.7, capital: "Jakarta" },
  { name: "South Sulawesi", pop: 9.4, area: 46.7, capital: "Makassar" },
  { name: "Lampung", pop: 9.3, area: 34.6, capital: "Bandar Lampung" },
  { name: "South Sumatra", pop: 8.9, area: 91.6, capital: "Palembang" },
  { name: "Riau", pop: 6.9, area: 87.0, capital: "Pekanbaru" },
  { name: "West Kalimantan", pop: 5.8, area: 147.3, capital: "Pontianak" },
  { name: "West Sumatra", pop: 5.8, area: 42.0, capital: "Padang" },
  { name: "West Nusa Tenggara", pop: 5.7, area: 18.6, capital: "Mataram" },
  { name: "East Nusa Tenggara", pop: 5.7, area: 47.2, capital: "Kupang" },
  { name: "Aceh", pop: 5.5, area: 57.9, capital: "Banda Aceh" },
  { name: "Bali", pop: 4.4, area: 5.8, capital: "Denpasar" },
  { name: "South Kalimantan", pop: 4.3, area: 38.7, capital: "Banjarmasin" },
  { name: "East Kalimantan", pop: 4.0, area: 127.3, capital: "Samarinda" },
  { name: "Jambi", pop: 3.7, area: 50.0, capital: "Jambi" },
  { name: "Central Sulawesi", pop: 3.1, area: 61.8, capital: "Palu" },
  { name: "Southeast Sulawesi", pop: 2.8, area: 38.1, capital: "Kendari" },
  { name: "Central Kalimantan", pop: 2.8, area: 153.6, capital: "Palangka Raya" },
  { name: "North Sulawesi", pop: 2.7, area: 13.9, capital: "Manado" },
  { name: "Riau Islands", pop: 2.2, area: 8.2, capital: "Tanjung Pinang" },
  { name: "Bengkulu", pop: 2.1, area: 20.0, capital: "Bengkulu" },
  { name: "Maluku", pop: 2.0, area: 46.9, capital: "Ambon" },
  { name: "West Sulawesi", pop: 1.6, area: 16.8, capital: "Mamuju" },
  { name: "Bangka Belitung", pop: 1.5, area: 16.4, capital: "Pangkal Pinang" },
  { name: "Highland Papua", pop: 1.5, area: 51.2, capital: "Wamena" },
  { name: "North Maluku", pop: 1.4, area: 32.0, capital: "Sofifi" },
  { name: "Central Papua", pop: 1.4, area: 61.1, capital: "Nabire" },
  { name: "West Papua", pop: 1.2, area: 60.3, capital: "Manokwari" },
  { name: "Gorontalo", pop: 1.2, area: 11.3, capital: "Gorontalo" },
  { name: "Papua", pop: 1.1, area: 82.7, capital: "Jayapura" },
  { name: "North Kalimantan", pop: 0.7, area: 72.3, capital: "Tanjung Selor" },
  { name: "Southwest Papua", pop: 0.6, area: 39.2, capital: "Sorong" },
  { name: "South Papua", pop: 0.6, area: 117.8, capital: "Merauke" },
];

// Daily-life indicators.
export const DAILY_LIFE = [
  {
    topic: "School",
    question: "How long do children stay in school?",
    value: "9.13 yrs",
    label: "mean years of schooling, age 25+",
    source: "BPS, 2023",
    note: "Children starting school today can expect about 13 years of schooling. The literacy rate for ages 15+ is about 96%.",
  },
  {
    topic: "Health",
    question: "How healthy are newborns?",
    value: "17",
    label: "infant deaths per 1,000 live births",
    source: "UN IGME, 2023",
    note: "Down from about 41 in 2000. Maternal deaths are about 124 per 100,000 live births (UN, 2020).",
  },
  {
    topic: "Connected",
    question: "How many people are online?",
    value: "221.6m",
    label: "internet users — 79.5% of the population",
    source: "APJII, 2024",
    note: "Smartphone ownership is near-universal in cities; the gap is now between Java and the outer islands.",
  },
  {
    topic: "Power",
    question: "Does everyone have electricity?",
    value: "99.7%",
    label: "of households with electricity access",
    source: "Ministry of Energy, 2024",
    note: "The last fraction is the hardest: remote villages in Papua and the outer islands.",
  },
  {
    topic: "Cities",
    question: "How urban is Indonesia?",
    value: "58.6%",
    label: "of people live in urban areas",
    source: "World Bank, 2023",
    note: "Jakarta's metro area holds over 30 million people — one of the world's largest urban agglomerations.",
  },
  {
    topic: "Prices",
    question: "How fast do prices rise?",
    value: "1.57%",
    label: "consumer price inflation",
    source: "BPS, 2024",
    note: "Inside Bank Indonesia's 1.5–3.5% target band, and the lowest annual rate in years.",
  },
];

// The full source list for the Methods & Sources page.
export const SOURCES = [
  { publisher: "BPS — Statistics Indonesia", what: "Population, GDP, poverty, unemployment, life expectancy, schooling", url: "bps.go.id", year: "2023–2025" },
  { publisher: "World Bank", what: "GDP per capita, urban population share, income classification", url: "worldbank.org", year: "2023–2024" },
  { publisher: "United Nations (UN IGME / UN DESA)", what: "Infant mortality, maternal mortality, median age, fertility", url: "un.org", year: "2020–2024" },
  { publisher: "APJII — Indonesian Internet Service Providers Association", what: "Internet users and penetration", url: "apjii.or.id", year: "2024" },
  { publisher: "Ministry of Energy and Mineral Resources", what: "Household electrification ratio", url: "esdm.go.id", year: "2024" },
  { publisher: "Bank Indonesia", what: "Inflation target band", url: "bi.go.id", year: "2024" },
];

export const METHODS = [
  "Figures are shown as published, rounded for display. Where a source revised a series (life expectancy in 2023), the note says so.",
  "Provincial populations are BPS mid-year estimates for 2024, rounded to one decimal place; small provinces are shown to the nearest 100,000 people.",
  "Money is shown in rupiah at current prices unless a figure says US$. The 2024 rupiah-to-dollar rate used for context is about Rp 15,800 per US$1.",
  "Nothing on this site is fetched from the internet: every figure is stored in this site's own files, so the pages work offline.",
];
