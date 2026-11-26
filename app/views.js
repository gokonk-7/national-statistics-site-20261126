// views.js — the pages. A tiny hash router renders one page into #page;
// every link, sort, filter and slider on a page does what it says.

import { COUNTRY, HEADLINES, GDP_SERIES, SECTORS, AGE_PYRAMID, LIFE_EXPECTANCY, PROVINCES, DAILY_LIFE, SOURCES, METHODS } from "./data.js";
import { barChart, hbarChart, lineChart, pyramidChart } from "./charts.js";

const PAGES = [
  { hash: "#/", name: "Overview", title: "Overview" },
  { hash: "#/people", name: "People", title: "People" },
  { hash: "#/economy", name: "Economy", title: "Economy" },
  { hash: "#/regions", name: "Regions", title: "Regions" },
  { hash: "#/life", name: "Daily life", title: "Daily life" },
  { hash: "#/sources", name: "Methods & sources", title: "Methods & sources" },
];

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function sourceLine(source) {
  return `<p class="source">Source: ${esc(source)}</p>`;
}

function pageHead(kicker, title, intro) {
  return `<p class="kicker">${esc(kicker)}</p><h1>${esc(title)}</h1><p class="lede">${intro}</p>`;
}

function statCard(item) {
  return `<article class="card">
    <p class="card-q">${esc(item.question)}</p>
    <p class="big-number">${esc(item.display)} <span>${esc(item.unit === "million" ? "million people" : item.label)}</span></p>
    <p class="card-change">${esc(item.change)}</p>
    <p class="card-note">${esc(item.note)}</p>
    ${sourceLine(item.source)}
  </article>`;
}

// ---- Overview -------------------------------------------------------------
function viewOverview() {
  const gdp = GDP_SERIES;
  return `${pageHead("Indonesia · in numbers", "How is Indonesia doing?", "Six numbers that answer the questions people ask first — then the detail, one page at a time. Every figure carries its source and year.")}
  <section class="grid">${HEADLINES.map(statCard).join("")}</section>
  <section class="panel">
    <h2>How fast did the economy grow?</h2>
    <p>Nominal GDP, Rp trillion, 2019–2024. The 2020 dip is the pandemic recession; growth has run at about 5% a year since.</p>
    ${barChart(gdp, { getValue: (d) => d.nominal, getLabel: (d) => d.year, getNote: (d) => d.nominal.toLocaleString("en-US"), label: "Nominal GDP 2019 to 2024" })}
    ${sourceLine("BPS, 2024")}
    <p><a class="button" href="#/economy">See the full economy page →</a></p>
  </section>
  <section class="panel">
    <h2>Ask a question</h2>
    <ul class="ask-list">
      <li><a href="#/people">How old is the population?</a> — median age about 30, and the pyramid is still wide at the bottom.</li>
      <li><a href="#/regions">Where do people live?</a> — 38 provinces, from West Java's 50.4 million to South Papua's 0.6 million.</li>
      <li><a href="#/life">How long do children stay in school?</a> — 9.13 years on average, and rising every year.</li>
      <li><a href="#/sources">Where do these numbers come from?</a> — the methods and sources behind every figure.</li>
    </ul>
  </section>`;
}

