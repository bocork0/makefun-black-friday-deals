// Renders deal cards and the deal detail view into the page.
// All money is formatted as USD; prices with cents keep two decimals.

import { discountPercent, dollarsSaved } from "./filters.js";
import { VERDICTS } from "./data.js";

export function money(amount, per) {
  const text =
    Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
  return per ? `${text}${per}` : text;
}

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function verdictBadge(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="verdict verdict-${deal.verdict}" title="${esc(v.note)}">${esc(v.label)}</span>`;
}

export function dealCard(deal) {
  const pct = discountPercent(deal);
  const saved = dollarsSaved(deal);
  return `<article class="card" data-id="${esc(deal.id)}">
    <div class="card-top">
      <span class="store">${esc(deal.store)}</span>
      <span class="category">${esc(deal.category)}</span>
    </div>
    <h3 class="card-name"><a href="#/deal/${esc(deal.id)}">${esc(deal.name)}</a></h3>
    <div class="card-prices">
      <span class="sale">${money(deal.sale, deal.per)}</span>
      <span class="was">${money(deal.was, deal.per)}</span>
      <span class="pct">-${pct}%</span>
    </div>
    <p class="saved">You save ${money(saved, deal.per)}</p>
    <p class="evidence">${esc(deal.evidence)}</p>
    <div class="card-foot">
      ${verdictBadge(deal)}
      <a class="store-link" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} &rarr;</a>
    </div>
    <p class="checked">Checked ${esc(deal.checkedAt)} &middot; ${esc(deal.source)}</p>
  </article>`;
}

export function dealDetail(deal) {
  const pct = discountPercent(deal);
  const saved = dollarsSaved(deal);
  const v = VERDICTS[deal.verdict];
  return `<section class="detail">
    <p class="back"><a href="#/">&larr; All deals</a></p>
    <div class="detail-top">
      <span class="store">${esc(deal.store)}</span>
      <span class="category">${esc(deal.category)}</span>
      ${verdictBadge(deal)}
    </div>
    <h2>${esc(deal.name)}</h2>
    <div class="detail-prices">
      <div><span class="label">Sale price</span><span class="sale big">${money(deal.sale, deal.per)}</span></div>
      <div><span class="label">Usual price</span><span class="was big">${money(deal.was, deal.per)}</span></div>
      <div><span class="label">Discount</span><span class="pct big">-${pct}%</span></div>
      <div><span class="label">You save</span><span class="saved big">${money(saved, deal.per)}</span></div>
    </div>
    <h3>Is it really a deal?</h3>
    <p><strong>${esc(v.label)}.</strong> ${esc(v.note)} ${esc(deal.evidence)}</p>
    <h3>Where the price was read</h3>
    <p>Price checked ${esc(deal.checkedAt)} in ${esc(deal.source)}, which names ${esc(deal.store)} as the store. Prices can change; the link below opens the product at ${esc(deal.store)}.</p>
    <p><a class="store-link big-link" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} &rarr;</a></p>
  </section>`;
}

export function emptyState() {
  return `<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>`;
}
