import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  buildWhatsAppUrl,
  isWhatsAppConfigured,
  siteConfig,
} from "@/config/siteConfig";
import { servicesData } from "@/data/content";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SocialIcon } from "@/components/ui/SocialIcons";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl();
  const hasWhatsApp = isWhatsAppConfigured();

  return (
    <footer className="bg-navy-deep text-white border-t border-white/10">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 pt-20 pb-12">
        {/* Top Row: Identity + 3 Structured Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <BrandLogo variant="light" size="footer" />
            <p className="font-serif italic text-xl text-gold/95">
              {siteConfig.company.tagline}
            </p>
            <p className="font-sans text-sm leading-relaxed text-white/70 max-w-sm">
              {siteConfig.company.description}
            </p>
            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 border border-gold/50 px-5 py-2.5 text-xs font-sans font-medium uppercase tracking-[0.14em] text-white hover:bg-gold hover:text-navy-deep hover:border-gold transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4 text-gold group-hover:text-navy-deep transition-colors" />
                <span>WhatsApp Consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 lg:col-start-6 space-y-5">
            <h3 className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">
              Navigation
            </h3>
            <ul className="space-y-3">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-sans text-sm text-white/75 hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">
              Services
            </h3>
            <ul className="space-y-3">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="font-sans text-sm text-white/75 hover:text-white transition-colors duration-200"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">
              Contact
            </h3>
            <ul className="space-y-3.5 text-sm font-sans text-white/75">
              <li className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {hasWhatsApp
                    ? siteConfig.contact.whatsappDisplay ||
                      `+${siteConfig.contact.whatsappNumber}`
                    : siteConfig.contact.whatsappDisplayPlaceholder}
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                {siteConfig.contact.telephone ? (
                  <a
                    href={`tel:${siteConfig.contact.telephone.replace(/\s+/g, "")}`}
                    className="hover:text-white transition-colors"
                  >
                    {siteConfig.contact.telephone}
                  </a>
                ) : (
                  <span className="text-white/50">
                    {siteConfig.contact.telephoneDisplayPlaceholder}
                  </span>
                )}
              </li>

              {siteConfig.contact.email && (
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
              )}

              {siteConfig.contact.officeAddress && (
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>{siteConfig.contact.officeAddress}</span>
                </li>
              )}
            </ul>

            {/* Verified Social Links */}
            {siteConfig.socialLinks.length > 0 && (
              <div className="pt-4 border-t border-white/10 space-y-3">
                <p className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/55">
                  Follow @regalcrestrealty
                </p>
                <div className="flex items-center gap-3">
                  {siteConfig.socialLinks.map((social) => (
                    <a
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Regal Crest Realty on ${social.label} (${social.handle})`}
                      title={`${social.label} — ${social.handle}`}
                      className="inline-flex items-center justify-center w-9 h-9 border border-white/20 text-white/80 hover:border-gold hover:text-gold transition-colors"
                    >
                      <SocialIcon platform={social.platform} className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Legal & Privacy Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-sans text-white/55">
          <p>
            &copy; {currentYear} {siteConfig.company.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy"
              className="hover:text-white transition-colors"
            >
              Privacy Information
            </Link>
            <span className="text-white/25" aria-hidden="true">
              &middot;
            </span>
            <span>{siteConfig.company.country}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
