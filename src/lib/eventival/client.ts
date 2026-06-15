/**
 * Eventival API Client
 * Base: https://bo.eventival.com/astrafilmfestival/{edition}/api/
 *
 * Autentificare: Bearer token din Eventival Admin → Settings → API
 * Toate fetch-urile sunt server-side (Next.js Server Components / Route Handlers).
 */

const BASE_URL = process.env.EVENTIVAL_BASE_URL ?? "https://bo.eventival.com";
const FESTIVAL = process.env.EVENTIVAL_FESTIVAL ?? "astrafilmfestival";
const EDITION = process.env.EVENTIVAL_EDITION ?? "2025";
const TOKEN = process.env.EVENTIVAL_API_TOKEN;

if (!TOKEN && process.env.NODE_ENV === "production") {
  throw new Error("EVENTIVAL_API_TOKEN is not set. Add it to .env.local");
}

/** Construiește URL-ul unui endpoint Eventival */
export function eventivalUrl(
  path: string,
  params: Record<string, string> = {},
  edition = EDITION
): string {
  const base = `${BASE_URL}/${FESTIVAL}/${edition}/api/${path}`;
  const query = new URLSearchParams({ lang: "ro", ...params });
  return `${base}?${query.toString()}`;
}

/** Fetch tipizat cu autentificare și ISR revalidate */
export async function eventivalFetch<T>(
  path: string,
  params: Record<string, string> = {},
  options: { revalidate?: number; edition?: string } = {}
): Promise<T> {
  const { revalidate = 300, edition } = options; // default: revalidate la 5 min

  const url = eventivalUrl(path, params, edition);

  const res = await fetch(url, {
    headers: {
      "x-api-key": TOKEN!,
      Accept: "application/json",
    },
    next: { revalidate },
  });

  if (!res.ok) {
    throw new EventivalError(
      `Eventival fetch failed: ${res.status} ${res.statusText} — ${url}`,
      res.status,
      path
    );
  }

  return res.json() as Promise<T>;
}

export class EventivalError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly endpoint: string
  ) {
    super(message);
    this.name = "EventivalError";
  }
}
