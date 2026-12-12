"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { approachStages } from "@/data/content";
import { FadeIn } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export function ApproachSection() {
  const [selectedStage, setSelectedStage] = useState(0);
  const current = approachStages[selectedStage];

  return (
    <section className="bg-navy text-white py-24 sm:py-32 lg:py-36 relative overflow-hidden">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <FadeIn className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 border-b border-white/12">
          <div className="lg:col-span-6">
            <SectionEyebrow tone="light" className="mb-5">
              Our Approach
            </SectionEyebrow>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3.5rem] font-normal leading-[1.08] text-white">
              Clarity at every stage.
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="font-sans text-sm sm:text-base leading-[1.8] text-white/75 max-w-xl lg:ml-auto">
              Real estate decisions benefit from structure. Our four-stage
              process ensures that every client engagement moves forward with
              deliberate understanding, careful review, and composed execution.
            </p>
          </div>
        </FadeIn>

        {/* Interactive Process Sequence Bar */}
        <div
          role="tablist"
          aria-label="Regal Crest Realty four-stage approach"
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-white/12 divide-x divide-y lg:divide-y-0 divide-white/12"
        >
          {approachStages.map((stage, index) => {
            const isSelected = index === selectedStage;
            return (
              <button
                key={stage.number}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedStage(index)}
                className={`relative text-left p-6 sm:p-7 transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "bg-white/[0.08]"
                    : "bg-transparent hover:bg-white/[0.04]"
                }`}
              >
                <span
                  className={`block font-sans text-xs font-semibold tracking-[0.22em] transition-colors ${
                    isSelected ? "text-gold" : "text-white/45"
                  }`}
                >
                  STAGE {stage.number}
                </span>
                <span
                  className={`mt-2 block font-serif text-2xl sm:text-[1.75rem] transition-colors ${
                    isSelected ? "text-white" : "text-white/65"
                  }`}
                >
                  {stage.title}
                </span>
                <span
                  className={`mt-1 block font-sans text-xs transition-colors ${
                    isSelected ? "text-white/75" : "text-white/45"
                  }`}
                >
                  {stage.subtitle}
                </span>
                {isSelected && (
                  <motion.span
                    layoutId="approach-active-bar"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-gold"
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Stage Deep View + Architectural Detail Visual */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.number}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-7"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-5xl sm:text-6xl text-gold/90 leading-none">
                    {current.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-3xl sm:text-4xl text-white">
                      {current.title}
                    </h3>
                    <p className="font-sans text-xs uppercase tracking-[0.2em] text-gold mt-1">
                      {current.subtitle}
                    </p>
                  </div>
                </div>

                <p className="font-sans text-base sm:text-lg leading-[1.82] text-white/82 max-w-2xl">
                  {current.description}
                </p>

                <div className="pt-4 border-t border-white/12">
                  <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-white/55 mb-4">
                    Key Focus At This Stage
                  </p>
                  <ul className="space-y-3">
                    {current.focusPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 font-sans text-sm sm:text-[0.95rem] text-white/80"
                      >
                        <span className="mt-1 inline-flex items-center justify-center w-4 h-4 rounded-full border border-gold/60 text-gold shrink-0">
                          <Check className="w-2.5 h-2.5" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] max-h-[470px] w-full overflow-hidden border border-white/12 bg-navy-deep">
              <Image
                src="/images/approach-detail.jpg"
                alt="Architectural stone and bronze structural detail representing precision and clarity"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center opacity-90"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs font-sans text-white/75">
                <span className="uppercase tracking-[0.18em]">
                  Structured Process
                </span>
                <span className="text-gold">
                  {current.number} / 0{approachStages.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
