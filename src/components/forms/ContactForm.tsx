"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import {
  BUDGET_RANGES,
  PROJECT_TYPES,
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validation";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const inputClasses =
  "w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]/60 transition-colors focus:border-[var(--color-primary)] focus:outline-none";

export function ContactForm() {
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      company: "",
      projectType: "",
      budget: "",
      details: "",
      consent: false,
      website: "",
    },
  });

  async function onSubmit(data: ContactFormValues) {
    setSubmitState("idle");
    setServerMessage("");

    const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "/api/contact";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        setSubmitState("error");
        setServerMessage(
          result.message || "Something went wrong while sending your inquiry. Please try again."
        );
        return;
      }

      setSubmitState("success");
      setServerMessage(
        result.message ||
          "Mission brief received. Our team will review your project details and respond within one business day."
      );
      reset();
    } catch {
      setSubmitState("error");
      setServerMessage("Network error while submitting your inquiry. Please try again.");
    }
  }

  return (
    <Card elevated className="p-6 sm:p-8">
      {submitState === "success" ? (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-success)]/40 bg-[var(--color-success)]/10 p-4 text-sm text-[var(--color-text-primary)]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-success)]" aria-hidden="true" />
          <div>
            <p className="font-semibold">Inquiry Transmitted</p>
            <p className="mt-1 text-[var(--color-text-muted)]">{serverMessage}</p>
          </div>
        </div>
      ) : null}

      {submitState === "error" ? (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-danger)]/40 bg-[var(--color-danger)]/10 p-4 text-sm text-[var(--color-text-primary)]"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-danger)]" aria-hidden="true" />
          <div>
            <p className="font-semibold">Submission Error</p>
            <p className="mt-1 text-[var(--color-text-muted)]">{serverMessage}</p>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Leave this field empty</label>
          <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="fullName" label="Full Name" required error={errors.fullName?.message}>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              placeholder="Alex Mercer"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              className={inputClasses}
              {...register("fullName")}
            />
          </FormField>

          <FormField id="email" label="Email Address" required error={errors.email?.message}>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="alex@company.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={inputClasses}
              {...register("email")}
            />
          </FormField>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            id="company"
            label="Company / Organization"
            hint="Optional"
            error={errors.company?.message}
          >
            <input
              id="company"
              type="text"
              autoComplete="organization"
              placeholder="Acme Robotics"
              aria-invalid={Boolean(errors.company)}
              className={inputClasses}
              {...register("company")}
            />
          </FormField>

          <FormField id="budget" label="Estimated Budget" hint="Optional" error={errors.budget?.message}>
            <select id="budget" className={inputClasses} {...register("budget")}>
              <option value="">Select a budget range</option>
              {BUDGET_RANGES.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <FormField
          id="projectType"
          label="Primary Division / Project Type"
          required
          error={errors.projectType?.message}
        >
          <select
            id="projectType"
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={errors.projectType ? "projectType-error" : undefined}
            className={inputClasses}
            {...register("projectType")}
          >
            <option value="">Select a specialist division or scope</option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="details"
          label="Project Goals & Timeline"
          required
          hint="Share what you are building, key challenges, and target launch window."
          error={errors.details?.message}
        >
          <textarea
            id="details"
            rows={5}
            placeholder="We are rebuilding our SaaS marketing site and customer onboarding flow..."
            aria-invalid={Boolean(errors.details)}
            aria-describedby={errors.details ? "details-error" : "details-hint"}
            className={inputClasses}
            {...register("details")}
          />
        </FormField>

        <div className="space-y-1.5">
          <label className="flex cursor-pointer items-start gap-3 text-sm text-[var(--color-text-muted)]">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 rounded border-[var(--color-border)] accent-[var(--color-primary)]"
              aria-invalid={Boolean(errors.consent)}
              {...register("consent")}
            />
            <span>
              I understand NEXORA Technologies is a fictional portfolio showcase and this form
              demonstrates validated inquiry submission.
            </span>
          </label>
          {errors.consent ? (
            <p role="alert" className="text-xs font-medium text-[var(--color-danger)]">
              {errors.consent.message}
            </p>
          ) : null}
        </div>

        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Transmitting Brief...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Submit Project Inquiry
            </>
          )}
        </Button>
      </form>
    </Card>
  );
}
