import type { GuidanceTopic } from "../lib/types";

// Practical, calm guidance topics focused on individual behavior.
// Keep language simple and constructive rather than alarmist.
export const guidanceTopics: GuidanceTopic[] = [
  {
    id: "respectful-hiking",
    title: "Respectful Hiking in Forests and Mountains",
    problemSummary:
      "Off-trail walking, litter, and campfires can quietly damage soils, plants, and wildlife.",
    actions: [
      "Stay on marked paths and avoid cutting across slopes or fragile vegetation.",
      "Carry your waste out with you, including food scraps and plastic.",
      "Use existing fire pits where legal, and avoid lighting fires in dry or windy conditions.",
    ],
    relatedEcosystemIds: ["hyrcanian-forests", "zagros-oak-woodlands"],
  },
  {
    id: "reducing-river-plastic",
    title: "Reducing Plastic in Rivers and Streams",
    problemSummary:
      "Plastic left near rivers is easily washed into waterways, harming wildlife and traveling far downstream.",
    actions: [
      "Avoid single-use plastic when visiting rivers and natural areas.",
      "Secure bags and containers so they cannot blow or wash away.",
      "Join or organize small, safe clean-up efforts along riverbanks.",
    ],
    relatedEcosystemIds: [],
  },
];


