export interface ProductConcept {
  id: string;
  slug: string;
  name: string;
  statusLabel: string;
  shortDescription: string;
  developmentContext: string;
  conceptIngredients: string[];
  validationFocus: string[];
  image: string;
  imageAlt: string;
  accentColor: "sage" | "sand";
}

export const MINIPOSHAN_CONCEPTS: ProductConcept[] = [
  {
    id: "rice-pulses-cereal",
    slug: "rice-pulses-cereal",
    name: "Rice + Pulses Cereal",
    statusLabel: "Initial Cereal Concept — Under Development",
    shortDescription:
      "A gentle roasted and powdered cereal concept inspired by traditional family kitchen preparations.",
    developmentContext:
      "Discussed as an initial cereal concept in early development (referenced in internal planning for the 6–12 month stage, subject to final formulation, regulatory classification, and age-suitability confirmation).",
    conceptIngredients: [
      "Rice (concept base — final ratios pending formulation lock)",
      "Pulses (concept pairing — final selection pending validation)",
    ],
    validationFocus: [
      "Final formulation & ingredient ratios",
      "Age suitability & regulatory classification",
      "Texture & sensory consistency",
      "Nutritional profile & laboratory testing",
      "Microbiology & contaminant screening",
      "Validated preparation & serving guidance",
    ],
    image: "/images/lifestyle/cereal-bowl.jpg",
    imageAlt:
      "Handcrafted ceramic bowl of warm creamy rice and pulses cereal with an olive-wood spoon",
    accentColor: "sage",
  },
  {
    id: "oats-based-cereal-mix",
    slug: "oats-based-cereal-mix",
    name: "Oats-Based Cereal Mix",
    statusLabel: "Initial Cereal Concept — Under Development",
    shortDescription:
      "A wholesome oats, nuts and seeds cereal concept thoughtfully inspired by nourishing home recipes.",
    developmentContext:
      "Discussed as the second concept in the initial MiniPoshan range, combining familiar pantry grains with nuts and seeds—currently undergoing recipe, allergen, and shelf-life validation.",
    conceptIngredients: [
      "Oats (concept base — final specification pending)",
      "Nuts & Seeds (concept inclusion — allergen controls under review)",
    ],
    validationFocus: [
      "Final recipe & ingredient ratios",
      "Allergen controls & clear labelling",
      "Nutritional profile & laboratory testing",
      "Texture, microbiology & contaminant checks",
      "Shelf-life & storage validation",
    ],
    image: "/images/lifestyle/traditional-ingredients.jpg",
    imageAlt:
      "Natural whole grains, oats, lentils, almonds and seeds in handcrafted ceramic bowls",
    accentColor: "sand",
  },
];

export interface FutureCategory {
  id: string;
  title: string;
  description: string;
  statusNote: string;
}

export const FUTURE_PRODUCT_CATEGORIES: FutureCategory[] = [
  {
    id: "childrens-food",
    title: "Children's Food",
    description:
      "Thoughtfully developed mealtime options as little ones grow beyond their earliest bowls.",
    statusNote: "Exploring for the future",
  },
  {
    id: "age-appropriate-snacks",
    title: "Age-Appropriate Snacks",
    description:
      "Simple, familiar snack concepts inspired by everyday family kitchens and natural ingredients.",
    statusNote: "Exploring for the future",
  },
  {
    id: "family-nutrition",
    title: "Family Nutrition Products",
    description:
      "Wholesome, transparent pantry staples designed for the wider family table.",
    statusNote: "Exploring for the future",
  },
];
