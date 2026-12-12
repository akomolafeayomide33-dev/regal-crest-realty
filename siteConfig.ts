/**
 * REGAL CREST REALTY — CENTRAL SITE CONFIGURATION
 * ============================================================================
 * Update all verified company assets, contact details, domain, and form
 * endpoints in this single file. Every field below reflects verified company
 * details supplied directly by Regal Crest Realty.
 */

export interface SocialLink {
  platform: "facebook" | "instagram" | "tiktok" | "linkedin";
  label: string;
  handle: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  company: {
    name: string;
    shortName: string;
    tagline: string;
    description: string;
    country: string;
    domain: string;
  };
  brand: {
    hasOfficialLogo: boolean;
    logoLightSrc: string;
    logoDarkSrc: string;
    logoAlt: string;
  };
  contact: {
    whatsappNumber: string;
    whatsappDisplay: string;
    whatsappDisplayPlaceholder: string;
    defaultWhatsAppMessage: string;
    telephone: string;
    telephoneDisplayPlaceholder: string;
    email: string;
    emailDisplayPlaceholder: string;
    officeAddress: string;
    officeAddressDisplayPlaceholder: string;
    enquiryFormEndpoint: string;
  };
  socialLinks: SocialLink[];
  navigation: NavItem[];
}

export const siteConfig: SiteConfig = {
  company: {
    name: "Regal Crest Realty",
    shortName: "Regal Crest",
    tagline: "Property decisions, made with clarity.",
    description:
      "A Nigerian real estate company focused on property acquisition, advisory, sales and marketing, and investment opportunity assessment.",
    country: "Nigeria",
    // TODO: Confirm official domain before setting canonical URL
    domain: "",
  },

  /**
   * OFFICIAL LOGO CONFIGURATION
   * --------------------------------------------------------------------------
   * Once the official Regal Crest Realty logo files are placed in /public/brand/,
   * set `hasOfficialLogo: true` and verify the filenames below.
   * Until then, the site renders a clean temporary typographic brand treatment.
   */
  brand: {
    hasOfficialLogo: true,
    logoLightSrc: "/brand/regal-crest-logo-light.png",
    logoDarkSrc: "/brand/regal-crest-logo-dark.png",
    logoAlt: "Regal Crest Realty",
  },

  /**
   * VERIFIED CONTACT CHANNELS
   * --------------------------------------------------------------------------
   * Verified WhatsApp & Telephone supplied directly by Regal Crest Realty.
   */
  contact: {
    whatsappNumber: "2348141094272",
    whatsappDisplay: "+234 814 109 4272",
    whatsappDisplayPlaceholder: "WhatsApp Consultation (Number Pending Configuration)",
    defaultWhatsAppMessage:
      "Hello Regal Crest Realty, I would like to discuss a property requirement.",

    telephone: "+234 814 109 4272",
    telephoneDisplayPlaceholder: "Telephone — Pending Confirmation",

    email: "", // TODO: Insert verified email address once confirmed
    emailDisplayPlaceholder: "Email Address — Pending Confirmation",

    officeAddress: "", // TODO: Insert verified office address once confirmed
    officeAddressDisplayPlaceholder: "Office Address — Pending Confirmation",

    /**
     * FORM SUBMISSION DESTINATION
     * ------------------------------------------------------------------------
     * When left empty, the enquiry form formats the visitor's brief cleanly
     * and opens a direct WhatsApp message to +234 814 109 4272.
     */
    enquiryFormEndpoint: "",
  },

  /**
   * VERIFIED SOCIAL MEDIA PLATFORMS (from official Regal Crest Realty flyer)
   */
  socialLinks: [
    {
      platform: "facebook",
      label: "Facebook",
      handle: "@regalcrestrealty",
      href: "https://www.facebook.com/regalcrestrealty",
    },
    {
      platform: "instagram",
      label: "Instagram",
      handle: "@regalcrestrealty",
      href: "https://www.instagram.com/regalcrestrealty",
    },
    {
      platform: "tiktok",
      label: "TikTok",
      handle: "@regalcrestrealty",
      href: "https://www.tiktok.com/@regalcrestrealty",
    },
  ],

  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Properties", href: "/properties" },
    { label: "Contact", href: "/contact" },
  ],
};

/**
 * Generates a working WhatsApp URL using the verified company number when
 * configured, or a pre-filled WhatsApp share link during staging/preview.
 */
export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || siteConfig.contact.defaultWhatsAppMessage;
  const cleanNumber = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "");
  const encodedText = encodeURIComponent(message);

  if (cleanNumber) {
    return `https://wa.me/${cleanNumber}?text=${encodedText}`;
  }

  return `https://wa.me/?text=${encodedText}`;
}

export function isWhatsAppConfigured(): boolean {
  return siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "").length >= 7;
}
