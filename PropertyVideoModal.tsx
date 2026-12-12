"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

interface PropertyVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  location: string;
  videoSrc: string;
  poster?: string;
}

export function PropertyVideoModal({
  isOpen,
  onClose,
  title,
  location,
  videoSrc,
  poster,
}: PropertyVideoModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Property video tour: ${title}`}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-navy-deep/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl bg-navy border border-white/15 overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-white/12">
              <div>
                <p className="font-sans text-[0.68rem] uppercase tracking-[0.2em] text-gold">
                  Property Video Tour
                </p>
                <h3 className="font-serif text-xl sm:text-2xl text-white">
                  {title}
                </h3>
                <p className="font-sans text-xs text-white/65">{location}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="inline-flex items-center justify-center w-10 h-10 border border-white/25 text-white hover:bg-white hover:text-navy transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative bg-black aspect-video w-full">
              <video
                src={videoSrc}
                poster={poster}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="w-full h-full object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
