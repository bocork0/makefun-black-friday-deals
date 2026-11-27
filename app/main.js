// DealRadar bootstrap: wires the controls, renders the stats bar and the
// deal grid, and handles the hash routes (#/ for the list, #/deal/<id> for
// one deal). Runs entirely from the static files under app/.

import { DEALS, CATEGORIES, STORES, CHECKED_DATE, SALE_ENDS } from "./data.js";
import { filterDeals, sortDeals, dealStats } from "./filters.js";
import { dealCard, dealDetail, emptyState } from "./render.js";

const state = {
  query: "",
  category: "All",
  store: "All",
  minDiscount: "",
  sort: "verdict",
};

// A filtered view can be shared as a link: ?q=airpods&category=Audio&
// store=Amazon&min=40&sort=discount. The controls show the shared state.
function stateFromQuery() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("q");
  const category = params.get("category");
  const store = params.get("store");
  const min = params.get("min");
  const sort = params.get("sort");
  if (q) state.query = q;
  if (category && (category === "All" || CATEGORIES.includes(category))) {
    state.category = category;
  }
  if (store && (store === "All" || STORES.includes(store))) state.store = store;
  if (min && ["20", "30", "40", "50"].includes(min)) state.minDiscount = min;
  if (sort && ["verdict", "discount", "saved", "price-low", "price-high"].includes(sort)) {
    state.sort = sort;
  }
}

function syncControlsToState() {
  document.getElementById("search").value = state.query;
  document.getElementById("category").value = state.category;
  document.getElementById("store").value = state.store;
  document.getElementById("min-discount").value = state.minDiscount;
  document.getElementById("sort").value = state.sort;
}

const grid = document.getElementById("grid");
const resultCount = document.getElementById("result-count");
const statsBar = document.getElementById("stats");
const detailView = document.getElementById("detail");
const listView = document.getElementById("list");

function option(value, label) {
  return `<option value="${value}">${label}</option>`;
}

function buildControls() {
  const categorySelect = document.getElementById("category");
  const storeSelect = document.getElementById("store");
  categorySelect.innerHTML =
    option("All", "All categories") +
    CATEGORIES.map((c) => option(c, c)).join("");
  storeSelect.innerHTML =
    option("All", "All stores") +
    STORES.map((s) => option(s, s)).join("");

  document.getElementById("search").addEventListener("input", (e) => {
    state.query = e.target.value;
    renderList();
  });
  categorySelect.addEventListener("change", (e) => {
    state.category = e.target.value;
    renderList();
  });
  storeSelect.addEventListener("change", (e) => {
    state.store = e.target.value;
    renderList();
  });
  document.getElementById("min-discount").addEventListener("change", (e) => {
    state.minDiscount = e.target.value;
    renderList();
  });
  document.getElementById("sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderList();
  });
}

function renderStats() {
  const stats = dealStats(DEALS);
  document.getElementById("checked-date").textContent = CHECKED_DATE;
  document.getElementById("sale-ends").textContent = SALE_ENDS;
  statsBar.innerHTML = [
    `<span><strong>${stats.count}</strong> deals checked</span>`,
    `<span><strong>${stats.avgDiscount}%</strong> average discount</span>`,
    `<span><strong>$${stats.totalSaved.toLocaleString("en-US")}</strong> total savings</span>`,
    `<span><strong>${stats.lowCount}</strong> all-time lows</span>`,
    `<span>Biggest saving: <strong>${stats.best.name}</strong> ($${Math.round(stats.best.was - stats.best.sale)})</span>`,
  ].join("");
}

function renderList() {
  const filtered = filterDeals(DEALS, state);
  const sorted = sortDeals(filtered, state.sort);
  resultCount.textContent =
    sorted.length === DEALS.length
      ? `Showing all ${sorted.length} deals`
      : `Showing ${sorted.length} of ${DEALS.length} deals`;
  grid.innerHTML =
    sorted.length > 0 ? sorted.map(dealCard).join("") : emptyState();
}

function showList() {
  listView.hidden = false;
  detailView.hidden = true;
  detailView.innerHTML = "";
  renderList();
}

function showDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) {
    showList();
    return;
  }
  listView.hidden = true;
  detailView.hidden = false;
  detailView.innerHTML = dealDetail(deal);
  window.scrollTo(0, 0);
}

function route() {
  const hash = window.location.hash || "#/";
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) showDetail(match[1]);
  else showList();
}

window.addEventListener("hashchange", route);
stateFromQuery();
buildControls();
syncControlsToState();
renderStats();
route();
