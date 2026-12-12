import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/siteConfig";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

interface ClosingCtaProps {
  headline?: string;
  supportingCopy?: string;
  whatsappMessage?: string;
}

export function ClosingCta({
  headline = "Every significant property decision deserves clarity.",
  supportingCopy = "Start a conversation with Regal Crest Realty about your property needs.",
  whatsappMessage,
}: ClosingCtaProps) {
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  return (
    <section className="relative overflow-hidden bg-navy py-24 sm:py-32 lg:py-36">
      {/* Atmospheric Waterfront Architectural Backdrop */}
      <div className="absolute inset-0">
        <Image
          src="/images/cta-waterfront.jpg"
          alt="Twilight waterfront architectural panorama"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy/85 to-navy-deep/80"
          aria-hidden="true"
        />
      </div>

      {/* Subtle Architectural Accent Frame */}
      <div
        className="pointer-events-none absolute inset-x-6 sm:inset-x-10 lg:inset-x-14 top-8 bottom-8 border border-white/10"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <SectionEyebrow tone="light" className="justify-center mb-6">
              Begin A Conversation
            </SectionEyebrow>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.65rem] font-normal leading-[1.1] text-white">
              {headline}
            </h2>
            <p className="mt-6 font-sans text-base sm:text-lg leading-relaxed text-white/78 max-w-xl mx-auto">
              {supportingCopy}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button href={whatsappUrl} external variant="gold" size="lg">
                <MessageCircle className="w-4 h-4" />
                <span>Speak With Our Team</span>
              </Button>
              <Button href="/contact" variant="outline-light" size="lg">
                <span>Contact Details</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
