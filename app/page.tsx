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
import Pricing from "@/components/Pricing";
import HowItWorks from "@/components/HowItWorks";
import Enquire from "@/components/Enquire";
import Footer from "@/components/Footer";
import VenueDrawer from "@/components/VenueDrawer";
import { CompareProvider } from "@/components/CompareProvider";
import CompareBar from "@/components/CompareBar";
import CompareSheet from "@/components/CompareSheet";

export const dynamic = "force-dynamic";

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
  const cities = Array.from(new Set(all.map((v) => v.city))).sort();

  return (
    <CompareProvider>
      <SmoothScroll />
      <Navbar />
      <main id="main">
        <Hero />
        <Categories />
        <Featured venues={all} />
        <Explore venues={all} />
        <Pricing venues={all} />
        <HowItWorks venues={all} />
        <Enquire venues={all.map((v) => ({ id: v.id, name: v.name }))} />
      </main>
      <Footer cities={cities} />
      <VenueDrawer venues={all} />
      <CompareBar venues={all} />
      <CompareSheet venues={all} />
    </CompareProvider>
  );
}
