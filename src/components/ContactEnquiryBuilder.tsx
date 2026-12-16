"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  Mail,
  CheckCircle2,
} from "lucide-react";
import { siteConfig } from "@/data/site";

const enquiryServices = [
  { id: "Website Design", sub: "Business & WordPress" },
  { id: "E-commerce", sub: "Online stores" },
  { id: "SEO Services", sub: "On-page & technical SEO" },
  { id: "Local SEO & GBP", sub: "Maps & local visibility" },
  { id: "AI SEO & GEO", sub: "AI search visibility" },
  { id: "Social Media", sub: "Content & management" },
  { id: "Google Ads & PPC", sub: "Paid search campaigns" },
  { id: "Meta Ads", sub: "Facebook & Instagram ads" },
  { id: "Graphic Design", sub: "Branding & creatives" },
  { id: "Video Editing", sub: "Reels & video content" },
  { id: "Content & Messaging", sub: "Email & WhatsApp marketing" },
  { id: "Website Support", sub: "Maintenance & updates" },
];

const budgetRanges = [
  "Below ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹5,00,000",
  "Above ₹5,00,000",
  "Not decided yet",
];

const timelines = [
  "As soon as possible",
  "Within 2–4 weeks",
  "Within 1–2 months",
  "Within 3 months",
  "Planning / Research Stage",
];

