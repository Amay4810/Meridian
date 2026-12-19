"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, Paperclip } from "lucide-react";
import {
  EnquirySchema,
  Step1Schema,
  Step2Schema,
  type EnquiryPayload,
} from "@/lib/enquiry-schema";
import { MOTION_EASE } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";

const DRAFT_KEY = "meridian_enquiry_draft_v1";

interface EnquiryWizardProps {
  commodities: string[];
  steps: Array<{ number: number; title: string }>;
  buttonLabel: string;
  confirmationText: string;
  privacyNote: string;
  attachmentsEnabled: boolean;
}

const STEP_FIELDS: Array<Array<keyof EnquiryPayload>> = [
  ["fullName", "companyName", "country", "corporateEmail", "contactNumber"],
  ["enquiryType", "commodity", "quantitySchedule", "specifications"],
  [
    "originDestination",
    "preferredIncoterms",
    "preferredPaymentTerms",
    "additionalDetails",
    "privacyConsent",
  ],
];

const inputClass =
  "w-full rounded-[14px] border border-[#DCE3EE] bg-white px-4 py-3 text-[15px] text-[#0B1730] placeholder:text-[#4A5668]/65 transition-colors focus:border-[#2F6BDB] focus:outline-none";
const labelClass = "block text-xs font-medium text-[#0B1730] mb-1.5";
const errorClass = "mt-1.5 text-xs text-[#9F2D2D]";

