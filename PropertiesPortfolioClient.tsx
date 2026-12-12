"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Building2,
  MessageCircle,
  Play,
  ShieldCheck,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/config/siteConfig";
import {
  portfolioCategoryPreviews,
  verifiedProperties,
  type PropertyCategory,
  type PropertyOpportunity,
} from "@/data/properties";
import { FeaturedPropertySpotlight } from "@/components/properties/FeaturedPropertySpotlight";
import { PropertyVideoModal } from "@/components/properties/PropertyVideoModal";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

const CATEGORIES: Array<"All" | PropertyCategory> = [
  "All",
  "Land & Development",
  "Residential",
  "Commercial",
  "Investment",
];

export function PropertiesPortfolioClient() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | PropertyCategory
  >("All");
  const [activeVideoProperty, setActiveVideoProperty] =
    useState<PropertyOpportunity | null>(null);

  const filteredVerified =
    activeCategory === "All"
      ? verifiedProperties
      : verifiedProperties.filter((p) => p.category === activeCategory);

  const hasVerifiedListings = verifiedProperties.length > 0;

  return (
    <section className="bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        {/* Category Filter Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-10 border-b border-navy/12">
          <div
            role="tablist"
            aria-label="Filter property categories"
            className="flex flex-wrap items-center gap-2.5"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-xs font-sans font-medium uppercase tracking-[0.14em] transition-all duration-200 border cursor-pointer ${
                    isSelected
                      ? "bg-navy text-white border-navy"
                      : "bg-white text-charcoal/80 border-navy/15 hover:border-navy/40 hover:text-navy"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="font-sans text-xs uppercase tracking-[0.16em] text-slate">
            {hasVerifiedListings
              ? `${filteredVerified.length} Verified ${
                  filteredVerified.length === 1
                    ? "Opportunity"
                    : "Opportunities"
                }`
              : "Verified Portfolio · Curating Listings"}
          </p>
        </div>

        {hasVerifiedListings ? (
          filteredVerified.length === 1 ? (
            /* Single Verified Listing Matching Filter — Full Editorial Spotlight */
            <div className="mt-12 space-y-10">
              <FeaturedPropertySpotlight property={filteredVerified[0]} />

              {/* Private Mandate Strip */}
              <div className="bg-white border border-navy/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    Private Property Sourcing
                  </p>
                  <p className="mt-1.5 font-sans text-sm sm:text-[0.94rem] leading-relaxed text-slate">
                    Regal Crest Realty publishes only verified opportunities. If
                    you have a specific residential, commercial, or land
                    requirement not yet listed here, speak directly with our
                    team.
                  </p>
                </div>
                <Button
                  href={buildWhatsAppUrl(
                    "Hello Regal Crest Realty, I would like to discuss a specific property requirement."
                  )}
                  external
                  variant="outline-dark"
                  className="shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Share A Requirement</span>
                </Button>
              </div>
            </div>
          ) : filteredVerified.length > 1 ? (
            /* Multiple Verified Listings — Editorial Grid with Video Support */
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVerified.map((property) => (
                <article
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
                    {property.videoSrc && (
                      <button
                        type="button"
                        onClick={() => setActiveVideoProperty(property)}
                        aria-label={`Play property video for ${property.title}`}
                        className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-navy/90 text-white px-3.5 py-2 text-[0.68rem] font-sans font-semibold uppercase tracking-[0.16em] border border-gold/60 hover:bg-gold hover:text-navy-deep transition-colors cursor-pointer"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Video Tour</span>
                      </button>
                    )}
                  </div>

                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[0.72rem] font-sans uppercase tracking-[0.15em] text-gold-dark">
                        <span>{property.category}</span>
                        <span className="text-slate">{property.reference}</span>
                      </div>
                      <h2 className="mt-2 font-serif text-2xl text-navy">
                        {property.title}
                      </h2>
                      <p className="mt-1 font-sans text-xs uppercase tracking-[0.12em] text-slate">
                        {property.location}
                      </p>

                      {(property.size || property.titleDocument) && (
                        <div className="mt-3.5 flex flex-wrap gap-2">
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

                      {property.highlights.length > 0 && (
                        <ul className="mt-5 pt-4 border-t border-navy/10 space-y-1.5 text-xs font-sans text-slate">
                          {property.highlights.map((item) => (
                            <li key={item}>&middot; {item}</li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 pt-5 border-t border-navy/10 flex items-center justify-between">
                      <span className="font-serif text-lg font-medium text-navy">
                        {property.price || "Upon Direct Enquiry"}
                      </span>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Regal Crest Realty, I would like to enquire about ${property.title} (Ref: ${property.reference}).`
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
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-14 bg-white border border-navy/12 p-10 sm:p-14 text-center max-w-2xl mx-auto">
              <h2 className="font-serif text-3xl text-navy">
                No verified listings currently published in {activeCategory}.
              </h2>
              <p className="mt-3 font-sans text-sm leading-relaxed text-slate">
                Share your requirement with our team and we will advise on
                suitable opportunities as they are verified.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Button
                  href={buildWhatsAppUrl(
                    `Hello Regal Crest Realty, I am enquiring regarding ${activeCategory} property opportunities.`
                  )}
                  external
                  variant="primary"
                >
                  <MessageCircle className="w-4 h-4 text-gold" />
                  <span>Discuss Your Requirement</span>
                </Button>
                <Button
                  type="button"
                  onClick={() => setActiveCategory("All")}
                  variant="outline-dark"
                >
                  <span>View All Verified Listings</span>
                </Button>
              </div>
            </div>
          )
        ) : (
          /* Fallback Demonstration Empty State */
          <div className="mt-12 space-y-14">
            <FadeIn className="bg-white border border-navy/12 p-8 sm:p-12 lg:p-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <SectionEyebrow>Verified Opportunities Only</SectionEyebrow>
                  <h2 className="font-serif text-3xl sm:text-4xl leading-[1.12] text-navy">
                    Curated listings are published only after verification.
                  </h2>
                  <p className="font-sans text-sm sm:text-base leading-[1.82] text-charcoal/85">
                    We do not populate our portfolio with unverified or
                    speculative property entries. Verified opportunities will be
                    published on this page as they are confirmed by Regal Crest
                    Realty.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-4">
                    <Button
                      href={buildWhatsAppUrl(
                        `Hello Regal Crest Realty, I would like to discuss a ${
                          activeCategory === "All" ? "property" : activeCategory
                        } requirement.`
                      )}
                      external
                      variant="primary"
                      size="lg"
                    >
                      <MessageCircle className="w-4 h-4 text-gold" />
                      <span>Speak With Us on WhatsApp</span>
                    </Button>
                    <Button href="/contact" variant="outline-dark" size="lg">
                      <span>Submit An Enquiry</span>
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-ivory p-7 sm:p-8 border border-navy/10 space-y-5">
                  <div className="flex items-center gap-3 text-navy">
                    <ShieldCheck className="w-5 h-5 text-gold-dark shrink-0" />
                    <h3 className="font-serif text-2xl">
                      Published Listing Standards
                    </h3>
                  </div>
                  <ul className="space-y-3 font-sans text-sm text-charcoal/80">
                    <li className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-dark" />
                      <span>Confirmed location, land size, and property category</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-dark" />
                      <span>Verified title and documentation details</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-dark" />
                      <span>Direct WhatsApp and advisory enquiry channel</span>
                    </li>
                  </ul>
                </div>
              </div>
            </FadeIn>

            <div>
              <div className="flex items-center gap-2.5 mb-7">
                <Building2 className="w-4 h-4 text-gold-dark" />
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-navy">
                  Portfolio Presentation Preview
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {portfolioCategoryPreviews.map((slot) => (
                  <div
                    key={slot.id}
                    className="bg-white border border-dashed border-navy/25 flex flex-col"
                  >
                    <div className="relative aspect-[4/3] bg-ivory-warm overflow-hidden">
                      <Image
                        src={slot.image}
                        alt={slot.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-center opacity-90"
                      />
                    </div>
                    <div className="p-6">
                      <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                        {slot.category}
                      </p>
                      <h4 className="mt-1.5 font-serif text-2xl text-navy">
                        {slot.placeholderTitle}
                      </h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {activeVideoProperty?.videoSrc && (
        <PropertyVideoModal
          isOpen={Boolean(activeVideoProperty)}
          onClose={() => setActiveVideoProperty(null)}
          title={activeVideoProperty.title}
          location={activeVideoProperty.location}
          videoSrc={activeVideoProperty.videoSrc}
          poster={activeVideoProperty.image}
        />
      )}
    </section>
  );
}
