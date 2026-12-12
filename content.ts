export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  editorialHeadline: string;
  fullDescription: string[];
  clientValue: string[];
  image: string;
  imageAlt: string;
  whatsappPrompt: string;
}

export interface ApproachStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  focusPoints: string[];
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "property-acquisition",
    number: "01",
    title: "Property Acquisition",
    shortDescription:
      "Supporting clients in identifying and pursuing suitable property opportunities.",
    editorialHeadline: "Acquiring with discipline, not haste.",
    fullDescription: [
      "Securing the right residential, commercial, or land asset requires more than browsing available listings. It begins with a precise definition of purpose, location suitability, and long-term alignment.",
      "Regal Crest Realty works alongside individual buyers, corporate organisations, and investors to identify relevant property opportunities and navigate each stage of the acquisition process with composure.",
    ],
    clientValue: [
      "Requirement definition aligned with your residential, corporate, or strategic goals",
      "Curated identification of relevant opportunities rather than unfiltered market noise",
      "Coordinated inspections, information review, and structured transaction progression",
    ],
    image: "/images/service-acquisition.jpg",
    imageAlt:
      "Contemporary private stone and plaster residence with landscaped courtyard in warm morning light",
    whatsappPrompt:
      "Hello Regal Crest Realty, I would like to discuss a Property Acquisition requirement.",
  },
  {
    id: "real-estate-advisory",
    number: "02",
    title: "Real Estate Advisory",
    shortDescription:
      "Providing guidance to help clients evaluate property decisions and available opportunities.",
    editorialHeadline: "Objective perspective before commitment.",
    fullDescription: [
      "Significant real estate decisions often involve competing considerations—location dynamics, property suitability, documentation clarity, and timing.",
      "Our advisory practice provides calm, informed guidance designed to help clients think clearly through their options before committing capital or entering negotiations.",
    ],
    clientValue: [
      "Clear framing of property considerations and practical trade-offs",
      "Structured review of available property information prior to decision-making",
      "Discreet, client-centred counsel tailored to your specific objectives",
    ],
    image: "/images/service-advisory.jpg",
    imageAlt:
      "Refined private executive advisory lounge overlooking a sunlit coastal metropolitan skyline",
    whatsappPrompt:
      "Hello Regal Crest Realty, I would like to request Real Estate Advisory guidance.",
  },
  {
    id: "property-sales-marketing",
    number: "03",
    title: "Property Sales and Marketing",
    shortDescription:
      "Supporting property owners and sellers with the presentation, positioning and marketing of their properties.",
    editorialHeadline: "Presenting distinguished properties to the right audience.",
    fullDescription: [
      "How a property is positioned shapes the quality of interest it attracts. Owners, developers, and landowners require thoughtful representation that respects both the asset and the discretion of the transaction.",
      "We support property owners and sellers with considered presentation, strategic market positioning, and professional coordination of prospective buyer enquiries.",
    ],
    clientValue: [
      "Refined positioning that communicates the true character and merit of the property",
      "Structured marketing aimed at serious, well-aligned prospective buyers",
      "Professional management of enquiries, viewings, and transaction communication",
    ],
    image: "/images/service-sales.jpg",
    imageAlt:
      "Boutique contemporary residential apartment development illuminated softly at golden hour",
    whatsappPrompt:
      "Hello Regal Crest Realty, I would like to discuss Property Sales and Marketing representation.",
  },
  {
    id: "investment-opportunity-assessment",
    number: "04",
    title: "Investment Opportunity Assessment",
    shortDescription:
      "Helping clients examine property opportunities with greater perspective and informed consideration.",
    editorialHeadline: "Evaluating merit beyond surface appeal.",
    fullDescription: [
      "Every property investment warrants measured scrutiny. Beyond presentation and headline assumptions lie location fundamentals, suitability for intended use, and long-term commercial considerations.",
      "Regal Crest Realty assists prospective investors in examining property opportunities systematically, bringing structure and perspective to the evaluation process.",
    ],
    clientValue: [
      "Disciplined examination of location context, asset profile, and practical suitability",
      "Identification of key commercial and documentation questions requiring verification",
      "A clear, balanced view to support confident capital allocation decisions",
    ],
    image: "/images/service-investment.jpg",
    imageAlt:
      "Contemporary limestone and glass commercial office tower catching late afternoon sunlight",
    whatsappPrompt:
      "Hello Regal Crest Realty, I would like to discuss an Investment Opportunity Assessment.",
  },
];

export const approachStages: ApproachStage[] = [
  {
    number: "01",
    title: "Understand",
    subtitle: "Clarifying intent before action",
    description:
      "We begin by understanding the client's needs, objectives and property considerations. Taking time to listen carefully ensures every subsequent step reflects your actual priorities.",
    focusPoints: [
      "Purpose of the acquisition, sale, or mandate",
      "Preferred locations, property profile, and timeline",
      "Practical constraints and decision criteria",
    ],
  },
  {
    number: "02",
    title: "Identify",
    subtitle: "Focused selection over volume",
    description:
      "We explore relevant opportunities and possible approaches based on the client's requirements, narrowing attention to options that genuinely warrant consideration.",
    focusPoints: [
      "Targeted sourcing aligned to your brief",
      "Structured review of available property information",
      "Thoughtful positioning when representing a seller",
    ],
  },
  {
    number: "03",
    title: "Evaluate",
    subtitle: "Measured, informed scrutiny",
    description:
      "We encourage informed consideration of the property, its details and relevant transaction considerations so that opportunities are assessed with clear eyes.",
    focusPoints: [
      "Location context and long-term suitability",
      "Attention to documentation and material details",
      "Commercial and practical implications of proceeding",
    ],
  },
  {
    number: "04",
    title: "Proceed",
    subtitle: "Composed execution",
    description:
      "We support the next steps towards a well-considered property decision, maintaining transparent communication and professional coordination throughout the engagement.",
    focusPoints: [
      "Clear communication between relevant parties",
      "Structured progression of transaction milestones",
      "Consistent support grounded in discretion and clarity",
    ],
  },
];

export const guidingPrinciples: PrincipleItem[] = [
  {
    number: "01",
    title: "Clarity in communication",
    description:
      "Direct, intelligible conversations free from unnecessary ambiguity, ensuring you always know where matters stand.",
  },
  {
    number: "02",
    title: "Thoughtful property guidance",
    description:
      "Measured perspective that prioritises sound judgement over urgency, allowing every option to be weighed properly.",
  },
  {
    number: "03",
    title: "Professional engagement",
    description:
      "A disciplined standard of conduct suited to private buyers, corporate stakeholders, investors, and landowners alike.",
  },
  {
    number: "04",
    title: "Attention to the details that matter",
    description:
      "Careful focus on property information, suitability, and transaction considerations rather than superficial presentation.",
  },
  {
    number: "05",
    title: "A client-centred approach",
    description:
      "Every mandate is shaped around the client's actual objectives—never a one-size-fits-all sales script.",
  },
];
