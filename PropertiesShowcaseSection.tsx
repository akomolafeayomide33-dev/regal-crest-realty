import Image from "next/image";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/siteConfig";
import {
  portfolioCategoryPreviews,
  verifiedProperties,
} from "@/data/properties";
import { FeaturedPropertySpotlight } from "@/components/properties/FeaturedPropertySpotlight";
import { Button } from "@/components/ui/Button";
import { FadeIn, ImageReveal } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export function PropertiesShowcaseSection() {
  const hasVerifiedListings = verifiedProperties.length > 0;

  return (
    <section className="bg-ivory py-24 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <FadeIn className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-navy/12">
          <div className="lg:col-span-7">
            <SectionEyebrow className="mb-5">
              Selected Property Opportunities
            </SectionEyebrow>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3.35rem] font-normal leading-[1.1] text-navy">
              Explore property opportunities.
            </h2>
            <p className="mt-4 font-sans text-base leading-relaxed text-slate max-w-xl">
              Discover opportunities worth considering, presented with the
              information needed to take the next step.
            </p>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <Button href="/properties" variant="outline-dark">
              <span>View Properties</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </div>
        </FadeIn>

        {hasVerifiedListings ? (
          verifiedProperties.length === 1 ? (
            /* Single Featured Verified Listing — Full 12-Column Editorial Spotlight */
            <FadeIn className="mt-14">
              <FeaturedPropertySpotlight property={verifiedProperties[0]} />
            </FadeIn>
          ) : (
            /* Multi-Listing Editorial Grid */
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {verifiedProperties.slice(0, 3).map((property) => (
                <FadeIn
                  key={property.id}
                  className="group bg-white border border-navy/10 flex flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-ivory-warm">
                    <Image
                      src={property.image}
                      alt={property.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {property.status && (
                      <span className="absolute top-4 left-4 bg-navy text-white text-[0.68rem] font-sans uppercase tracking-[0.16em] px-3 py-1.5">
                        {property.status}
                      </span>
                    )}
                  </div>

                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[0.72rem] font-sans uppercase tracking-[0.15em] text-gold-dark">
                        <span>{property.category}</span>
                        <span className="text-slate">{property.reference}</span>
                      </div>
                      <h3 className="mt-2 font-serif text-2xl text-navy">
                        {property.title}
                      </h3>
                      <p className="mt-1 font-sans text-xs uppercase tracking-[0.12em] text-slate">
                        {property.location}
                      </p>
                      {(property.size || property.titleDocument) && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {property.size && (
                            <span className="bg-ivory px-2.5 py-1 text-[0.7rem] font-sans font-medium text-navy">
                              {property.size}
                            </span>
                          )}
                          {property.titleDocument && (
                            <span className="bg-ivory px-2.5 py-1 text-[0.7rem] font-sans font-medium text-navy">
                              {property.titleDocument}
                            </span>
                          )}
                        </div>
                      )}
                      <p className="mt-4 font-sans text-sm leading-relaxed text-charcoal/80">
                        {property.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-navy/10 flex items-center justify-between">
                      <span className="font-serif text-lg font-medium text-navy">
                        {property.price || "Upon Direct Enquiry"}
                      </span>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Regal Crest Realty, I would like information regarding ${property.title} (Ref: ${property.reference}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:text-gold-dark transition-colors"
                      >
                        <span>Enquire</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          )
        ) : (
          /* Refined, Clearly Labelled Demonstration State (Zero Fabricated Listings) */
          <div className="mt-12 space-y-10">
            <FadeIn className="bg-white border border-navy/12 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4 max-w-2xl">
                <span className="mt-0.5 inline-flex items-center justify-center w-9 h-9 bg-ivory text-navy shrink-0">
                  <Info className="w-4 h-4 text-gold-dark" />
                </span>
                <div>
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    Verified Portfolio Standard
                  </p>
                  <p className="mt-1.5 font-sans text-sm sm:text-[0.94rem] leading-relaxed text-charcoal/85">
                    Regal Crest Realty publishes only verified property
                    opportunities. If you have an active requirement, our team
                    is available for a direct private discussion.
                  </p>
                </div>
              </div>
              <div className="shrink-0">
                <Button
                  href={buildWhatsAppUrl(
                    "Hello Regal Crest Realty, I would like to discuss my property requirements directly."
                  )}
                  external
                  variant="primary"
                >
                  <span>Share A Requirement</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {portfolioCategoryPreviews.map((slot, index) => (
                <ImageReveal
                  key={slot.id}
                  delay={0.08 * index}
                  className="bg-white border border-navy/10 flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-ivory-warm overflow-hidden">
                    <Image
                      src={slot.image}
                      alt={slot.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-navy-deep/75 via-navy-deep/15 to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute top-4 left-4 bg-white/95 text-navy text-[0.65rem] font-sans font-semibold uppercase tracking-[0.16em] px-3 py-1.5">
                      Sample Layout &middot; Placeholder
                    </span>
                    <div className="absolute bottom-4 left-5 right-5">
                      <p className="font-sans text-[0.68rem] uppercase tracking-[0.2em] text-gold">
                        Category
                      </p>
                      <p className="font-serif text-2xl text-white">
                        {slot.category}
                      </p>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-xl text-navy">
                        {slot.placeholderTitle}
                      </h3>
                      <p className="mt-2 font-sans text-sm leading-relaxed text-slate">
                        {slot.placeholderNote}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-navy/10">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Regal Crest Realty, I would like to enquire about ${slot.category} property opportunities.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-navy hover:text-gold-dark transition-colors"
                      >
                        <span>Enquire About {slot.category}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </ImageReveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
