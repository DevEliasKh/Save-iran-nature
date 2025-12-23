export type Ecosystem = {
  id: string;
  name: string;
  region: string;
  summary: string;
  environmentalSignificance: string;
  keyThreats?: string[];
  relatedSpeciesIds?: string[];
  image?: string;
  sources?: string[];
};

export type Species = {
  id: string;
  commonName?: string;
  scientificName?: string;
  description: string;
  habitat: string;
  ecosystemIds?: string[];
  roleInEcosystem?: string;
  image?: string;
  sources?: string[];
};

export type GuidanceTopic = {
  id: string;
  title: string;
  problemSummary: string;
  actions: string[];
  relatedEcosystemIds?: string[];
  toneNotes?: string;
  sources?: string[];
};


