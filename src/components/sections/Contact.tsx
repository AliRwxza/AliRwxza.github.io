"use client";

import { useState } from "react";

export default function Contact() {
  const [contactState, setContactState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactState("submitting");

    const formboldUrl = process.env.NEXT_PUBLIC_FORMBOLD_URL || "";

    try {
      const response = await fetch(formboldUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setContactState("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setContactState("error");
      }
    } catch (err) {
      console.error("Formbold submit error:", err);
      setContactState("error");
    }
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 md:px-12 relative border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact details */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <h2 className="text-xs md:text-sm font-semibold text-primary uppercase tracking-widest mb-3">
                Connect
              </h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white">
                Let&apos;s Build Something Great Together
              </h3>
              <p className="text-sm text-gray-400 mt-3 leading-relaxed max-w-sm">
                Have an exciting project idea, or a position to fill? Drop me a line!
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-5 rounded-2xl glass-panel border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary-light">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Location
                  </p>
                  <p className="text-sm font-bold text-white mt-0.5">
                    Tehran, Tehran (Remote)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleContactSubmit}
              className="p-8 md:p-10 rounded-3xl glass-panel border border-white/5 flex flex-col gap-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="text-xs font-semibold uppercase tracking-wider text-gray-400"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="John Doe"
                    className="w-full px-5 py-3.5 rounded-xl bg-slate-900 border border-white/5 focus:border-primary focus:outline-none text-white text-sm transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="text-xs font-semibold uppercase tracking-wider text-gray-400"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="john@example.com"
                    className="w-full px-5 py-3.5 rounded-xl bg-slate-900 border border-white/5 focus:border-primary focus:outline-none text-white text-sm transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="subject"
                  className="text-xs font-semibold uppercase tracking-wider text-gray-400"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  required
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="Project Inquiry / Job Opportunity"
                  className="w-full px-5 py-3.5 rounded-xl bg-slate-900 border border-white/5 focus:border-primary focus:outline-none text-white text-sm transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-xs font-semibold uppercase tracking-wider text-gray-400"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell me about your project..."
                  className="w-full px-5 py-3.5 rounded-xl bg-slate-900 border border-white/5 focus:border-primary focus:outline-none text-white text-sm transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={contactState === "submitting"}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold text-center hover:brightness-110 active:scale-98 transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
              >
                {contactState === "submitting" ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Sending...
                  </>
                ) : contactState === "success" ? (
                  "Message Sent Successfully!"
                ) : contactState === "error" ? (
                  "Error! Try Again"
                ) : (
                  "Send Message"
                )}
              </button>

              {/* Form state visual alerts */}
              {contactState === "success" && (
                <p className="text-xs font-semibold text-emerald-400 text-center animate-fade-in-up">
                  Thank you! Your message has been sent successfully. I will get
                  back to you shortly.
                </p>
              )}
              {contactState === "error" && (
                <p className="text-xs font-semibold text-rose-400 text-center animate-fade-in-up">
                  There was an issue sending your message. Please verify fields
                  and try again.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
