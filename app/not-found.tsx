import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[100svh] place-items-center bg-paper px-6 text-center">
      <div>
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 font-display text-5xl font-light tracking-tight md:text-7xl">
          This page <em className="italic text-brass">wandered off.</em>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-stone">
          The page you are looking for does not exist. Let us take you back to
          the venues.
        </p>
        <Link
          href="/"
          className="mt-10 inline-block rounded-full bg-ink px-8 py-4 text-sm font-semibold text-paper transition hover:bg-brass"
        >
          Back to VenueVista
        </Link>
      </div>
    </main>
  );
}
