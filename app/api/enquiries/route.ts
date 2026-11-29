import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { enquiries, venues } from "@/db/schema";
import { enquirySchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  // 1. Rate limit by IP
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const rl = rateLimit(ip);
  if (!rl.ok) {
    return NextResponse.json(
      { success: false, message: "Too many requests. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfter) } }
    );
  }

  // 2. Parse JSON safely
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 }
    );
  }

  // 3. Validate
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      if (!errors[field]) errors[field] = issue.message;
    }
    return NextResponse.json(
      { success: false, message: "Please fix the highlighted fields.", errors },
      { status: 400 }
    );
  }

  const { website, ...data } = parsed.data;

  // 4. Honeypot: pretend success so bots learn nothing
  if (website) {
    return NextResponse.json({ success: true, id: "ok" }, { status: 201 });
  }

  try {
    // 5. Make sure the venue exists
    const venue = await db
      .select({ id: venues.id, name: venues.name })
      .from(venues)
      .where(eq(venues.id, data.venueId))
      .limit(1);

    if (venue.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Selected venue was not found.",
          errors: { venueId: "Selected venue was not found" },
        },
        { status: 400 }
      );
    }

    // 6. Insert
    const [row] = await db
      .insert(enquiries)
      .values({
        name: data.name,
        email: data.email,
        phone: data.phone,
        venueId: data.venueId,
        eventType: data.eventType,
        eventDate: data.eventDate,
        guestCount: data.guestCount,
        message: data.message || null,
      })
      .returning({ id: enquiries.id });

    return NextResponse.json(
      { success: true, id: row.id, venueName: venue[0].name },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/enquiries]", err);
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
