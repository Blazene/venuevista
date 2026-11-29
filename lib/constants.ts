export const EVENT_TYPES = [
  "wedding",
  "corporate",
  "private-party",
  "banquet",
  "outdoor",
] as const;

export type EventType = (typeof EVENT_TYPES)[number];

export const EVENT_TYPE_LABELS: Record<EventType, string> = {
  wedding: "Wedding",
  corporate: "Corporate event",
  "private-party": "Private party",
  banquet: "Banquet",
  outdoor: "Outdoor / lawn",
};

export const CITIES = [
  "Bengaluru",
  "Goa",
  "Lonavala",
  "Mumbai",
  "Pune",
  "Udaipur",
] as const;
