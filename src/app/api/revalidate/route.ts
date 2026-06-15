import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

/**
 * On-demand revalidation endpoint.
 *
 * POST /api/revalidate
 * Header: Authorization: Bearer <REVALIDATE_SECRET>
 *   — sau —
 * Query:  ?secret=<REVALIDATE_SECRET>
 *
 * Body (opțional):
 *   { "paths": ["/festival", "/festival/program/calendar"] }
 *   Dacă lipsește, revalidează tot site-ul.
 *
 * Folosit:
 *   - manual din Postman / curl pentru demo
 *   - ca webhook din Eventival (dacă suportă outgoing webhooks)
 */
export async function POST(req: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "REVALIDATE_SECRET not configured" }, { status: 500 });
  }

  // Autentificare: Bearer header sau query param
  const authHeader = req.headers.get("authorization");
  const querySecret = req.nextUrl.searchParams.get("secret");
  const provided = authHeader?.replace("Bearer ", "") ?? querySecret;

  if (provided !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Paths de revalidat
  let paths: string[] = [];
  try {
    const body = await req.json().catch(() => ({}));
    if (Array.isArray(body.paths)) paths = body.paths;
  } catch {
    // body gol — OK
  }

  // Dacă nu s-au specificat paths, revalidăm toate rutele relevante
  if (paths.length === 0) {
    paths = [
      "/festival",
      "/festival/program",
      "/festival/program/calendar",
      "/festival/program/calendar/list",
      "/festival/program/competition",
      "/festival/program/doctalks",
      "/festival/program/docschool",
      "/festival/program/docshort",
      "/festival/program/concerts",
      "/festival/program/exhibitions",
      "/festival/program/thematic",
      "/festival/awards",
      "/junior",
    ];
  }

  for (const p of paths) {
    revalidatePath(p);
  }

  return NextResponse.json({
    revalidated: true,
    paths,
    timestamp: new Date().toISOString(),
  });
}

/** GET — health check simplu (útil pentru testare) */
export async function GET() {
  return NextResponse.json({ ok: true, endpoint: "/api/revalidate" });
}