// ---- People ---------------------------------------------------------------
function viewPeople(state) {
  const showPercent = state.pyramidPercent === true;
  const total = AGE_PYRAMID.reduce((a, g) => a + g.male + g.female, 0);
  const under15 = AGE_PYRAMID.slice(0, 3).reduce((a, g) => a + g.male + g.female, 0);
  const over65 = AGE_PYRAMID[AGE_PYRAMID.length - 1].male + AGE_PYRAMID[AGE_PYRAMID.length - 1].female;
  const working = total - under15 - over65;
  return `${pageHead("People", "Who lives here?", "Indonesia's population is young and still growing — but the pyramid is narrowing at the bottom as families have fewer children.")}
  <section class="stat-row">
    <div class="stat"><p class="big-number">281.6m</p><p>people, 2024 · BPS</p></div>
    <div class="stat"><p class="big-number">30.3</p><p>median age, years · UN 2024</p></div>
    <div class="stat"><p class="big-number">2.1</p><p>children per woman · BPS 2023</p></div>
    <div class="stat"><p class="big-number">${((working / total) * 100).toFixed(0)}%</p><p>of people are of working age (15–64)</p></div>
  </section>
  <section class="panel">
    <h2>The population pyramid</h2>
    <p>Each bar is one five-year age group. Switch the view to see each group's share of the whole population instead of its size in millions.</p>
    <div class="controls">
      <button type="button" class="toggle ${showPercent ? "" : "active"}" data-action="pyramid-millions" aria-pressed="${!showPercent}">Millions of people</button>
      <button type="button" class="toggle ${showPercent ? "active" : ""}" data-action="pyramid-percent" aria-pressed="${showPercent}">Share of population</button>
    </div>
    ${pyramidChart(AGE_PYRAMID, { showPercent, label: "Population pyramid of Indonesia, 2024" })}
    ${sourceLine("BPS mid-year estimates, 2024; groups rounded to 0.1 million")}
    <p>Under-15s are ${under15.toFixed(1)} million people (${((under15 / total) * 100).toFixed(1)}%); over-65s are ${over65.toFixed(1)} million (${((over65 / total) * 100).toFixed(1)}%). The working-age bulge — the demographic dividend — peaks around now and slowly closes over the next two decades.</p>
  </section>
  <section class="panel">
    <h2>How long do people live?</h2>
    <p>Life expectancy at birth, in years. The jump in 2023 comes from BPS's updated method, not from a sudden change in health.</p>
    ${lineChart(LIFE_EXPECTANCY, { getValue: (d) => d.value, getLabel: (d) => d.year, getNote: (d) => d.value.toFixed(1), label: "Life expectancy 2019 to 2023" })}
    ${sourceLine("BPS, 2019–2023")}
  </section>`;
}

// ---- Economy --------------------------------------------------------------
function viewEconomy(state) {
  const fromYear = state.gdpFrom ?? 2019;
  const tab = state.econTab ?? "gdp";
  const filtered = GDP_SERIES.filter((d) => d.year >= fromYear);
  const years = GDP_SERIES.map((d) => d.year);
  const tabs = `<div class="controls" role="tablist" aria-label="Economy charts">
    <button type="button" role="tab" aria-selected="${tab === "gdp"}" class="toggle ${tab === "gdp" ? "active" : ""}" data-action="econ-gdp">GDP over time</button>
    <button type="button" role="tab" aria-selected="${tab === "sectors"}" class="toggle ${tab === "sectors" ? "active" : ""}" data-action="econ-sectors">What the economy makes</button>
    <button type="button" role="tab" aria-selected="${tab === "growth"}" class="toggle ${tab === "growth" ? "active" : ""}" data-action="econ-growth">Growth rate</button>
  </div>`;
  let chart = "";
  if (tab === "gdp") {
    chart = `<label class="slider-label" for="gdp-from">Show from year <output id="gdp-from-out">${fromYear}</output></label>
    <input type="range" id="gdp-from" min="${Math.min(...years)}" max="${Math.max(...years)}" step="1" value="${fromYear}" data-action="gdp-from">
    ${barChart(filtered, { getValue: (d) => d.nominal, getLabel: (d) => d.year, getNote: (d) => d.nominal.toLocaleString("en-US"), label: "Nominal GDP" })}
    ${sourceLine("BPS, nominal GDP at current prices")}`;
  } else if (tab === "sectors") {
    chart = `${hbarChart(SECTORS, { getValue: (d) => d.share, getLabel: (d) => d.name, getNote: (d) => `${d.share.toFixed(1)}%`, label: "Share of GDP by sector, 2024" })}
    ${sourceLine("BPS, 2024; shares rounded, 'Other services' is the rest")}`;
  } else {
    chart = `${barChart(filtered, { getValue: (d) => d.growth, getLabel: (d) => d.year, getNote: (d) => `${d.growth > 0 ? "+" : ""}${d.growth.toFixed(2)}%`, barColor: "#b3541e", label: "Real GDP growth" })}
    ${sourceLine("BPS, real GDP growth; 2020 is the pandemic contraction")}`;
  }
  return `${pageHead("Economy", "How big is the economy?", "Southeast Asia's largest economy, growing at about 5% a year — driven by manufacturing, trade and farms, with services catching up.")}
  <section class="stat-row">
    <div class="stat"><p class="big-number">Rp 22,139tn</p><p>GDP, 2024 · BPS</p></div>
    <div class="stat"><p class="big-number">+5.03%</p><p>real growth, 2024 · BPS</p></div>
    <div class="stat"><p class="big-number">US$ 4,960</p><p>GDP per person, 2024 · World Bank</p></div>
    <div class="stat"><p class="big-number">1.57%</p><p>inflation, 2024 · BPS</p></div>
  </section>
  <section class="panel"><h2>Explore the economy</h2><p>Three views of the same economy. The year slider filters the time charts; the sector chart shows where the money comes from.</p>${tabs}${chart}</section>
  <section class="panel">
    <h2>What to take from this</h2>
    <ul class="takeaways">
      <li><strong>Manufacturing still leads</strong> at 18.7% of GDP — Indonesia makes things, it does not just dig them up.</li>
      <li><strong>Services are the growth story:</strong> information and communication is small (4.5%) but the fastest-growing sector.</li>
      <li><strong>Inflation is tame:</strong> 1.57% in 2024, inside Bank Indonesia's 1.5–3.5% band, which leaves room to cut rates.</li>
    </ul>
  </section>`;
}

