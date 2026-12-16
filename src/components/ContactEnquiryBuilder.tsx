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

  return (
    <div
      id="quote"
      className="rounded-3xl border border-[#e7e1d6] bg-white p-6 shadow-[0_18px_50px_rgba(14,34,69,0.06)] sm:p-8 lg:p-10"
    >
      {/* Header & Step Progress */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#d4892a]">
            Step {step} of 3
          </span>
          <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#0e2245]">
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
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                step === s.num
                  ? "bg-[#0e2245] text-white"
                  : step > s.num
                  ? "bg-emerald-50 text-emerald-800"
                  : "bg-[#faf8f4] text-[#64748b]"
              }`}
            >
              <span>0{s.num}</span>
              <span className="hidden sm:inline">{s.label}</span>
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">
          {error}
        </div>
      )}

      {submittedNotice && (
        <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" />
          <span>{submittedNotice}</span>
        </div>
      )}

      {/* Step 1: Details */}
      {step === 1 && (
        <div className="mt-7 space-y-5">
          <div>
            <h4 className="text-lg font-semibold text-[#0e2245]">
              Who are we speaking with?
            </h4>
            <p className="text-sm text-[#64748b]">
              Tell us how to reach you. Required fields are marked with *.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#364763]">
                Full Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rajesh Sharma"
                className="w-full rounded-xl border border-[#dfd8cc] bg-[#faf8f4]/60 px-4 py-3 text-sm text-[#0e2245] focus:border-[#1e4ed8] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#364763]">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full rounded-xl border border-[#dfd8cc] bg-[#faf8f4]/60 px-4 py-3 text-sm text-[#0e2245] focus:border-[#1e4ed8] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#364763]">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-[#dfd8cc] bg-[#faf8f4]/60 px-4 py-3 text-sm text-[#0e2245] focus:border-[#1e4ed8] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#364763]">
                Business / Brand Name
              </label>
              <input
                type="text"
                value={business}
                onChange={(e) => setBusiness(e.target.value)}
                placeholder="Your company name"
                className="w-full rounded-xl border border-[#dfd8cc] bg-[#faf8f4]/60 px-4 py-3 text-sm text-[#0e2245] focus:border-[#1e4ed8] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#364763]">
              Your City / Country
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Ajmer, Jaipur, Delhi, Dubai"
              className="w-full rounded-xl border border-[#dfd8cc] bg-[#faf8f4]/60 px-4 py-3 text-sm text-[#0e2245] focus:border-[#1e4ed8] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* Step 2: Services */}
      {step === 2 && (
        <div className="mt-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-lg font-semibold text-[#0e2245]">
                Which services are you interested in?
              </h4>
              <p className="text-sm text-[#64748b]">
                Select one or multiple services ({selectedServices.length}{" "}
                selected).
              </p>
            </div>
            {selectedServices.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedServices([])}
                className="text-xs font-semibold text-[#1e4ed8] hover:underline"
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
                  className={`flex items-start justify-between rounded-xl border p-3.5 text-left transition ${
                    selected
                      ? "border-[#1e4ed8] bg-[#eff4ff] ring-1 ring-[#1e4ed8]"
                      : "border-[#e7e1d6] bg-[#faf8f4]/60 hover:border-[#0e2245]"
                  }`}
                >
                  <div>
                    <p className="text-sm font-semibold text-[#0e2245]">
                      {svc.id}
                    </p>
                    <p className="mt-0.5 text-xs text-[#64748b]">{svc.sub}</p>
                  </div>
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      selected
                        ? "border-[#1e4ed8] bg-[#1e4ed8] text-white"
                        : "border-slate-300 bg-white"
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
            <h4 className="text-lg font-semibold text-[#0e2245]">
              Tell us about the project
            </h4>
            <p className="text-sm text-[#64748b]">
              Help us understand your budget, timeline, and objectives.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#364763]">
                Estimated Budget
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded-xl border border-[#dfd8cc] bg-[#faf8f4]/60 px-4 py-3 text-sm text-[#0e2245] focus:border-[#1e4ed8] focus:bg-white focus:outline-none"
              >
                {budgetRanges.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#364763]">
                Expected Timeline
              </label>
              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full rounded-xl border border-[#dfd8cc] bg-[#faf8f4]/60 px-4 py-3 text-sm text-[#0e2245] focus:border-[#1e4ed8] focus:bg-white focus:outline-none"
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
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#364763]">
              Current Website / Reference URL
            </label>
            <input
              type="url"
              value={referenceUrl}
              onChange={(e) => setReferenceUrl(e.target.value)}
              placeholder="https://yourwebsite.com"
              className="w-full rounded-xl border border-[#dfd8cc] bg-[#faf8f4]/60 px-4 py-3 text-sm text-[#0e2245] focus:border-[#1e4ed8] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#364763]">
              Project Requirements
            </label>
            <textarea
              rows={4}
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="Describe what you want to build, improve, or promote..."
              className="w-full rounded-xl border border-[#dfd8cc] bg-[#faf8f4]/60 px-4 py-3 text-sm text-[#0e2245] focus:border-[#1e4ed8] focus:bg-white focus:outline-none"
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-[#475569]">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1e4ed8]"
            />
            <span>
              I agree to be contacted by SAB KA HUB DIGITAL WORLD regarding this
              enquiry.
            </span>
          </label>
        </div>
      )}

      {/* Navigation & Submit Controls */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
        <div>
          {step > 1 && (
            <button
              type="button"
              onClick={() => setStep((prev) => (prev - 1) as 1 | 2)}
              className="inline-flex items-center gap-2 rounded-full border border-[#dfd8cc] bg-white px-5 py-2.5 text-sm font-semibold text-[#0e2245] transition hover:bg-[#faf8f4]"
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
              className="inline-flex items-center gap-2 rounded-full bg-[#0e2245] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1e4ed8]"
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => handleSend("whatsapp")}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800"
              >
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp
              </button>
              <button
                type="button"
                onClick={() => handleSend("email")}
                className="inline-flex items-center gap-2 rounded-full bg-[#0e2245] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1e4ed8]"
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
