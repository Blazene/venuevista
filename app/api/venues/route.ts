import { NextResponse } from "next/server";
import { and, arrayContains, asc, desc, eq, gte, lte } from "drizzle-orm";
import { db } from "@/db";
import { venues } from "@/db/schema";
import { EVENT_TYPES } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const conditions = [];

  const eventType = sp.get("eventType");
  if (eventType && (EVENT_TYPES as readonly string[]).includes(eventType)) {
    conditions.push(arrayContains(venues.eventTypes, [eventType]));
  }

  const city = sp.get("city");
  if (city) conditions.push(eq(venues.city, city));

  const guests = Number(sp.get("guests"));
  if (Number.isInteger(guests) && guests > 0) {
    conditions.push(lte(venues.capacityMin, guests), gte(venues.capacityMax, guests));
  }

  const maxPrice = Number(sp.get("maxPrice"));
  if (Number.isFinite(maxPrice) && maxPrice > 0) {
    conditions.push(lte(venues.pricePerDay, maxPrice));
  }

  try {
    const rows = await db
      .select()
      .from(venues)
      .where(conditions.length ? and(...conditions) : undefined)
      .orderBy(desc(venues.featured), asc(venues.pricePerDay));
    return NextResponse.json({ success: true, count: rows.length, venues: rows });
  } catch (err) {
    console.error("[GET /api/venues]", err);
    return NextResponse.json(
      { success: false, message: "Could not load venues." },
      { status: 500 }
    );
  }
}
