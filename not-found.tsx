import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export default function NotFound() {
  return (
    <section className="bg-navy text-white min-h-[75vh] flex items-center pt-32 pb-24">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 w-full">
        <div className="max-w-xl">
          <SectionEyebrow tone="light" className="mb-6">
            Page Not Found
          </SectionEyebrow>
          <h1 className="font-serif text-5xl sm:text-6xl font-normal leading-tight text-white">
            This page is not available.
          </h1>
          <p className="mt-6 font-sans text-base leading-relaxed text-white/75">
            The link you followed may have moved or no longer exists. Return to
            the Regal Crest Realty homepage to continue exploring.
          </p>
          <div className="mt-9">
            <Button href="/" variant="gold" size="lg">
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Home</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
