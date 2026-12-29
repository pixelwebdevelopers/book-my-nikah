import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ContactSupportForm } from "@/components/contact/ContactSupportForm";

export const metadata: Metadata = constructMetadata({
  title: "Contact Support",
  description:
    "Reach BookMyNikah Support via email, WhatsApp, or our contact form for Nikah booking assistance and Nikah Khawan inquiries.",
  path: "/contact-support",
});

export default function ContactSupportPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-ink">
      <SiteHeader />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent-ink hover:text-brand-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-5 max-w-2xl">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
              Contact Support
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-brand-ink-secondary sm:text-base">
              Have a question about booking a Nikah Khawan, Online Nikah, Court
              Marriage, or listing your profile? Reach out to our team below.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Direct Contact Details */}
            <aside className="space-y-4 lg:col-span-5">
              <div className="rounded-3xl border border-brand-border bg-brand-primary p-6 text-brand-ink-on-dark shadow-sm sm:p-8">
                <h2 className="font-serif text-xl font-bold text-brand-ink-on-dark">
                  Direct Channels
                </h2>
                <p className="mt-2 text-sm text-brand-ink-on-dark-muted">
                  Connect with our support desk during business hours across
                  Pakistan.
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-primary-hover text-brand-accent-light">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent-light">
                        Email Support
                      </p>
                      <a
                        href={`mailto:${siteConfig.contactEmail}`}
                        className="mt-1 block break-all text-sm font-medium text-brand-ink-on-dark hover:underline"
                      >
                        {siteConfig.contactEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-primary-hover text-brand-accent-light">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent-light">
                        WhatsApp Support
                      </p>
                      <a
                        href={`https://wa.me/${siteConfig.supportWhatsappDigits}?text=${encodeURIComponent(
                          "Assalamu Alaikum BookMyNikah Support, I would like to inquire about Nikah / Court Marriage services."
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block text-sm font-medium tabular-nums text-brand-ink-on-dark hover:underline"
                      >
                        {siteConfig.supportWhatsapp}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-primary-hover text-brand-accent-light">
                      <PhoneCall className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent-light">
                        Phone Support
                      </p>
                      <a
                        href={`tel:+${siteConfig.supportWhatsappDigits}`}
                        className="mt-1 block text-sm font-medium tabular-nums text-brand-ink-on-dark hover:underline"
                      >
                        {siteConfig.supportWhatsapp}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-primary-hover text-brand-accent-light">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent-light">
                        Service Cities
                      </p>
                      <p className="mt-1 text-sm text-brand-ink-on-dark-muted">
                        Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad &amp;
                        Multan
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Support Form */}
            <section
              aria-labelledby="support-form-heading"
              className="rounded-3xl border border-brand-border bg-brand-surface p-6 shadow-xs sm:p-8 lg:col-span-7"
            >
              <h2
                id="support-form-heading"
                className="font-serif text-xl font-bold text-brand-ink"
              >
                Send Us a Message
              </h2>
              <p className="mt-1 text-sm text-brand-ink-secondary">
                Fill out the form below and we&apos;ll respond as soon as
                possible.
              </p>

              <div className="mt-6">
                <ContactSupportForm />
              </div>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
