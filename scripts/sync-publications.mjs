#!/usr/bin/env node
// Pulls publications from DBLP and ORCID (metadata via Crossref) and writes
// publications.generated.js. Entries already listed in data.js are skipped.
// Usage: node scripts/sync-publications.mjs [--dry]
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(readFileSync(join(root, "site.config.json"), "utf8"));
const UA = `academic-site-sync (mailto:${config.contactEmail})`;
const dry = process.argv.includes("--dry");

export const normTitle = (t) => t.toLowerCase().replace(/<[^>]*>/g, "").replace(/[^a-z0-9]/g, "");
export const normDoi = (d) => (d || "").toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//, "");
const keyOf = (p) => (p.doi ? normDoi(p.doi) : normTitle(p.title));

// DBLP appends a 4-digit disambiguator to homonyms, e.g. "Jane Doe 0001"
const cleanName = (n) => n.replace(/\s\d{4}$/, "");
const cleanTitle = (t) => t.replace(/\.$/, "").trim();

export function mapDblpType(t) {
  if (/Journal/i.test(t)) return "journal";
  if (/Conference|Workshop/i.test(t)) return "conference";
  return "preprint";
}

export function parseDblpHit(info) {
  let authors = info.authors?.author ?? [];
  if (!Array.isArray(authors)) authors = [authors];
  return {
    year: Number(info.year),
    type: mapDblpType(info.type || ""),
    venue: [info.venue, info.volume && `vol. ${info.volume}`, info.pages && `pp. ${info.pages}`]
      .filter(Boolean).map((v) => (Array.isArray(v) ? v.join(", ") : v)).join(", "),
    title: cleanTitle(info.title),
    authors: authors.map((a) => cleanName(a.text)),
    doi: info.doi ? `https://doi.org/${info.doi}` : undefined,
    _pids: authors.map((a) => a["@pid"]),
  };
}

async function getJson(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
  const text = await res.text();
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  if (text.trimStart().startsWith("<")) {
    throw new Error(`Got HTML instead of JSON from ${url} (bot challenge or block)`);
  }
  return JSON.parse(text);
}

async function fromDblp() {
  const out = [];
  for (const q of config.dblp.queries) {
    const url = `https://dblp.org/search/publ/api?q=${encodeURIComponent(q)}&format=json&h=500`;
    const data = await getJson(url);
    const hits = data?.result?.hits?.hit ?? [];
    for (const h of hits) {
      const p = parseDblpHit(h.info);
      const byPid = config.dblp.pid && p._pids.includes(config.dblp.pid);
      const byName = p.authors.some((a) => config.authorNames.some((n) => a.includes(n)));
      if (config.dblp.pid ? byPid : byName) out.push(p);
    }
  }
  return out.map(({ _pids, ...p }) => p);
}

function crossrefToPub(m, doi) {
  const date = m.issued?.["date-parts"]?.[0] ?? m.published?.["date-parts"]?.[0] ?? [];
  const initials = (g) => (g || "").split(/[\s-]+/).filter(Boolean).map((w) => w[0] + ".").join(" ");
  const type = m.type === "journal-article" ? "journal"
    : m.type === "proceedings-article" ? "conference" : "preprint";
  const venue = [(m["container-title"] || [])[0], m.volume && `vol. ${m.volume}`, m.page && `pp. ${m.page}`]
    .filter(Boolean).join(", ");
  return {
    year: date[0],
    type,
    venue,
    title: cleanTitle((m.title || [""])[0]),
    authors: (m.author || []).map((a) => [initials(a.given), a.family].filter(Boolean).join(" ")),
    doi: `https://doi.org/${doi}`,
  };
}

async function fromOrcid() {
  const data = await getJson(`https://pub.orcid.org/v3.0/${config.orcid}/works`);
  const out = [];
  for (const g of data.group ?? []) {
    const s = g["work-summary"][0];
    const ids = g["external-ids"]?.["external-id"] ?? [];
    const doi = ids.find((i) => i["external-id-type"] === "doi")?.["external-id-value"];
    if (doi) {
      try {
        const cr = await getJson(`https://api.crossref.org/works/${encodeURIComponent(doi)}`);
        out.push(crossrefToPub(cr.message, doi));
        continue;
      } catch (e) {
        console.warn(`  Crossref lookup failed for ${doi}: ${e.message}`);
      }
    }
    // No DOI or Crossref failed: fall back to the ORCID summary (authors unknown)
    out.push({
      year: Number(s["publication-date"]?.year?.value),
      type: /journal/i.test(s.type) ? "journal" : /conference/i.test(s.type) ? "conference" : "preprint",
      venue: s["journal-title"]?.value ?? "",
      title: cleanTitle(s.title.title.value),
      authors: [],
      doi: doi ? `https://doi.org/${doi}` : undefined,
    });
  }
  return out;
}

async function main() {
  // Read the manual list from data.js so we never duplicate it
  const ctx = { window: {} };
  vm.runInNewContext(readFileSync(join(root, "data.js"), "utf8"), ctx);
  const manual = ctx.window.SITE.publications;
  const seen = new Set(manual.map(keyOf));
  const manualTitles = new Set(manual.map((p) => normTitle(p.title)));

  const found = [];
  const sources = [];
  for (const [name, fn] of [["DBLP", fromDblp], ["ORCID", fromOrcid]]) {
    try {
      const pubs = await fn();
      console.log(`${name}: ${pubs.length} records`);
      if (pubs.length) sources.push(name);
      found.push(...pubs);
    } catch (e) {
      console.warn(`${name}: skipped (${e.message})`);
    }
  }

  const fresh = [];
  for (const p of found) {
    if (!p.title || !p.year) continue;
    if (seen.has(keyOf(p)) || manualTitles.has(normTitle(p.title))) continue;
    seen.add(keyOf(p));
    fresh.push(p);
  }
  fresh.sort((a, b) => b.year - a.year);
  console.log(`New publications not in data.js: ${fresh.length}`);
  fresh.forEach((p) => console.log(`  ${p.year}  ${p.title}`));
  if (dry) return;

  if (!sources.length) {
    console.warn("No source returned data; leaving publications.generated.js unchanged.");
    return;
  }
  const payload = { generatedAt: new Date().toISOString(), sources, publications: fresh };
  writeFileSync(join(root, "publications.generated.js"),
    `// Generated by scripts/sync-publications.mjs. Do not edit by hand.\nwindow.SITE_GENERATED = ${JSON.stringify(payload, null, 2)};\n`);
  console.log("Wrote publications.generated.js");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((e) => { console.error(e); process.exit(1); });
}