export function EnquiryWizard({
  commodities,
  steps,
  buttonLabel,
  confirmationText,
  privacyNote,
  attachmentsEnabled,
}: EnquiryWizardProps) {
  const searchParams = useSearchParams();
  const prefersReduced = useReducedMotion();
  const [stepIndex, setStepIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const paramType = searchParams.get("type");
  const paramCommodity = searchParams.get("commodity");

  const resolvedType: EnquiryPayload["enquiryType"] =
    paramType === "Supply" || paramType === "Partnership" || paramType === "Purchase"
      ? paramType
      : "Purchase";

  const form = useForm<EnquiryPayload>({
    resolver: zodResolver(EnquirySchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      companyName: "",
      country: "",
      corporateEmail: "",
      contactNumber: "",
      enquiryType: resolvedType,
      commodity: paramCommodity ?? "",
      quantitySchedule: "",
      specifications: "",
      originDestination: "",
      preferredIncoterms: "",
      preferredPaymentTerms: "",
      additionalDetails: "",
      privacyConsent: undefined as unknown as true,
      website: "",
    },
  });

  // Restore session draft on mount while honoring explicit URL query pre-fills
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(DRAFT_KEY);
      if (raw) {
        const draft = JSON.parse(raw) as Partial<EnquiryPayload>;
        for (const [k, v] of Object.entries(draft)) {
          if (k === "privacyConsent" || k === "website") continue;
          if (v !== undefined && v !== "") {
            form.setValue(k as keyof EnquiryPayload, v as never);
          }
        }
      }
    } catch {
      // Ignore draft restore issues
    }

    if (paramType === "Supply" || paramType === "Partnership" || paramType === "Purchase") {
      form.setValue("enquiryType", paramType);
    }
    if (paramCommodity) {
      form.setValue("commodity", paramCommodity);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramType, paramCommodity]);

  // Persist draft while visitor remains on site session
  useEffect(() => {
    const subscription = form.watch((values) => {
      if (submitted) return;
      try {
        const safeDraft = { ...values, privacyConsent: undefined, website: undefined };
        window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(safeDraft));
      } catch {
        // Ignore storage errors
      }
    });
    return () => subscription.unsubscribe();
  }, [form, submitted]);

  const handleNext = async () => {
    setServerError(null);
    const fields = STEP_FIELDS[stepIndex];
    form.clearErrors(fields);

    const values = form.getValues();
    const schema = stepIndex === 0 ? Step1Schema : Step2Schema;
    const result = schema.safeParse(values);

    if (!result.success) {
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof EnquiryPayload | undefined;
        if (field) {
          form.setError(field, { type: "manual", message: issue.message });
        }
      }
      return;
    }

    setStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handleBack = () => {
    setServerError(null);
    setStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const onSubmit = async (data: EnquiryPayload) => {
    setServerError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok?: boolean; message?: string; error?: string };

      if (!res.ok) {
        setServerError(
          json.error ??
            "We could not transmit your enquiry right now. Please try again later."
        );
        return;
      }

      try {
        window.sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        // Ignore
      }
      setSubmitted(true);
    } catch {
      setServerError(
        "A network error occurred while submitting your enquiry. Your draft has been preserved."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        id="commercial-enquiry-form"
        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: MOTION_EASE }}
        className="rounded-[28px] border border-[#DCE4EF] bg-white p-10 sm:p-14 text-center space-y-5"
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DCE8FF] text-[#2F6BDB]">
          <CheckCircle2 className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" />
        </div>
        <h2 className="font-display text-3xl font-medium tracking-[-0.03em] text-[#0B1730]">
          {confirmationText}
        </h2>
        <div className="pt-4">
          <button
            type="button"
            onClick={() => {
              form.reset();
              setStepIndex(0);
              setSubmitted(false);
            }}
            className="rounded-full border border-[#E2E6EC] bg-[#EEF1F5] px-6 py-2.5 text-xs font-medium text-[#0B1730] hover:bg-[#E2E6EC] cursor-pointer"
          >
            Submit another enquiry
          </button>
        </div>
      </motion.div>
    );
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = form;

  const currentType = watch("enquiryType");

  return (
    <form
      id="commercial-enquiry-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[28px] border border-[#E2E6EC] bg-white p-6 sm:p-10 shadow-[0_20px_60px_-34px_rgba(11,23,48,0.1)] space-y-8"
    >
      {/* Honeypot anti-spam field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website-field">Leave blank</label>
        <input
          id="website-field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {/* Three-Step Progress Indicator */}
      <div className="space-y-4">
        <ol className="grid grid-cols-3 gap-2 sm:gap-4" aria-label="Enquiry steps">
          {steps.map((step, idx) => {
            const active = idx === stepIndex;
            const done = idx < stepIndex;
            return (
              <li key={step.number} className="space-y-2">
                <div
                  className={cn(
                    "h-1.5 w-full rounded-full transition-colors duration-300",
                    done || active ? "bg-[#2F6BDB]" : "bg-[#EEF1F5]"
                  )}
                />
                <button
                  type="button"
                  disabled={idx > stepIndex}
                  onClick={() => idx < stepIndex && setStepIndex(idx)}
                  className={cn(
                    "flex items-center gap-1.5 text-left text-xs transition-colors",
                    active
                      ? "font-semibold text-[#0B1730]"
                      : done
                      ? "font-medium text-[#3C5068] hover:text-[#0B1730] cursor-pointer"
                      : "text-[#4A5668]/70 cursor-default"
                  )}
                >
                  <span className="tabular-nums">{step.number}.</span>
                  <span className="truncate">{step.title}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Animated Step Body */}
      <AnimatePresence mode="wait">
        {stepIndex === 0 && (
          <motion.div
            key="step-1"
            initial={prefersReduced ? false : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, x: -12 }}
            transition={{ duration: 0.28, ease: MOTION_EASE }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            <div>
              <label htmlFor="fullName" className={labelClass}>
                Full name *
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                className={inputClass}
                aria-invalid={Boolean(errors.fullName)}
                {...register("fullName")}
              />
              {errors.fullName && <p className={errorClass}>{errors.fullName.message}</p>}
            </div>

            <div>
              <label htmlFor="companyName" className={labelClass}>
                Company name *
              </label>
              <input
                id="companyName"
                type="text"
                autoComplete="organization"
                placeholder="Registered company name"
                className={inputClass}
                aria-invalid={Boolean(errors.companyName)}
                {...register("companyName")}
              />
              {errors.companyName && (
                <p className={errorClass}>{errors.companyName.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="country" className={labelClass}>
                Country *
              </label>
              <input
                id="country"
                type="text"
                autoComplete="country-name"
                placeholder="Country of incorporation or operations"
                className={inputClass}
                aria-invalid={Boolean(errors.country)}
                {...register("country")}
              />
              {errors.country && <p className={errorClass}>{errors.country.message}</p>}
            </div>

            <div>
              <label htmlFor="corporateEmail" className={labelClass}>
                Corporate email address *
              </label>
              <input
                id="corporateEmail"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
                className={inputClass}
                aria-invalid={Boolean(errors.corporateEmail)}
                {...register("corporateEmail")}
              />
              {errors.corporateEmail && (
                <p className={errorClass}>{errors.corporateEmail.message}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="contactNumber" className={labelClass}>
                Contact number *
              </label>
              <input
                id="contactNumber"
                type="tel"
                autoComplete="tel"
                placeholder="+971 …"
                className={inputClass}
                aria-invalid={Boolean(errors.contactNumber)}
                {...register("contactNumber")}
              />
              {errors.contactNumber && (
                <p className={errorClass}>{errors.contactNumber.message}</p>
              )}
            </div>
          </motion.div>
        )}

        {stepIndex === 1 && (
          <motion.div
            key="step-2"
            initial={prefersReduced ? false : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, x: -12 }}
            transition={{ duration: 0.28, ease: MOTION_EASE }}
            className="space-y-5"
          >
            <div>
              <span className={labelClass}>Nature of enquiry *</span>
              <div className="grid grid-cols-3 gap-2.5">
                {(["Purchase", "Supply", "Partnership"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setValue("enquiryType", type, { shouldValidate: true })}
                    className={cn(
                      "rounded-[14px] border px-3 py-3 text-sm font-medium transition-all cursor-pointer",
                      currentType === type
                        ? "border-[#0B1730] bg-[#0B1730] text-white"
                        : "border-[#DCE3EE] bg-white text-[#4A5668] hover:border-[#3C5068] hover:text-[#0B1730]"
                    )}
                  >
                    {type}
                  </button>
                ))}
              </div>
              {errors.enquiryType && (
                <p className={errorClass}>{errors.enquiryType.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="commodity" className={labelClass}>
                Commodity *
              </label>
              <input
                id="commodity"
                type="text"
                list="meridian-commodities-list"
                placeholder="Select or type a commodity"
                className={inputClass}
                aria-invalid={Boolean(errors.commodity)}
                {...register("commodity")}
              />
              <datalist id="meridian-commodities-list">
                {commodities.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
              {errors.commodity && (
                <p className={errorClass}>{errors.commodity.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="quantitySchedule" className={labelClass}>
                Required or available quantity and schedule *
              </label>
              <input
                id="quantitySchedule"
                type="text"
                placeholder="Volume, unit, spot or recurring schedule"
                className={inputClass}
                aria-invalid={Boolean(errors.quantitySchedule)}
                {...register("quantitySchedule")}
              />
              {errors.quantitySchedule && (
                <p className={errorClass}>{errors.quantitySchedule.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="specifications" className={labelClass}>
                Product specifications *
              </label>
              <textarea
                id="specifications"
                rows={4}
                placeholder="Grade, form, purity, packaging, or inspection parameters"
                className={inputClass}
                aria-invalid={Boolean(errors.specifications)}
                {...register("specifications")}
              />
              {errors.specifications && (
                <p className={errorClass}>{errors.specifications.message}</p>
              )}
            </div>
          </motion.div>
        )}

        {stepIndex === 2 && (
          <motion.div
            key="step-3"
            initial={prefersReduced ? false : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, x: -12 }}
            transition={{ duration: 0.28, ease: MOTION_EASE }}
            className="space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="originDestination" className={labelClass}>
                  Origin and/or destination *
                </label>
                <input
                  id="originDestination"
                  type="text"
                  placeholder="Port, country, or region"
                  className={inputClass}
                  aria-invalid={Boolean(errors.originDestination)}
                  {...register("originDestination")}
                />
                {errors.originDestination && (
                  <p className={errorClass}>{errors.originDestination.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="preferredIncoterms" className={labelClass}>
                  Preferred Incoterms *
                </label>
                <input
                  id="preferredIncoterms"
                  type="text"
                  placeholder="e.g. FOB, CFR, CIF"
                  className={inputClass}
                  aria-invalid={Boolean(errors.preferredIncoterms)}
                  {...register("preferredIncoterms")}
                />
                {errors.preferredIncoterms && (
                  <p className={errorClass}>{errors.preferredIncoterms.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="preferredPaymentTerms" className={labelClass}>
                Preferred payment terms (optional)
              </label>
              <input
                id="preferredPaymentTerms"
                type="text"
                placeholder="Optional"
                className={inputClass}
                {...register("preferredPaymentTerms")}
              />
            </div>

            <div>
              <label htmlFor="additionalDetails" className={labelClass}>
                Additional commercial details (optional)
              </label>
              <textarea
                id="additionalDetails"
                rows={4}
                placeholder="Any relevant context regarding timing, inspection, or counterparty requirements"
                className={inputClass}
                {...register("additionalDetails")}
              />
            </div>

            {attachmentsEnabled && (
              <div className="rounded-[14px] border border-dashed border-[#C9D3E0] bg-[#F8F7F4] p-4 text-xs text-[#4A5668] flex items-center gap-2.5">
                <Paperclip className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span>
                  Secure attachment upload endpoint must be connected to object storage with malware scanning before enabling uploads in production.
                </span>
              </div>
            )}

            <div className="rounded-[16px] border border-[#E2E6EC] bg-[#F8F7F4] p-4 space-y-3">
              <p className="text-xs leading-relaxed text-[#4A5668]">{privacyNote}</p>
              <label className="flex items-start gap-3 text-xs text-[#0B1730] cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 accent-[#0B1730] rounded shrink-0"
                  aria-invalid={Boolean(errors.privacyConsent)}
                  {...register("privacyConsent")}
                />
                <span>
                  I acknowledge the{" "}
                  <Link
                    href="/privacy-policy"
                    className="underline decoration-[#A9B4C2] underline-offset-2 hover:text-[#2F6BDB]"
                  >
                    Privacy Policy
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/terms-of-use"
                    className="underline decoration-[#A9B4C2] underline-offset-2 hover:text-[#2F6BDB]"
                  >
                    Terms of Use
                  </Link>{" "}
                  and consent to the processing of this enquiry.
                </span>
              </label>
              {errors.privacyConsent && (
                <p className={errorClass}>{errors.privacyConsent.message}</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[14px] border border-[#E3B7B7] bg-[#FDF5F5] px-4 py-3 text-xs sm:text-sm text-[#7D2323]"
        >
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Navigation Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E2E6EC]">
        <button
          type="button"
          onClick={handleBack}
          disabled={stepIndex === 0}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border border-[#E2E6EC] px-5 py-2.5 text-sm font-medium transition-colors",
            stepIndex === 0
              ? "opacity-40 cursor-not-allowed text-[#4A5668]"
              : "bg-white text-[#0B1730] hover:bg-[#EEF1F5] cursor-pointer"
          )}
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
          Back
        </button>

        {stepIndex < steps.length - 1 ? (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 rounded-full bg-[#0B1730] px-7 py-3 text-sm font-medium text-white transition-all hover:bg-[#17284A] cursor-pointer"
          >
            Continue
            <ArrowRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-full bg-[#0B1730] px-7 py-3 text-sm font-medium text-white transition-all hover:bg-[#17284A] disabled:opacity-60 cursor-pointer"
          >
            {submitting ? "Submitting…" : buttonLabel}
          </button>
        )}
      </div>
    </form>
  );
}
