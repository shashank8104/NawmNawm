export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQCategory {
  id: string;
  title: string;
  items: FAQItem[];
}

export const FAQ_CATEGORIES: FAQCategory[] = [
  {
    id: "about-nawmnawm",
    title: "About NawmNawm Foods",
    items: [
      {
        id: "what-is-nawmnawm",
        question: "What is NawmNawm Foods?",
        answer:
          "NawmNawm Foods is a mother-inspired food company built around family food traditions, thoughtful nourishment, transparency, and convenience for modern parents. Our brand tagline is 'From a Mom's Heart to Your Child's Bowl.'",
      },
      {
        id: "founder-inspiration",
        question: "How did the idea for NawmNawm Foods begin?",
        answer:
          "The idea grew out of the founder's personal experience of motherhood and the recipes, preparation rituals, and care shared by her mother and mother-in-law. NawmNawm Foods aims to bring that warmth together with modern consistency, documentation, and quality standards.",
      },
    ],
  },
  {
    id: "about-miniposhan",
    title: "About MiniPoshan",
    items: [
      {
        id: "what-is-miniposhan",
        question: "What is MiniPoshan?",
        answer:
          "MiniPoshan is NawmNawm Foods' first product range, focused on cereal-based food concepts for young children. Two initial cereal concepts—Rice + Pulses Cereal and Oats-Based Cereal Mix—are currently progressing through formulation, laboratory testing, and regulatory review.",
      },
      {
        id: "when-can-i-buy",
        question: "Can I purchase MiniPoshan right now?",
        answer:
          "Not yet. We are currently in our product validation, laboratory testing, and manufacturing-readiness phase. Checkout and ordering will remain inactive until all safety, quality, and regulatory clearances are complete. You can reach out via our Contact page to stay informed.",
      },
    ],
  },
  {
    id: "ingredients",
    title: "Ingredients",
    items: [
      {
        id: "what-ingredients-used",
        question: "What ingredients are used in MiniPoshan?",
        answer:
          "Our two initial concepts explore rice and pulses (in the Rice + Pulses Cereal concept) and oats, nuts, and seeds (in the Oats-Based Cereal Mix concept). Exact, final ingredient lists and ratios will be published only after our commercial formulations are finalised and approved.",
      },
      {
        id: "allergen-info",
        question: "Where can I find allergen information?",
        answer:
          "Allergen controls and clear labelling are a core part of our validation process—especially for concepts involving nuts, seeds, or grains. Complete allergen declarations will be published on the Ingredients page and final product packaging once approved.",
      },
    ],
  },
  {
    id: "preparation",
    title: "Preparation",
    items: [
      {
        id: "how-to-prepare",
        question: "How should MiniPoshan be prepared and stored?",
        answer:
          "Final preparation steps, serving guidance, age suitability, and storage instructions are currently being validated alongside our shelf-life and texture studies. We will publish approved instructions on our Preparation Guide page and product labels prior to launch.",
      },
    ],
  },
  {
    id: "quality-testing",
    title: "Quality and Testing",
    items: [
      {
        id: "how-quality-ensured",
        question: "How does NawmNawm Foods approach quality and safety?",
        answer:
          "For us, quality is a gate, not a marketing line. Our process includes documented product specifications, independent laboratory testing (covering microbiological parameters, moisture/water activity, nutritional analysis, and relevant contaminants), FSSAI regulatory classification, label and claims review, and shelf-life validation before any product is released.",
      },
    ],
  },
  {
    id: "orders-enquiries",
    title: "Orders and Enquiries",
    items: [
      {
        id: "how-to-contact",
        question: "How can I contact NawmNawm Foods?",
        answer:
          "Parents, partners, and well-wishers can reach us anytime through the Contact Us page or follow our journey on Instagram. We welcome your questions, feedback, and enquiries.",
      },
    ],
  },
];

export const MINIPOSHAN_PRODUCT_FAQS: FAQItem[] = [
  FAQ_CATEGORIES[1].items[0],
  FAQ_CATEGORIES[2].items[0],
  FAQ_CATEGORIES[3].items[0],
  FAQ_CATEGORIES[2].items[1],
  FAQ_CATEGORIES[4].items[0],
  FAQ_CATEGORIES[5].items[0],
];