// ---- Regions --------------------------------------------------------------
function viewRegions(state) {
  const query = (state.regionQuery ?? "").toLowerCase();
  const sortKey = state.regionSort ?? "pop";
  const sortDir = state.regionDir ?? "desc";
  let rows = PROVINCES.filter((p) => p.name.toLowerCase().includes(query));
  const keyFn = { pop: (p) => p.pop, name: (p) => p.name.toLowerCase(), density: (p) => p.pop / p.area, area: (p) => p.area }[sortKey];
  rows = rows.slice().sort((a, b) => {
    const va = keyFn(a), vb = keyFn(b);
    const cmp = typeof va === "string" ? va.localeCompare(vb) : va - vb;
    return sortDir === "desc" ? -cmp : cmp;
  });
  const selected = state.selectedProvince ? PROVINCES.find((p) => p.name === state.selectedProvince) : null;
  const top10 = PROVINCES.slice().sort((a, b) => b.pop - a.pop).slice(0, 10);
  const arrow = (key) => (sortKey === key ? (sortDir === "desc" ? " ▼" : " ▲") : "");
  return `${pageHead("Regions", "Where do people live?", "38 provinces across more than 17,000 islands. Java holds over half the population on less than 7% of the land — search, sort, or tap a province to see it.")}
  <section class="panel">
    <h2>The ten biggest provinces</h2>
    ${hbarChart(top10, { getValue: (d) => d.pop, getLabel: (d) => d.name, getNote: (d) => `${d.pop.toFixed(1)}m`, label: "Ten largest provinces by population" })}
    ${sourceLine("BPS mid-year estimates, 2024")}
  </section>
  <section class="panel">
    <h2>All 38 provinces</h2>
    <div class="controls">
      <label class="search-label" for="region-search">Search provinces</label>
      <input type="search" id="region-search" placeholder="Type a province name…" value="${esc(state.regionQuery ?? "")}" data-action="region-search">
      <span class="count" id="region-count">${rows.length} of 38 shown</span>
    </div>
    ${selected ? `<aside class="province-detail"><h3>${esc(selected.name)}</h3>
      <p><strong>${selected.pop.toFixed(1)} million people</strong> · ${selected.area.toLocaleString("en-US")} thousand km² · about ${Math.round((selected.pop / selected.area) * 1000).toLocaleString("en-US")} people per km²</p>
      <p>Capital: ${esc(selected.capital)} · Share of Indonesia: ${((selected.pop / 281.6) * 100).toFixed(1)}%</p>
      <button type="button" class="toggle" data-action="region-clear">Clear selection</button></aside>` : `<p class="hint">Tap a province row to see its detail.</p>`}
    <div class="table-wrap"><table>
      <thead><tr>
        <th><button type="button" class="sort" data-action="sort-name">Province${arrow("name")}</button></th>
        <th><button type="button" class="sort" data-action="sort-pop">Population (m)${arrow("pop")}</button></th>
        <th><button type="button" class="sort" data-action="sort-density">People / km²${arrow("density")}</button></th>
        <th><button type="button" class="sort" data-action="sort-area">Area (000 km²)${arrow("area")}</button></th>
        <th>Capital</th>
      </tr></thead>
      <tbody>
        ${rows.map((p) => `<tr data-action="select-province" data-name="${esc(p.name)}" tabindex="0" class="${selected && selected.name === p.name ? "selected" : ""}">
          <td>${esc(p.name)}</td><td>${p.pop.toFixed(1)}</td><td>${Math.round((p.pop / p.area) * 1000).toLocaleString("en-US")}</td><td>${p.area.toLocaleString("en-US")}</td><td>${esc(p.capital)}</td>
        </tr>`).join("") || `<tr><td colspan="5">No province matches “${esc(state.regionQuery ?? "")}”. Try clearing the search.</td></tr>`}
      </tbody>
    </table></div>
    ${sourceLine("BPS mid-year estimates, 2024; areas are land area, rounded")}
  </section>`;
}

