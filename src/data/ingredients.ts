export interface IngredientEntry {
  id: string;
  name: string;
  conceptAssociation: string;
  description: string;
  purposePlaceholder: string;
  allergenNote: string;
  image: string;
  imageAlt: string;
}

export const INGREDIENT_CONCEPTS: IngredientEntry[] = [
  {
    id: "rice",
    name: "Rice",
    conceptAssociation: "Discussed in Rice + Pulses Cereal concept",
    description:
      "A familiar, gentle staple grain at the heart of traditional family kitchen recipes across generations.",
    purposePlaceholder:
      "Final role, variety, and percentage ratio will be published here once the commercial formulation is approved.",
    allergenNote: "Allergen review pending final specification.",
    image: "/images/lifestyle/traditional-ingredients.jpg",
    imageAlt: "Whole white rice grains in a handcrafted ceramic bowl",
  },
  {
    id: "pulses",
    name: "Pulses / Lentils",
    conceptAssociation: "Discussed in Rice + Pulses Cereal concept",
    description:
      "Traditional kitchen pulses thoughtfully paired with grains in family-inspired cereal preparations.",
    purposePlaceholder:
      "Final pulse selection, processing method, and ratio will be confirmed after lab and formulation review.",
    allergenNote: "Allergen and cross-contact controls under review.",
    image: "/images/lifestyle/traditional-ingredients.jpg",
    imageAlt: "Yellow lentils in an earthen bowl on warm oak wood",
  },
  {
    id: "oats",
    name: "Oats",
    conceptAssociation: "Discussed in Oats-Based Cereal Mix concept",
    description:
      "Wholesome rolled grains explored for warm, comforting cereal textures.",
    purposePlaceholder:
      "Final oat grade, sourcing specification, and nutritional profile pending laboratory validation.",
    allergenNote:
      "Gluten-free / cross-contact status will be confirmed only after supplier and lab verification.",
    image: "/images/lifestyle/traditional-ingredients.jpg",
    imageAlt: "Rolled oats arranged in a ceramic bowl",
  },
  {
    id: "nuts-and-seeds",
    name: "Nuts & Seeds",
    conceptAssociation: "Discussed in Oats-Based Cereal Mix concept",
    description:
      "Carefully considered traditional pantry additions being evaluated for texture and nourishment.",
    purposePlaceholder:
      "Specific nuts and seeds, roasting/milling standards, and ratios await final formulation approval.",
    allergenNote:
      "Contains tree nuts / seeds in concept stage — strict allergen declarations and controls are a primary validation gate.",
    image: "/images/lifestyle/traditional-ingredients.jpg",
    imageAlt: "Raw almonds and pumpkin seeds in small terracotta bowls",
  },
];
