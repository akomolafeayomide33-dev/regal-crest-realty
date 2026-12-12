import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn, ImageReveal } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export function CompanyIntroSection() {
  return (
    <section
      id="introduction"
      className="bg-ivory py-24 sm:py-32 lg:py-36 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Asymmetrical Editorial Image */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <ImageReveal className="relative">
              <div className="relative aspect-[4/5] w-full bg-ivory-warm">
                <Image
                  src="/images/philosophy-interior.jpg"
                  alt="Sunlit contemporary luxury residence interior with warm travertine stone and timber detailing"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-xs font-sans text-slate">
                <span className="tracking-[0.12em] uppercase">
                  Beyond The Property
                </span>
                <span className="h-[1px] flex-1 mx-4 bg-navy/15" />
                <span className="font-serif italic text-sm text-navy">
                  Considered perspective
                </span>
              </div>
            </ImageReveal>
          </div>

          {/* Editorial Narrative */}
          <div className="lg:col-span-6 lg:col-start-7 order-1 lg:order-2">
            <FadeIn>
              <SectionEyebrow className="mb-6">Who We Are</SectionEyebrow>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3.15rem] font-normal leading-[1.12] text-navy">
                Property is more than a transaction. It is a decision that
                deserves clarity.
              </h2>

              <div className="mt-8 space-y-5 font-sans text-[0.98rem] sm:text-base leading-[1.82] text-charcoal/85">
                <p>
                  Every property decision carries significance. Whether
                  acquiring a property, exploring an investment opportunity or
                  navigating a sale, having the right perspective matters.
                </p>
                <p>
                  Regal Crest Realty approaches real estate with a commitment to
                  clarity, thoughtful guidance and professional service. We
                  believe clients should be able to make property decisions with
                  a better understanding of the opportunities before them.
                </p>
              </div>

              <div className="mt-10 pt-8 border-t border-navy/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="font-serif text-xl text-navy">
                    Disciplined Advisory
                  </p>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-slate">
                    Focused on clear communication, property context, and sound
                    judgement.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-xl text-navy">
                    Client Discretion
                  </p>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-slate">
                    Structured engagement suited to private buyers, corporate
                    clients, investors, and landowners.
                  </p>
                </div>
              </div>

              <div className="mt-10">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-navy hover:text-gold-dark transition-colors"
                >
                  <span>Discover Our Philosophy</span>
                  <span className="inline-flex items-center justify-center w-9 h-9 border border-navy/25 group-hover:border-gold group-hover:bg-navy group-hover:text-white transition-all duration-300">
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
