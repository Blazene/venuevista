import { scrollToId } from "./scroll";

export type ExploreFilter = {
  eventType?: string;
  guests?: number;
  city?: string;
  maxBudget?: number;
};

export function applyExploreFilter(filter: ExploreFilter) {
  window.dispatchEvent(new CustomEvent("vv:filter", { detail: filter }));
  scrollToId("explore");
}

export function openVenue(id: string) {
  window.dispatchEvent(new CustomEvent("vv:open", { detail: { id } }));
}
