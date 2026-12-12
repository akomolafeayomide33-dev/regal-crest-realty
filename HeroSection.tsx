"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/siteConfig";
import { Button } from "@/components/ui/Button";

const HERO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section className="relative min-h-[94vh] lg:min-h-screen w-full flex flex-col justify-between bg-navy-deep overflow-hidden">
      {/* Cinematic Architectural Backdrop */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0.75 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.25, ease: HERO_EASE }}
        className="absolute inset-0"
      >
        <Image
          src="/images/hero-architecture.jpg"
          alt="Contemporary luxury residence illuminated at twilight over a serene reflecting pool"
          fill
          priority
          quality={92}
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Directional Legibility Scrim — protects copy while preserving architectural glow */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy/60 to-navy-deep/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-transparent to-navy-deep/45"
        aria-hidden="true"
      />

      {/* Main Hero Copy Container */}
      <div className="relative z-10 flex-1 flex items-center pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto w-full max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl lg:max-w-[740px]">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: HERO_EASE }}
              className="inline-flex items-center gap-3 mb-7"
            >
              <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
              <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-gold">
                {siteConfig.company.tagline}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.22, ease: HERO_EASE }}
              className="font-serif text-[2.85rem] sm:text-[4rem] lg:text-[5rem] font-normal leading-[1.04] text-white"
            >
              A different perspective{" "}
              <span className="block sm:inline">on property.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.36, ease: HERO_EASE }}
              className="mt-7 font-sans text-base sm:text-lg leading-[1.75] text-white/84 max-w-xl"
            >
              Property decisions deserve more than a transaction. At Regal Crest
              Realty, we bring clarity, perspective and confidence to every step
              of the property journey.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.48, ease: HERO_EASE }}
              className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <Button href="/services" variant="gold" size="lg">
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              <Button href={whatsappUrl} external variant="outline-light" size="lg">
                <MessageCircle className="w-4 h-4" />
                <span>Speak With Us</span>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Foundation Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.65, ease: HERO_EASE }}
        className="relative z-10 border-t border-white/15 bg-navy-deep/45 backdrop-blur-sm"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 py-5 flex items-center justify-between gap-6">
          <div className="hidden md:flex items-center gap-7 text-[0.73rem] font-sans tracking-[0.14em] uppercase text-white/70">
            <span>Property Acquisition</span>
            <span className="h-3 w-[1px] bg-white/25" aria-hidden="true" />
            <span>Real Estate Advisory</span>
            <span className="h-3 w-[1px] bg-white/25" aria-hidden="true" />
            <span>Sales &amp; Marketing</span>
            <span className="h-3 w-[1px] bg-white/25" aria-hidden="true" />
            <span>Investment Assessment</span>
          </div>

          <div className="md:hidden font-sans text-[0.7rem] tracking-[0.18em] uppercase text-white/70">
            Regal Crest Realty &middot; Nigeria
          </div>

          <a
            href="#introduction"
            className="group inline-flex items-center gap-2.5 text-[0.72rem] font-sans font-medium uppercase tracking-[0.18em] text-white/75 hover:text-gold transition-colors"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5 text-gold transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
