"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/siteConfig";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isSolid = scrolled || mobileOpen;
  const whatsappHref = buildWhatsAppUrl();

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out ${
          isSolid
            ? "bg-white/97 backdrop-blur-md border-b border-navy/10 py-3.5 shadow-[0_8px_30px_rgba(16,40,63,0.06)]"
            : "bg-gradient-to-b from-navy-deep/75 via-navy-deep/35 to-transparent py-5 sm:py-6"
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 flex items-center justify-between gap-8">
          <BrandLogo variant={isSolid ? "dark" : "light"} />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-9"
          >
            {siteConfig.navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1.5 font-sans text-[0.82rem] font-medium tracking-[0.06em] transition-colors duration-300 ${
                    isSolid
                      ? isActive
                        ? "text-navy"
                        : "text-charcoal/75 hover:text-navy"
                      : isActive
                        ? "text-white"
                        : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-gold transition-all duration-300 ${
                      isActive ? "w-full opacity-100" : "w-0 opacity-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`group inline-flex items-center gap-2 px-5 py-2.5 text-[0.78rem] font-sans font-medium tracking-[0.1em] uppercase transition-all duration-300 border ${
                isSolid
                  ? "bg-navy text-white border-navy hover:bg-navy-deep"
                  : "bg-white/10 text-white border-white/35 backdrop-blur-sm hover:bg-white hover:text-navy hover:border-white"
              }`}
            >
              <span>Speak With Us</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact Regal Crest Realty on WhatsApp"
              className={`inline-flex items-center justify-center w-10 h-10 border transition-colors duration-300 ${
                isSolid
                  ? "border-navy/20 text-navy hover:bg-navy hover:text-white"
                  : "border-white/35 text-white hover:bg-white hover:text-navy"
              }`}
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open navigation menu"}
              className={`inline-flex items-center justify-center w-10 h-10 border transition-colors duration-300 cursor-pointer ${
                isSolid
                  ? "border-navy/20 text-navy hover:bg-ivory"
                  : "border-white/35 text-white hover:bg-white/10"
              }`}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden bg-white pt-24 pb-10 px-6 sm:px-10 flex flex-col justify-between overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="mt-4">
              <ul className="divide-y divide-navy/10 border-t border-b border-navy/10">
                {siteConfig.navigation.map((item, idx) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.3 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between py-5 group"
                      >
                        <span
                          className={`font-serif text-3xl font-medium transition-colors ${
                            isActive
                              ? "text-navy"
                              : "text-charcoal/80 group-hover:text-navy"
                          }`}
                        >
                          {item.label}
                        </span>
                        <span
                          className={`text-xs font-sans uppercase tracking-[0.2em] ${
                            isActive ? "text-gold-dark" : "text-slate/50"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-10 pt-6 border-t border-navy/10 space-y-5">
              <p className="font-serif italic text-lg text-navy">
                {siteConfig.company.tagline}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-navy text-white px-6 py-3.5 text-xs font-sans font-medium uppercase tracking-[0.14em]"
                >
                  <MessageCircle className="w-4 h-4 text-gold" />
                  <span>Speak With Us on WhatsApp</span>
                </a>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 border border-navy/25 text-navy px-6 py-3.5 text-xs font-sans font-medium uppercase tracking-[0.14em]"
                >
                  <span>Enquiry Form</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
