import {
  pgTable,
  text,
  integer,
  boolean,
  timestamp,
  date,
  uuid,
  index,
} from "drizzle-orm/pg-core";

export const venues = pgTable("venues", {
  id: text("id").primaryKey(), // slug, e.g. "udaipur-heritage-palace"
  name: text("name").notNull(),
  city: text("city").notNull(),
  area: text("area"),
  tagline: text("tagline"),
  description: text("description").notNull(),
  eventTypes: text("event_types").array().notNull(),
  capacityMin: integer("capacity_min").notNull(),
  capacityMax: integer("capacity_max").notNull(),
  pricePerDay: integer("price_per_day").notNull(), // INR
  amenities: text("amenities").array().notNull(),
  images: text("images").array().notNull(),
  featured: boolean("featured").notNull().default(false),
});

export const enquiries = pgTable(
  "enquiries",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone").notNull(),
    venueId: text("venue_id")
      .notNull()
      .references(() => venues.id),
    eventType: text("event_type").notNull(),
    eventDate: date("event_date", { mode: "string" }).notNull(),
    guestCount: integer("guest_count").notNull(),
    message: text("message"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [index("enquiries_venue_idx").on(t.venueId)]
);

export type Venue = typeof venues.$inferSelect;
export type Enquiry = typeof enquiries.$inferSelect;
