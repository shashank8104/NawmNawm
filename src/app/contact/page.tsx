"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { SOCIAL_LINKS } from "@/data/navigation";
import { trackEvent } from "@/lib/analytics";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    website: "", // honeypot
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please check your details and try again.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you for reaching out. We have received your enquiry."
      );
      trackEvent("contact_form_submit", { subject: formData.subject });
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        website: "",
      });
    } catch {
      setStatus("error");
      setFeedback("Something went wrong. Please try again in a moment.");
    }
  };

  return (
    <div className="bg-ivory pt-28 sm:pt-32 pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Info */}
          <div className="lg:col-span-5 space-y-6">
            <span className="font-hand text-2xl text-earth">
              We&rsquo;d love to hear from you
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-dark-brown">
              Contact Us
            </h1>
            <p className="text-base text-earth/90 leading-relaxed">
              Whether you are a parent with a question, a fellow caregiver, or a
              potential partner, send us a note and we will respond thoughtfully.
            </p>

            <div className="space-y-4 pt-2">
              <a
                href={SOCIAL_LINKS.instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("instagram_click", { section: "contact_page" })
                }
                className="flex items-center gap-4 rounded-2xl bg-ivory-light border border-sand/35 p-5 hover:bg-sage/35 transition-colors"
              >
                <div className="h-11 w-11 rounded-full bg-sage/65 flex items-center justify-center text-dark-brown">
                  <InstagramIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-serif text-base font-semibold text-dark-brown">
                    Instagram
                  </p>
                  <p className="text-sm text-earth">
                    {SOCIAL_LINKS.instagram.handle}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl bg-ivory-light border border-sand/35 p-5">
                <div className="h-11 w-11 rounded-full bg-parchment flex items-center justify-center text-dark-brown">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-serif text-base font-semibold text-dark-brown">
                    Direct Enquiries
                  </p>
                  <p className="text-sm text-earth">
                    {process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
                      "Official email address will be published here once confirmed."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-[2.25rem] bg-ivory-light border border-sand/35 p-7 sm:p-10 shadow-sm space-y-5"
            >
              {/* Honeypot field for spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) =>
                    setFormData({ ...formData, website: e.target.value })
                  }
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-dark-brown"
                  >
                    Name <span className="text-earth">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Your full name"
                    className="w-full rounded-xl bg-ivory border border-sand/45 px-4 py-3 text-sm text-dark-brown placeholder:text-earth/55 focus:outline-2 focus:outline-earth"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-dark-brown"
                  >
                    Email <span className="text-earth">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-ivory border border-sand/45 px-4 py-3 text-sm text-dark-brown placeholder:text-earth/55 focus:outline-2 focus:outline-earth"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-dark-brown"
                  >
                    Phone Number{" "}
                    <span className="text-xs font-normal text-earth/75">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+91 ..."
                    className="w-full rounded-xl bg-ivory border border-sand/45 px-4 py-3 text-sm text-dark-brown placeholder:text-earth/55 focus:outline-2 focus:outline-earth"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-dark-brown"
                  >
                    Subject <span className="text-earth">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="Product enquiry, feedback, partnership..."
                    className="w-full rounded-xl bg-ivory border border-sand/45 px-4 py-3 text-sm text-dark-brown placeholder:text-earth/55 focus:outline-2 focus:outline-earth"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-dark-brown"
                >
                  Message <span className="text-earth">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="How can we help?"
                  className="w-full rounded-xl bg-ivory border border-sand/45 px-4 py-3 text-sm text-dark-brown placeholder:text-earth/55 focus:outline-2 focus:outline-earth resize-y"
                />
              </div>

              {status === "error" && (
                <div
                  role="alert"
                  className="rounded-xl bg-parchment border border-earth/40 px-4 py-3 text-sm text-dark-brown"
                >
                  {feedback}
                </div>
              )}

              {status === "success" && (
                <div
                  role="status"
                  className="rounded-xl bg-sage/50 border border-olive/50 px-4 py-3 text-sm text-dark-brown flex items-center gap-2.5"
                >
                  <CheckCircle2 className="h-5 w-5 text-olive shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-dark-brown px-8 py-3.5 text-sm font-medium text-ivory transition-all hover:bg-earth disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
