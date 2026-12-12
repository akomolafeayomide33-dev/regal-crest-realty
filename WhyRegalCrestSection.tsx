import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { guidingPrinciples } from "@/data/content";
import { FadeIn } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export function WhyRegalCrestSection() {
  return (
    <section className="bg-white py-24 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Sticky Editorial Anchor */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <FadeIn>
              <SectionEyebrow className="mb-5">
                Why Regal Crest
              </SectionEyebrow>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3.35rem] font-normal leading-[1.1] text-navy">
                A clearer way to approach property.
              </h2>
              <p className="mt-6 font-sans text-base leading-[1.82] text-charcoal/80 max-w-md">
                Clients come to Regal Crest Realty because they value composed
                guidance, straightforward communication, and a serious approach
                to significant property decisions.
              </p>

              <div className="mt-8 p-6 bg-ivory border-l-2 border-gold max-w-md">
                <p className="font-serif italic text-xl leading-snug text-navy">
                  &ldquo;Sound real estate decisions begin with clear
                  information and the discipline to evaluate it properly.&rdquo;
                </p>
              </div>

              <div className="mt-9">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-navy hover:text-gold-dark transition-colors"
                >
                  <span>About Our Standards</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </FadeIn>
          </div>

          {/* Right Principles Column */}
          <div className="lg:col-span-7 divide-y divide-navy/12 border-t border-b border-navy/12">
            {guidingPrinciples.map((principle, index) => (
              <FadeIn
                key={principle.number}
                delay={0.05 * index}
                className="py-8 sm:py-9 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-baseline group"
              >
                <div className="sm:col-span-2">
                  <span className="font-sans text-xs font-semibold tracking-[0.22em] text-gold-dark">
                    {principle.number}
                  </span>
                </div>
                <div className="sm:col-span-10">
                  <h3 className="font-serif text-2xl sm:text-[1.75rem] text-navy group-hover:text-navy-soft transition-colors">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-sm sm:text-[0.95rem] leading-[1.78] text-slate max-w-xl">
                    {principle.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
