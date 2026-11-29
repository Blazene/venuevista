import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { venues } from "./schema";

const db = drizzle(neon(process.env.DATABASE_URL!));

async function main() {
  await db
    .insert(venues)
    .values([
      {
        id: "test-garden-estate",
        name: "Test Garden Estate",
        city: "Pune",
        description: "Temporary test venue.",
        eventTypes: ["wedding", "private-party"],
        capacityMin: 50,
        capacityMax: 500,
        pricePerDay: 250000,
        amenities: ["Parking", "Catering"],
        images: [],
        featured: true,
      },
    ])
    .onConflictDoNothing();
  console.log("Seeded.");
}

main();
