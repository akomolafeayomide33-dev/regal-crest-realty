import Image from "next/image";
import { FadeIn } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  image = "/images/cta-waterfront.jpg",
  imageAlt = "Contemporary architectural skyline at dusk",
}: PageHeroProps) {
  return (
    <section className="relative bg-navy pt-36 pb-20 sm:pt-44 sm:pb-28 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-navy-deep/85 via-navy/80 to-navy"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <FadeIn className="max-w-3xl">
          <SectionEyebrow tone="light" className="mb-6">
            {eyebrow}
          </SectionEyebrow>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[4rem] font-normal leading-[1.08] text-white">
            {title}
          </h1>
          <p className="mt-6 font-sans text-base sm:text-lg leading-relaxed text-white/78 max-w-2xl">
            {description}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
