#!/usr/bin/env npx tsx
/**
 * Script de explorare a structurii API-ului Eventival
 *
 * Rulare:
 *   cp .env.local.example .env.local
 *   # adaugă token-ul în .env.local
 *   npx tsx scripts/explore-eventival.ts
 *
 * Afișează structura reală a datelor returnate de Eventival
 * ca să poți verifica/actualiza tipurile din src/lib/eventival/types.ts
 */

import "dotenv/config";

const BASE_URL = process.env.EVENTIVAL_BASE_URL ?? "https://bo.eventival.com";
const FESTIVAL = process.env.EVENTIVAL_FESTIVAL ?? "astrafilmfestival";
const EDITION = process.env.EVENTIVAL_EDITION ?? "2025";
const TOKEN = process.env.EVENTIVAL_API_TOKEN;

if (!TOKEN) {
  console.error("❌  EVENTIVAL_API_TOKEN lipsește din .env.local");
  process.exit(1);
}

function url(endpoint: string, params = ""): string {
  return `${BASE_URL}/${FESTIVAL}/${EDITION}/api/${endpoint}?lang=ro${params ? "&" + params : ""}`;
}

async function fetchJson(endpoint: string, params = ""): Promise<unknown> {
  const res = await fetch(url(endpoint, params), {
    headers: { "x-api-key": TOKEN!, Accept: "application/json" },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`${res.status} ${res.statusText} — ${endpoint}\n${body.slice(0, 200)}`);
  }
  return res.json();
}

/** Extrage cheile + tipurile primului obiect dintr-un array */
function analyzeObject(obj: unknown, depth = 0): void {
  if (depth > 3) return;
  const indent = "  ".repeat(depth);

  if (Array.isArray(obj)) {
    console.log(`${indent}[ array cu ${obj.length} elemente ]`);
    if (obj.length > 0) analyzeObject(obj[0], depth);
    return;
  }

  if (obj && typeof obj === "object") {
    for (const [key, val] of Object.entries(obj as Record<string, unknown>)) {
      const type =
        val === null ? "null" :
        Array.isArray(val) ? `array[${(val as unknown[]).length}]` :
        typeof val;
      console.log(`${indent}${key}: ${type}${type === "string" ? ` = "${String(val).slice(0, 60)}"` : ""}`);
      if (type === "object" && depth < 2) analyzeObject(val, depth + 1);
    }
  }
}

async function explore(
  label: string,
  endpoint: string,
  params = "",
  limit = 1
): Promise<void> {
  console.log(`\n${"═".repeat(60)}`);
  console.log(`  ${label}`);
  console.log(`  URL: ${url(endpoint, params)}`);
  console.log("═".repeat(60));

  try {
    const data = await fetchJson(endpoint, `limit=${limit}&${params}`);

    // Top-level keys
    if (data && typeof data === "object" && !Array.isArray(data)) {
      const root = data as Record<string, unknown>;
      console.log("\n📦 Root keys:");
      for (const [k, v] of Object.entries(root)) {
        const t = Array.isArray(v) ? `array[${(v as unknown[]).length}]` : typeof v;
        console.log(`  ${k}: ${t}`);
      }

      // Primul element del array principal
      const arrayKey = Object.keys(root).find((k) => Array.isArray(root[k]));
      if (arrayKey) {
        const arr = root[arrayKey] as unknown[];
        if (arr.length > 0) {
          console.log(`\n📋 Structura primului ${arrayKey.slice(0, -1)}:`);
          analyzeObject(arr[0], 1);
        }
      }
    }
  } catch (err) {
    console.log(`  ⚠️  Eroare: ${(err as Error).message}`);
  }
}

async function main(): Promise<void> {
  console.log(`\n🎬 Explorare Eventival API`);
  console.log(`   Festival: ${FESTIVAL}  |  Ediție: ${EDITION}`);

  await explore("FILMS — primul film (max-result=1)", "films", "max-result=1&skip_relations=false");
  await explore("SCREENINGS — primele 2", "screenings", "max-result=2");
  await explore("EVENTS — primele 2", "events", "max-result=2");
  await explore("VENUES", "venues");
  await explore("FILMS CATEGORIZATION (secțiuni)", "films/categorization");
  await explore("EVENTS CATEGORIZATION (tipuri)", "events/categorization");

  console.log("\n\n✅  Explorare completă. Actualizează types.ts dacă e nevoie.\n");
}

main().catch(console.error);
