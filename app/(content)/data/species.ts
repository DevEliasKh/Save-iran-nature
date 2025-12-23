import type { Species } from "../lib/types";

// Selected native plants/species that help introduce each ecosystem.
// Add more entries over time as content grows.
export const species: Species[] = [
  {
    id: "caspian-beech",
    commonName: "Caspian Beech",
    scientificName: "Fagus orientalis",
    description:
      "A tall, long-lived tree that forms dense canopies in the Hyrcanian forests.",
    habitat: "Moist, temperate slopes of the Hyrcanian forests near the Caspian coast.",
    ecosystemIds: ["hyrcanian-forests"],
    roleInEcosystem:
      "Provides shade, stabilizes soil, and supports many understory plants and animals.",
  },
  {
    id: "persian-oak",
    commonName: "Persian Oak",
    scientificName: "Quercus brantii",
    description:
      "A hardy oak species that shapes the character of many Zagros mountain woodlands.",
    habitat: "Dry and semi-dry slopes across the Zagros mountains.",
    ecosystemIds: ["zagros-oak-woodlands"],
    roleInEcosystem:
      "Helps protect soils, stores water in the landscape, and provides food and shelter for wildlife.",
  },
];


