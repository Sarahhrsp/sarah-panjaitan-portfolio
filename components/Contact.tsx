"use client";

import { FormEvent, useState } from "react";
import { Section } from "./ui/Section";
import { Button } from "./ui/Button";
import { FadeIn } from "./ui/FadeIn";
import { ArrowUpRight, Mail, MapPin, Linkedin } from "lucide-react";
import { contactChannels, siteConfig } from "@/lib/data";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's talk about your next AI product."
      description="Open to senior and staff AI product roles, advisory work, and speaking engagements in fintech and financial services."
    >
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeIn className="space-y-6">
          {contactChannels.map((c) => (
            <div key={c.label} className="flex items-start gap-4">
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-accent-50 text-accent-600">
                {c.label === "Email" && <Mail className="h-4 w-4" />}
                {c.label === "LinkedIn" && <Linkedin className="h-4 w-4" />}
                {c.label === "Based in" && <MapPin className="h-4 w-4" />}
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.1em] text-slate-400">
                  {c.label}
                </p>
                {c.href ? (
                  <a
                    href={c.href}
                    className="mt-0.5 inline-flex items-center gap-1 text-base font-medium text-ink hover:text-accent-600"
                  >
                    {c.value}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <p className="mt-0.5 text-base font-medium text-ink">{c.value}</p>
                )}
              </div>
            </div>
          ))}
        </FadeIn>

        <FadeIn delay={0.1}>
          <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-2 block font-medium text-slate-700">Name</span>
                <input
                  required
                  name="name"
                  type="text"
                  placeholder="Jordan Lee"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink placeholder:text-slate-400 focus:border-accent-400"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-2 block font-medium text-slate-700">Email</span>
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="jordan@company.com"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink placeholder:text-slate-400 focus:border-accent-400"
                />
              </label>
            </div>
            <label className="mt-5 block text-sm">
              <span className="mb-2 block font-medium text-slate-700">Message</span>
              <textarea
                required
                name="message"
                rows={5}
                placeholder="Tell me a bit about the role or project."
                className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink placeholder:text-slate-400 focus:border-accent-400"
              />
            </label>

            <div className="mt-6 flex items-center justify-between gap-4">
              <Button type="submit">Send message</Button>
              {status === "sent" && (
                <span className="text-sm text-slate-500">
                  Opening your email client…
                </span>
              )}
            </div>
          </form>
        </FadeIn>
      </div>
    </Section>
  );
}
