"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="grid min-h-[100svh] place-items-center bg-paper px-6 text-center">
      <div>
        <p className="eyebrow">Something went wrong</p>
        <h1 className="mt-4 font-display text-5xl font-light tracking-tight md:text-7xl">
          That did not <em className="italic text-brass">go to plan.</em>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-stone">
          An unexpected error occurred. Please try again in a moment.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-10 rounded-full bg-ink px-8 py-4 text-sm font-semibold text-paper transition hover:bg-brass"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
