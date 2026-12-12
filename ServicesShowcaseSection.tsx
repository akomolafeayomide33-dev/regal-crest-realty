"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/siteConfig";
import { servicesData } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export function ServicesShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = servicesData[activeIndex];

  return (
    <section className="bg-white py-24 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        {/* Editorial Section Header */}
        <FadeIn className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 border-b border-navy/12">
          <div className="lg:col-span-7">
            <SectionEyebrow className="mb-5">Our Services</SectionEyebrow>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3.35rem] font-normal leading-[1.1] text-navy">
              Four disciplines built around informed property decisions.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right flex flex-col lg:items-end justify-between gap-5">
            <p className="font-sans text-sm sm:text-[0.95rem] leading-relaxed text-slate max-w-md lg:text-right">
              Whether acquiring, divesting, or assessing an opportunity, our
              mandates are structured to bring perspective to every decision.
            </p>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-navy hover:text-gold-dark transition-colors"
            >
              <span>View Full Service Scope</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </FadeIn>

        {/* Desktop Interactive Editorial Split */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-14 pt-14 items-start">
          {/* Interactive List */}
          <div className="lg:col-span-6 divide-y divide-navy/12 border-b border-navy/12">
            {servicesData.map((service, index) => {
              const isActive = index === activeIndex;

              return (
                <div key={service.id} className="py-7 first:pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    aria-expanded={isActive}
                    className="w-full text-left flex items-start justify-between gap-6 group cursor-pointer"
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-sans text-xs font-semibold tracking-[0.2em] transition-colors duration-300 ${
                          isActive ? "text-gold-dark" : "text-slate/60"
                        }`}
                      >
                        {service.number}
                      </span>
                      <h3
                        className={`font-serif text-[1.95rem] leading-tight transition-colors duration-300 ${
                          isActive
                            ? "text-navy"
                            : "text-charcoal/55 group-hover:text-navy"
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>

                    <span
                      className={`mt-2 inline-flex items-center justify-center w-8 h-8 border transition-all duration-300 shrink-0 ${
                        isActive
                          ? "border-navy bg-navy text-white"
                          : "border-navy/15 text-navy/45 group-hover:border-navy/40 group-hover:text-navy"
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pl-10 pr-4 pt-4 space-y-5">
                          <p className="font-sans text-[0.95rem] leading-[1.78] text-charcoal/80">
                            {service.shortDescription}{" "}
                            {service.fullDescription[0]}
                          </p>
                          <div className="flex flex-wrap items-center gap-6 pt-1">
                            <a
                              href={buildWhatsAppUrl(service.whatsappPrompt)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-navy border-b border-gold pb-1 hover:text-gold-dark transition-colors"
                            >
                              <span>Discuss This Service</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                            <Link
                              href={`/services#${service.id}`}
                              className="inline-flex items-center gap-1.5 font-sans text-xs font-medium uppercase tracking-[0.15em] text-slate hover:text-navy transition-colors"
                            >
                              <span>Service Overview</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Synchronized Editorial Image Frame */}
          <div className="lg:col-span-6 sticky top-28">
            <div className="relative aspect-[4/3] w-full bg-ivory overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeService.image}
                    alt={activeService.imageAlt}
                    fill
                    sizes="50vw"
                    className="object-cover object-center"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy-deep/75 via-navy-deep/15 to-transparent"
                    aria-hidden="true"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute inset-x-0 bottom-0 p-8 z-10 flex items-end justify-between gap-6">
                <div>
                  <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">
                    Service {activeService.number}
                  </p>
                  <p className="mt-1 font-serif text-2xl text-white">
                    {activeService.editorialHeadline}
                  </p>
                </div>
                <Link
                  href={`/services#${activeService.id}`}
                  aria-label={`Explore ${activeService.title}`}
                  className="shrink-0 inline-flex items-center justify-center w-11 h-11 bg-white/95 text-navy hover:bg-gold hover:text-navy-deep transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Varied Editorial Stack */}
        <div className="lg:hidden mt-12 space-y-12">
          {servicesData.map((service) => (
            <FadeIn
              key={service.id}
              className="border-b border-navy/12 pb-10 last:border-b-0"
            >
              <div className="relative aspect-[16/10] w-full bg-ivory overflow-hidden mb-6">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-sans text-xs font-semibold tracking-[0.2em] text-gold-dark">
                  {service.number}
                </span>
                <span className="h-[1px] w-6 bg-navy/20" />
                <span className="font-sans text-[0.7rem] uppercase tracking-[0.16em] text-slate">
                  Core Service
                </span>
              </div>
              <h3 className="font-serif text-3xl text-navy">{service.title}</h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-charcoal/80">
                {service.shortDescription}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Button
                  href={buildWhatsAppUrl(service.whatsappPrompt)}
                  external
                  variant="outline-dark"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Button>
                <Link
                  href={`/services#${service.id}`}
                  className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-navy hover:text-gold-dark"
                >
                  Details &rarr;
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
