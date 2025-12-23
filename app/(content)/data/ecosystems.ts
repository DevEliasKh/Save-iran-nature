import type { Ecosystem } from "../lib/types";

// Curated examples of Iranian ecosystems used in the MVP.
// These are not exhaustive – they are starting points for education.
export const ecosystems: Ecosystem[] = [
  {
    id: "hyrcanian-forests",
    name: "Hyrcanian Forests",
    region: "Northern Iran, along the Caspian Sea",
    summary:
      "Moist, ancient broadleaf forests that host a rich variety of plant and animal life.",
    environmentalSignificance:
      "They regulate local climate, store carbon, and provide habitat for many endemic species.",
    keyThreats: ["Deforestation", "Unplanned development", "Fragmentation"],
    relatedSpeciesIds: ["caspian-beech"],
  },
  {
    id: "zagros-oak-woodlands",
    name: "Zagros Oak Woodlands",
    region: "Western Iran, across the Zagros mountain range",
    summary:
      "Mountain woodlands dominated by oak species, supporting pastoral communities and wildlife.",
    environmentalSignificance:
      "They protect soils, store water in the landscape, and support biodiversity and livelihoods.",
    keyThreats: ["Overgrazing", "Fuelwood collection", "Land conversion"],
    relatedSpeciesIds: ["persian-oak"],
  },
];