// ---- Daily life -----------------------------------------------------------
function viewLife() {
  return `${pageHead("Daily life", "What is life like?", "School, health, connection and prices — the statistics that describe an ordinary day.")}
  <section class="grid">${DAILY_LIFE.map((item) => `<article class="card">
    <p class="card-topic">${esc(item.topic)}</p>
    <p class="card-q">${esc(item.question)}</p>
    <p class="big-number">${esc(item.value)}</p>
    <p class="card-note">${esc(item.label)}</p>
    <p class="card-note">${esc(item.note)}</p>
    ${sourceLine(item.source)}
  </article>`).join("")}</section>
  <section class="panel">
    <h2>Reading these numbers together</h2>
    <ul class="takeaways">
      <li><strong>Schooling is the quiet success:</strong> mean years of schooling rose from about 7.8 in 2010 to 9.13 in 2023.</li>
      <li><strong>Health follows income:</strong> infant mortality fell by more than half since 2000 as incomes rose and clinics spread.</li>
      <li><strong>Connectivity is the new divide:</strong> the gap is no longer who is online, but how fast — Java's cities against the outer islands.</li>
    </ul>
  </section>`;
}

// ---- Methods & sources ----------------------------------------------------
function viewSources() {
  return `${pageHead("Methods & sources", "Where do these numbers come from?", "Every figure on this site is a published statistic. This page lists the sources, the years, and how the figures were handled.")}
  <section class="panel"><h2>Sources</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Publisher</th><th>What it supplied</th><th>Years</th></tr></thead>
      <tbody>${SOURCES.map((s) => `<tr><td>${esc(s.publisher)}</td><td>${esc(s.what)}</td><td>${esc(s.year)}</td></tr>`).join("")}</tbody>
    </table></div>
    <p>Publisher sites are named, not linked: this site loads nothing from the internet, so its pages work offline.</p>
  </section>
  <section class="panel"><h2>Methods</h2>
    <ul class="takeaways">${METHODS.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
  </section>
  <section class="panel"><h2>About this site</h2>
    <p>NusaStats is an original statistics site built for make.fun's “Make the best national statistics site” bounty. All figures are stored in the site's own files (<code>app/data.js</code>); charts are drawn by the site's own code (<code>app/charts.js</code>). No tracking, no cookies, no network requests.</p>
    <p>Figures change: BPS publishes new population estimates each year and new GDP figures each quarter. This edition was compiled on ${esc(COUNTRY.updated)}.</p>
  </section>`;
}

export function render(route, state) {
  const page = PAGES.find((p) => p.hash === route) ?? PAGES[0];
  const main = document.getElementById("page");
  const nav = document.getElementById("nav");
  nav.innerHTML = PAGES.map((p) => `<a href="${p.hash}" ${p.hash === page.hash ? 'aria-current="page"' : ""}>${p.name}</a>`).join("");
  let html = "";
  if (page.hash === "#/") html = viewOverview();
  else if (page.hash === "#/people") html = viewPeople(state);
  else if (page.hash === "#/economy") html = viewEconomy(state);
  else if (page.hash === "#/regions") html = viewRegions(state);
  else if (page.hash === "#/life") html = viewLife();
  else html = viewSources();
  main.innerHTML = html;
  document.title = `${page.title} — NusaStats · Indonesia in Numbers`;
  window.scrollTo(0, 0);
}
