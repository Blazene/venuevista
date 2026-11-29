import { asc, desc } from "drizzle-orm";
import { db } from "@/db";
import { venues } from "@/db/schema";
import type { Venue } from "@/db/schema";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import Featured from "@/components/Featured";
import Explore from "@/components/Explore";
import VenueDrawer from "@/components/VenueDrawer";
import { CompareProvider } from "@/components/CompareProvider";
import CompareBar from "@/components/CompareBar";
import CompareSheet from "@/components/CompareSheet";

export const dynamic = "force-dynamic";

function Soon({ id, title }: { id: string; title: string }) {
  return (
    <section id={id} className="bg-paper py-36 text-center">
      <p className="eyebrow">Coming next</p>
      <h2 className="mt-4 font-display text-4xl font-light">{title}</h2>
    </section>
  );
}

async function getVenues(): Promise<Venue[]> {
  try {
    return await db
      .select()
      .from(venues)
      .orderBy(desc(venues.featured), asc(venues.pricePerDay));
  } catch (err) {
    console.error("[home] could not load venues", err);
    return [];
  }
}

export default async function Home() {
  const all = await getVenues();

  return (
    <CompareProvider>
      <SmoothScroll />
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <Featured venues={all} />
        <Explore venues={all} />
        <Soon id="pricing" title="Pricing" />
        <Soon id="how" title="How it works" />
        <Soon id="enquire" title="Enquire" />
      </main>
      <VenueDrawer venues={all} />
      <CompareBar venues={all} />
      <CompareSheet venues={all} />
    </CompareProvider>
  );
}
