"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Send,
} from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/siteConfig";
import { servicesData } from "@/data/content";
import { Button } from "@/components/ui/Button";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const initialForm: FormState = {
  fullName: "",
  email: "",
  phone: "",
  service: "Property Acquisition",
  message: "",
};

export function EnquiryForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "submitted" | "whatsapp-handoff" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const hasConfiguredEndpoint =
    siteConfig.contact.enquiryFormEndpoint.trim().length > 0;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");

    if (!form.fullName.trim() || !form.message.trim()) {
      setStatus("error");
      setErrorMessage("Please provide your name and a brief description of your enquiry.");
      return;
    }

    // Mode 1: Real POST submission when an endpoint is configured in siteConfig.ts
    if (hasConfiguredEndpoint) {
      setStatus("submitting");
      try {
        const response = await fetch(siteConfig.contact.enquiryFormEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            ...form,
            source: "Regal Crest Realty Website",
          }),
        });

        if (!response.ok) {
          throw new Error("Submission could not be completed.");
        }

        setStatus("submitted");
        setForm(initialForm);
      } catch {
        setStatus("error");
        setErrorMessage(
          "We could not submit the form at this moment. Please reach us directly via WhatsApp."
        );
      }
      return;
    }

    // Mode 2: Honest direct WhatsApp handoff when no server endpoint is configured yet
    // Never fakes a server submission!
    const formattedBrief = [
      "Hello Regal Crest Realty,",
      "",
      `Name: ${form.fullName.trim()}`,
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      `Area of Interest: ${form.service}`,
      "",
      `Enquiry: ${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappDestination = buildWhatsAppUrl(formattedBrief);
    window.open(whatsappDestination, "_blank", "noopener,noreferrer");
    setStatus("whatsapp-handoff");
  }

  return (
    <div className="bg-white border border-navy/12 p-8 sm:p-10 lg:p-12">
      <div className="mb-8 pb-6 border-b border-navy/10">
        <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-dark">
          Property Enquiry Brief
        </p>
        <h2 className="mt-2 font-serif text-3xl text-navy">
          Outline your requirement.
        </h2>
        <p className="mt-2.5 font-sans text-sm leading-relaxed text-slate">
          {hasConfiguredEndpoint
            ? "Share brief details below and a member of Regal Crest Realty will respond promptly."
            : "Complete the details below to compose a structured enquiry brief directly into WhatsApp."}
        </p>
      </div>

      {status === "submitted" && (
        <div
          role="status"
          className="mb-8 p-5 bg-ivory border-l-2 border-gold flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-navy shrink-0 mt-0.5" />
          <div>
            <p className="font-serif text-xl text-navy">
              Thank you. Your enquiry has been received.
            </p>
            <p className="mt-1 font-sans text-sm text-slate">
              We have recorded your message and will follow up with you shortly.
            </p>
          </div>
        </div>
      )}

      {status === "whatsapp-handoff" && (
        <div
          role="status"
          className="mb-8 p-5 bg-ivory border-l-2 border-gold flex items-start gap-3"
        >
          <MessageCircle className="w-5 h-5 text-navy shrink-0 mt-0.5" />
          <div>
            <p className="font-serif text-xl text-navy">
              Your structured brief has been prepared in WhatsApp.
            </p>
            <p className="mt-1 font-sans text-sm text-slate">
              Please review and send the message in the WhatsApp window that
              opened to start your conversation with our team.
            </p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mb-8 p-4 bg-red-50 border border-red-200 text-red-900 flex items-start gap-3 text-sm font-sans"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="enquiry-name"
              className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2"
            >
              Full Name <span className="text-gold-dark">*</span>
            </label>
            <input
              id="enquiry-name"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, fullName: e.target.value }))
              }
              placeholder="Your name"
              className="w-full border border-navy/20 bg-white px-4 py-3 font-sans text-sm text-charcoal placeholder:text-slate/50 focus:border-navy focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="enquiry-phone"
              className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2"
            >
              Telephone / WhatsApp
            </label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, phone: e.target.value }))
              }
              placeholder="+234 ..."
              className="w-full border border-navy/20 bg-white px-4 py-3 font-sans text-sm text-charcoal placeholder:text-slate/50 focus:border-navy focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="enquiry-email"
              className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2"
            >
              Email Address
            </label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              placeholder="name@example.com"
              className="w-full border border-navy/20 bg-white px-4 py-3 font-sans text-sm text-charcoal placeholder:text-slate/50 focus:border-navy focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="enquiry-service"
              className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2"
            >
              Area of Interest
            </label>
            <select
              id="enquiry-service"
              name="service"
              value={form.service}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, service: e.target.value }))
              }
              className="w-full border border-navy/20 bg-white px-4 py-3 font-sans text-sm text-charcoal focus:border-navy focus:outline-none transition-colors"
            >
              {servicesData.map((service) => (
                <option key={service.id} value={service.title}>
                  {service.title}
                </option>
              ))}
              <option value="General Enquiry">General Enquiry</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="enquiry-message"
            className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2"
          >
            How Can We Assist You? <span className="text-gold-dark">*</span>
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={5}
            required
            value={form.message}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, message: e.target.value }))
            }
            placeholder="Briefly describe the property requirement, location preference, sale consideration, or advisory matter you would like to discuss."
            className="w-full border border-navy/20 bg-white px-4 py-3 font-sans text-sm leading-relaxed text-charcoal placeholder:text-slate/50 focus:border-navy focus:outline-none transition-colors resize-y"
          />
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={status === "submitting"}
          >
            {hasConfiguredEndpoint ? (
              <>
                <Send className="w-4 h-4 text-gold" />
                <span>
                  {status === "submitting" ? "Sending..." : "Submit Enquiry"}
                </span>
              </>
            ) : (
              <>
                <MessageCircle className="w-4 h-4 text-gold" />
                <span>Continue via WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </>
            )}
          </Button>

          <p className="font-sans text-xs text-slate max-w-xs">
            All enquiries are treated with discretion and used strictly to
            respond to your request.
          </p>
        </div>
      </form>
    </div>
  );
}