export function ContactEnquiryBuilder() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [location, setLocation] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Website Design",
  ]);
  const [budget, setBudget] = useState("₹25,000 – ₹50,000");
  const [timeline, setTimeline] = useState("Within 2–4 weeks");
  const [referenceUrl, setReferenceUrl] = useState("");
  const [requirements, setRequirements] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState("");

  const toggleService = (svc: string) => {
    setSelectedServices((prev) =>
      prev.includes(svc) ? prev.filter((item) => item !== svc) : [...prev, svc]
    );
  };

  const formattedBrief = useMemo(() => {
    const lines = [
      `Hello SAB KA HUB DIGITAL WORLD,`,
      ``,
      `*New Project Enquiry*`,
      `Name: ${name || "Not provided"}`,
      `Phone / WhatsApp: ${phone || "Not provided"}`,
      email ? `Email: ${email}` : null,
      business ? `Business / Brand: ${business}` : null,
      location ? `Location: ${location}` : null,
      `Selected Services: ${selectedServices.join(", ") || "None"}`,
      `Estimated Budget: ${budget}`,
      `Expected Timeline: ${timeline}`,
      referenceUrl ? `Website / Reference: ${referenceUrl}` : null,
      `Requirements: ${requirements || "Project consultation requested"}`,
    ].filter(Boolean);
    return lines.join("\n");
  }, [
    name,
    phone,
    email,
    business,
    location,
    selectedServices,
    budget,
    timeline,
    referenceUrl,
    requirements,
  ]);

  const handleNext = () => {
    setError("");
    if (step === 1) {
      if (!name.trim() || !phone.trim()) {
        setError("Please provide your Full Name and Phone / WhatsApp number.");
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (selectedServices.length === 0) {
        setError("Please select at least one service to continue.");
        return;
      }
      setStep(3);
    }
  };

  const handleSend = (channel: "whatsapp" | "email") => {
    setError("");
    if (!name.trim() || !phone.trim()) {
      setError("Please enter your Name and Phone number in Step 1.");
      setStep(1);
      return;
    }
    if (!agreed) {
      setError("Please confirm consent to be contacted regarding this enquiry.");
      return;
    }

    if (channel === "whatsapp") {
      const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
        formattedBrief
      )}`;
      window.open(url, "_blank", "noopener,noreferrer");
      setSubmittedNotice(
        "Your project brief has been prepared and opened in WhatsApp."
      );
    } else {
      const subject = `Project Enquiry — ${
        business || name
      } (${selectedServices.slice(0, 2).join(", ")})`;
      const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(formattedBrief)}`;
      window.location.href = mailto;
      setSubmittedNotice(
        "Your project brief has been prepared in your email client."
      );
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--surface)] focus:outline-none";

  return (
    <div
      id="quote"
      className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:p-10"
    >
      {/* Header & Step Progress */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-center">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
            Step {step} of 3
          </span>
          <h3 className="mt-1 text-2xl font-bold tracking-tight text-[var(--primary)]">
            Plan Your Digital Project
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {[
            { num: 1, label: "Details" },
            { num: 2, label: "Services" },
            { num: 3, label: "Brief" },
          ].map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num as 1 | 2 | 3)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                step === s.num
                  ? "bg-[var(--primary)] text-[var(--bg)]"
                  : step > s.num
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                  : "border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)]"
              }`}
            >
              <span>0{s.num}</span>
              <span className="hidden sm:inline">{s.label}</span>
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="mt-5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-700 dark:text-rose-300">
          {error}
        </div>
      )}

      {submittedNotice && (
        <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-800 dark:text-emerald-300">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <span>{submittedNotice}</span>
        </div>
      )}

      {/* Step 1: Details */}
      {step === 1 && (
        <div className="mt-7 space-y-5">
          <div>
            <h4 className="text-lg font-semibold text-[var(--primary)]">
              Who are we speaking with?
            </h4>
            <p className="text-sm text-[var(--text-muted)]">
              Tell us how to reach you. Required fields are marked with *.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Full Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rajesh Sharma"
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Business / Brand Name
              </label>
              <input
                type="text"
                value={business}
                onChange={(e) => setBusiness(e.target.value)}
                placeholder="Your company name"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Your City / Country
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Ajmer, Jaipur, Delhi, Dubai"
              className={inputClass}
            />
          </div>
        </div>
      )}

      {/* Step 2: Services */}
      {step === 2 && (
        <div className="mt-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-lg font-semibold text-[var(--primary)]">
                Which services are you interested in?
              </h4>
              <p className="text-sm text-[var(--text-muted)]">
                Select one or multiple services ({selectedServices.length}{" "}
                selected).
              </p>
            </div>
            {selectedServices.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedServices([])}
                className="text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                Clear selection
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {enquiryServices.map((svc) => {
              const selected = selectedServices.includes(svc.id);
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => toggleService(svc.id)}
                  className={`flex items-start justify-between rounded-xl border p-3.5 text-left ${
                    selected
                      ? "border-[var(--accent)] bg-[var(--accent)]/10 ring-1 ring-[var(--accent)]"
                      : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--primary)]"
                  }`}
                >
                  <div>
                    <p className="text-sm font-semibold text-[var(--primary)]">
                      {svc.id}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      {svc.sub}
                    </p>
                  </div>
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      selected
                        ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                        : "border-[var(--border)] bg-[var(--surface)]"
                    }`}
                  >
                    {selected && <Check className="h-3 w-3" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 3: Project Brief */}
      {step === 3 && (
        <div className="mt-7 space-y-5">
          <div>
            <h4 className="text-lg font-semibold text-[var(--primary)]">
              Tell us about the project
            </h4>
            <p className="text-sm text-[var(--text-muted)]">
              Help us understand your budget, timeline, and objectives.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Estimated Budget
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className={inputClass}
              >
                {budgetRanges.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Expected Timeline
              </label>
              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className={inputClass}
              >
                {timelines.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Current Website / Reference URL
            </label>
            <input
              type="url"
              value={referenceUrl}
              onChange={(e) => setReferenceUrl(e.target.value)}
              placeholder="https://yourwebsite.com"
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Project Requirements
            </label>
            <textarea
              rows={4}
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="Describe what you want to build, improve, or promote..."
              className={inputClass}
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-[var(--text-muted)]">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[var(--border)] accent-[var(--accent)]"
            />
            <span>
              I agree to be contacted by SAB KA HUB DIGITAL WORLD regarding this
              enquiry.
            </span>
          </label>
        </div>
      )}

      {/* Navigation & Submit Controls */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
        <div>
          {step > 1 && (
            <button
              type="button"
              onClick={() => setStep((prev) => (prev - 1) as 1 | 2)}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-5 py-2.5 text-sm font-semibold text-[var(--primary)] hover:border-[var(--accent)]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {step < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-white"
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => handleSend("whatsapp")}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-emerald-600"
              >
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp
              </button>
              <button
                type="button"
                onClick={() => handleSend("email")}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--bg)] shadow-xs hover:bg-[var(--accent)] hover:text-white"
              >
                <Mail className="h-4 w-4" />
                Send via Email
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
