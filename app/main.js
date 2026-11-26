// main.js — boots the site: hash routing plus one delegated listener that
// makes every control on every page do what it says.

import { render } from "./views.js";

// Page state that survives re-renders (a re-render replaces #page's HTML).
const state = {
  pyramidPercent: false,
  gdpFrom: 2019,
  econTab: "gdp",
  regionQuery: "",
  regionSort: "pop",
  regionDir: "desc",
  selectedProvince: null,
};

function route() {
  const hash = window.location.hash || "#/";
  render(hash, state);
}

function sortBy(key) {
  if (state.regionSort === key) {
    state.regionDir = state.regionDir === "desc" ? "asc" : "desc";
  } else {
    state.regionSort = key;
    state.regionDir = key === "name" ? "asc" : "desc";
  }
  route();
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;
  if (action === "pyramid-millions") { state.pyramidPercent = false; route(); }
  if (action === "pyramid-percent") { state.pyramidPercent = true; route(); }
  if (action === "econ-gdp") { state.econTab = "gdp"; route(); }
  if (action === "econ-sectors") { state.econTab = "sectors"; route(); }
  if (action === "econ-growth") { state.econTab = "growth"; route(); }
  if (action === "sort-name") sortBy("name");
  if (action === "sort-pop") sortBy("pop");
  if (action === "sort-density") sortBy("density");
  if (action === "sort-area") sortBy("area");
  if (action === "select-province") { state.selectedProvince = target.dataset.name; route(); }
  if (action === "region-clear") { state.selectedProvince = null; route(); }
});

document.addEventListener("input", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  if (target.dataset.action === "region-search") {
    state.regionQuery = target.value;
    state.selectedProvince = null;
    // Re-render, then put the caret back in the search box.
    const caret = target.selectionStart;
    route();
    const box = document.getElementById("region-search");
    if (box) { box.focus(); box.setSelectionRange(caret, caret); }
  }
  if (target.dataset.action === "gdp-from") {
    state.gdpFrom = Number(target.value);
    const out = document.getElementById("gdp-from-out");
    if (out) out.textContent = String(state.gdpFrom);
    route();
    const slider = document.getElementById("gdp-from");
    if (slider) slider.focus();
  }
});

// Keyboard: Enter or Space on a province row selects it.
document.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("tr[data-action='select-province']")) {
    event.preventDefault();
    state.selectedProvince = event.target.dataset.name;
    route();
  }
});

window.addEventListener("hashchange", route);
route();
