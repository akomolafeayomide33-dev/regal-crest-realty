"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Expand,
  FileCheck2,
  MapPin,
  Maximize2,
  MessageCircle,
  Play,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/config/siteConfig";
import type { PropertyOpportunity } from "@/data/properties";
import { Button } from "@/components/ui/Button";
import { PropertyVideoModal } from "@/components/properties/PropertyVideoModal";

interface FeaturedPropertySpotlightProps {
  property: PropertyOpportunity;
}

/**
 * Editorial 12-column featured showcase for presenting a verified landholding
 * or property opportunity with lazy-loaded inline video playback and full-size
 * cinema modal controls.
 */
export function FeaturedPropertySpotlight({
  property,
}: FeaturedPropertySpotlightProps) {
  const [inlinePlaying, setInlinePlaying] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    `Hello Regal Crest Realty, I would like full details regarding ${property.title} (Ref: ${property.reference}).`
  );

  return (
    <>
      <article className="bg-white border border-navy/12 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Visual / Video Stage (7 cols) */}
          <div className="lg:col-span-7 relative min-h-[320px] sm:min-h-[440px] lg:min-h-[560px] bg-navy-deep overflow-hidden group">
            {property.videoSrc && inlinePlaying ? (
              <div className="absolute inset-0 bg-black flex items-center justify-center">
                <video
                  src={property.videoSrc}
                  poster={property.image}
                  controls
                  autoPlay
                  playsInline
                  preload="auto"
                  className="w-full h-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => {
                    setInlinePlaying(false);
                    setModalOpen(true);
                  }}
                  aria-label="Open full-screen video tour modal"
                  className="absolute top-4 right-4 z-20 inline-flex items-center gap-2 bg-navy/85 backdrop-blur-sm text-white border border-white/25 px-3.5 py-2 text-[0.68rem] font-sans font-semibold uppercase tracking-[0.16em] hover:bg-gold hover:text-navy-deep hover:border-gold transition-colors cursor-pointer"
                >
                  <Expand className="w-3.5 h-3.5" />
                  <span>Expand</span>
                </button>
              </div>
            ) : (
              <>
                <Image
                  src={property.image}
                  alt={property.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/25 to-navy-deep/25"
                  aria-hidden="true"
                />

                {property.videoSrc && (
                  <button
                    type="button"
                    onClick={() => setInlinePlaying(true)}
                    aria-label={`Play property video tour for ${property.title}`}
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 cursor-pointer focus-visible:outline-none"
                  >
                    <span className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-navy/85 backdrop-blur-md border border-gold text-gold shadow-[0_12px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group-hover:scale-105 group-hover:bg-gold group-hover:text-navy-deep">
                      <Play className="w-7 h-7 fill-current ml-1" />
                    </span>
                    <span className="bg-navy-deep/80 backdrop-blur-sm border border-white/20 px-4 py-1.5 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white">
                      Play Property Video Tour
                    </span>
                  </button>
                )}

                {/* Top Badges */}
                <div className="absolute top-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2 z-10 pointer-events-none">
                  <div className="flex flex-wrap items-center gap-2">
                    {property.status && (
                      <span className="bg-navy text-white text-[0.68rem] font-sans font-semibold uppercase tracking-[0.18em] px-3.5 py-1.5">
                        {property.status}
                      </span>
                    )}
                    <span className="bg-white/95 text-navy text-[0.68rem] font-sans font-semibold uppercase tracking-[0.16em] px-3.5 py-1.5">
                      {property.category}
                    </span>
                  </div>
                  <span className="bg-navy-deep/80 text-gold text-[0.68rem] font-sans font-semibold uppercase tracking-[0.18em] px-3 py-1.5 backdrop-blur-sm">
                    Ref: {property.reference}
                  </span>
                </div>

                {/* Bottom Key Specs Ribbon */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 z-10 flex flex-wrap items-center justify-between gap-4 text-white bg-gradient-to-t from-navy-deep/95 to-transparent pointer-events-none">
                  <div className="flex flex-wrap items-center gap-6">
                    {property.size && (
                      <div className="flex items-center gap-2.5">
                        <Maximize2 className="w-4 h-4 text-gold shrink-0" />
                        <div>
                          <p className="font-sans text-[0.64rem] uppercase tracking-[0.18em] text-white/65">
                            Land Area
                          </p>
                          <p className="font-sans text-sm font-medium">
                            {property.size}
                          </p>
                        </div>
                      </div>
                    )}

                    {property.titleDocument && (
                      <div className="flex items-center gap-2.5">
                        <FileCheck2 className="w-4 h-4 text-gold shrink-0" />
                        <div>
                          <p className="font-sans text-[0.64rem] uppercase tracking-[0.18em] text-white/65">
                            Title
                          </p>
                          <p className="font-sans text-sm font-medium">
                            {property.titleDocument}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Editorial Dossier Column (5 cols) */}
          <div className="lg:col-span-5 p-7 sm:p-10 lg:p-11 flex flex-col justify-between gap-7">
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-[0.15em] text-gold-dark">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{property.location}</span>
              </div>

              <h3 className="font-serif text-3xl sm:text-[2.15rem] leading-[1.12] text-navy">
                {property.title}
              </h3>

              <div className="space-y-3.5 font-sans text-sm sm:text-[0.94rem] leading-[1.78] text-charcoal/85">
                {property.fullDescription.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {property.idealFor && (
                <div className="pt-4 border-t border-navy/10">
                  <p className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    Ideal For
                  </p>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-slate">
                    {property.idealFor}
                  </p>
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-navy/12 space-y-5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-slate">
                  Pricing
                </span>
                <span className="font-serif text-xl text-navy">
                  {property.price || "Upon Direct Enquiry"}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  href={whatsappHref}
                  external
                  variant="primary"
                  className="flex-1"
                >
                  <MessageCircle className="w-4 h-4 text-gold" />
                  <span>Enquire on WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Button>
                {property.videoSrc && (
                  <Button
                    type="button"
                    onClick={() => {
                      setInlinePlaying(false);
                      setModalOpen(true);
                    }}
                    variant="outline-dark"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Watch Video</span>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>

      {property.videoSrc && (
        <PropertyVideoModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={property.title}
          location={property.location}
          videoSrc={property.videoSrc}
          poster={property.image}
        />
      )}
    </>
  );
}
