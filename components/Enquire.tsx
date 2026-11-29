import Image from "next/image";
import { Check } from "lucide-react";
import { CTA_IMAGE, unsplash } from "@/lib/images";
import EnquiryForm from "./EnquiryForm";
import { Reveal } from "./Reveal";

export default function Enquire({
  venues,
}: {
  venues: { id: string; name: string }[];
}) {
  return (
    <section
      id="enquire"
      className="relative overflow-hidden bg-ink py-24 text-paper md:py-36"
    >
      <Image
        src={unsplash(CTA_IMAGE, 2400)}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-ink/75" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-5 lg:gap-16">
        <Reveal className="lg:col-span-2">
          <p className="eyebrow">Start planning</p>
          <h2 className="mt-4 font-display text-4xl font-light leading-[1.02] tracking-tight md:text-6xl">
            Ready to find <em className="italic text-brass">your place?</em>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-paper/75 md:text-lg">
            Tell us the date, the guest count and the kind of occasion. We pass
            it straight to the venue team.
          </p>
          <ul className="mt-10 space-y-4 text-sm">
            {[
              "No payment or account needed",
              "One form, any venue in the collection",
              "We store only what you submit",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brass/25 text-brass">
                  <Check size={13} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-3">
          <div className="rounded-[1.25rem] border border-white/15 bg-ink/55 p-6 backdrop-blur-xl md:p-10">
            <EnquiryForm venues={venues} dark />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
