import { eq } from "drizzle-orm";
import { db } from "./index";
import { venues, enquiries } from "./schema";
import { venueSeed } from "./venues-data";

async function main() {
  await db.delete(enquiries).where(eq(enquiries.venueId, "test-garden-estate"));
  await db.delete(venues).where(eq(venues.id, "test-garden-estate"));

  for (const v of venueSeed) {
    await db
      .insert(venues)
      .values(v)
      .onConflictDoUpdate({ target: venues.id, set: v });
  }
  console.log("Seeded " + venueSeed.length + " venues.");
  process.exit(0);
}

main();
