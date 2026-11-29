"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { enquirySchema, type EnquiryInput } from "@/lib/validation";
import { EVENT_TYPES, EVENT_TYPE_LABELS } from "@/lib/constants";
import { EASE } from "@/lib/motion";

type VenueOption = { id: string; name: string };

type Props = {
  venues: VenueOption[];
  lockedVenueId?: string;
  defaultEventType?: string;
  dark?: boolean;
};

type Status = "idle" | "submitting" | "success" | "error";

function Field({
  label,
  htmlFor,
  error,
  dark,
  className = "",
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  dark: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className={
          "text-[11px] font-semibold uppercase tracking-[0.18em] " +
          (dark ? "text-paper/60" : "text-stone")
        }
      >
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={htmlFor + "-error"} role="alert" className="mt-1.5 text-xs text-[#C0452F]">
          {error}
        </p>
      )}
    </div>
  );
}

export default function EnquiryForm({
  venues,
  lockedVenueId,
  defaultEventType,
  dark = false,
}: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const [ref, setRef] = useState("");
  const [sentVenue, setSentVenue] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: {
      venueId: lockedVenueId ?? "",
      eventType: (defaultEventType ?? "") as EnquiryInput["eventType"],
      website: "",
    },
  });

  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);

  const input =
    "w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors " +
    (dark
      ? "border-paper/25 bg-transparent text-paper placeholder:text-paper/40 focus:border-brass [&>option]:text-ink"
      : "border-line bg-paper text-ink placeholder:text-stone/60 focus:border-ink");

  const onSubmit = handleSubmit(async (values) => {
    setStatus("submitting");
    setServerMsg("");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        setRef(String(data.id ?? "").slice(0, 8).toUpperCase());
        setSentVenue(venues.find((v) => v.id === values.venueId)?.name ?? "");
        setStatus("success");
        return;
      }

      if (res.status === 400 && data.errors) {
        for (const [field, message] of Object.entries(data.errors)) {
          setError(field as keyof EnquiryInput, {
            type: "server",
            message: String(message),
          });
        }
      }
      setServerMsg(
        data.message ??
          (res.status === 429
            ? "Too many attempts. Please wait a moment."
            : "Something went wrong. Please try again.")
      );
      setStatus("error");
    } catch {
      setServerMsg("Network error. Check your connection and try again.");
      setStatus("error");
    }
  });

  const busy = status === "submitting";

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "success" ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="py-6 text-center"
          role="status"
        >
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brass/15 text-brass"
          >
            <CheckCircle2 size={34} />
          </motion.div>
          <h3 className="mt-6 font-display text-3xl font-light tracking-tight">
            Enquiry received
          </h3>
          <p className={"mx-auto mt-3 max-w-sm text-sm leading-relaxed " + (dark ? "text-paper/70" : "text-stone")}>
            Thank you. Your request for {sentVenue || "the venue"} has been saved and the
            venue team will be in touch shortly.
          </p>
          {ref && (
            <p className="mt-5 text-xs uppercase tracking-[0.18em] text-brass">
              Reference {ref}
            </p>
          )}
          <button
            type="button"
            onClick={() => {
              reset();
              setStatus("idle");
            }}
            className={
              "mt-8 rounded-full border px-6 py-3 text-sm font-semibold transition " +
              (dark
                ? "border-paper/30 hover:bg-paper hover:text-ink"
                : "border-line hover:border-ink")
            }
          >
            Send another enquiry
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={onSubmit}
          noValidate
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="relative grid gap-5 md:grid-cols-2"
        >
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute left-[-9999px] h-0 w-0 opacity-0"
            {...register("website")}
          />

          {lockedVenueId ? (
            <input type="hidden" {...register("venueId")} />
          ) : (
            <Field
              label="Venue"
              htmlFor="enq-venue"
              error={errors.venueId?.message}
              dark={dark}
              className="md:col-span-2"
            >
              <select id="enq-venue" className={input} {...register("venueId")}>
                <option value="">Select a venue</option>
                {venues.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>
            </Field>
          )}

          <Field label="Full name" htmlFor="enq-name" error={errors.name?.message} dark={dark}>
            <input
              id="enq-name"
              autoComplete="name"
              placeholder="Your name"
              aria-invalid={!!errors.name}
              className={input}
              {...register("name")}
            />
          </Field>

          <Field label="Email" htmlFor="enq-email" error={errors.email?.message} dark={dark}>
            <input
              id="enq-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={!!errors.email}
              className={input}
              {...register("email")}
            />
          </Field>

          <Field label="Phone" htmlFor="enq-phone" error={errors.phone?.message} dark={dark}>
            <input
              id="enq-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              aria-invalid={!!errors.phone}
              className={input}
              {...register("phone")}
            />
          </Field>

          <Field
            label="Event type"
            htmlFor="enq-type"
            error={errors.eventType?.message}
            dark={dark}
          >
            <select id="enq-type" className={input} {...register("eventType")}>
              <option value="">Select type</option>
              {EVENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {EVENT_TYPE_LABELS[t]}
                </option>
              ))}
            </select>
          </Field>

          <Field
            label="Event date"
            htmlFor="enq-date"
            error={errors.eventDate?.message}
            dark={dark}
          >
            <input
              id="enq-date"
              type="date"
              min={today}
              aria-invalid={!!errors.eventDate}
              className={input + (dark ? " [color-scheme:dark]" : "")}
              {...register("eventDate")}
            />
          </Field>

          <Field
            label="Guests"
            htmlFor="enq-guests"
            error={errors.guestCount?.message}
            dark={dark}
          >
            <input
              id="enq-guests"
              type="number"
              inputMode="numeric"
              min={10}
              max={5000}
              placeholder="e.g. 150"
              aria-invalid={!!errors.guestCount}
              className={input}
              {...register("guestCount", { valueAsNumber: true })}
            />
          </Field>

          <Field
            label="Message (optional)"
            htmlFor="enq-message"
            error={errors.message?.message}
            dark={dark}
            className="md:col-span-2"
          >
            <textarea
              id="enq-message"
              rows={3}
              placeholder="Tell us about your event, preferred timings or special requirements"
              className={input + " resize-none"}
              {...register("message")}
            />
          </Field>

          {status === "error" && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-[#C0452F]/40 bg-[#C0452F]/10 px-4 py-3 text-sm md:col-span-2"
            >
              <AlertCircle size={18} className="mt-0.5 shrink-0 text-[#C0452F]" />
              <p>{serverMsg}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={busy}
            className={
              "flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-70 md:col-span-2 " +
              (dark
                ? "bg-paper text-ink hover:bg-brass hover:text-paper"
                : "bg-ink text-paper hover:bg-brass")
            }
          >
            {busy ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Sending...
              </>
            ) : status === "error" ? (
              "Try again"
            ) : (
              "Send enquiry"
            )}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
