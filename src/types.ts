// Paper content types
export interface PaperMetadata {
  title: string;
  authors: string[];
  affiliation: string;
  arxivId: string;
  conference: string;
  abstract: string;
}

export interface PerformanceData {
  model: string;
  webPuzzle: number;
  cSimpleQA: number;
  frames: number;
  bamBoogle: number;
  searchRounds: number;
  category: 'training-free' | 'with-rag' | 'trained';
}

export interface SearchIntensityData {
  step: number;
  reward: number;
  searchRounds: number;
  phase: 'loose' | 'strict';
}

export interface DatasetStats {
  name: string;
  samples: number;
  category: 'wiki' | 'open' | 'total';
  difficulty?: {
    easy: number;
    medium: number;
    hard: number;
  };
}

export interface InformationSeekingBehavior {
  id: string;
  name: string;
  description: string;
  example: string;
  icon: string;
}

export interface KeyInsight {
  title: string;
  description: string;
  impact: string;
}

// Navigation
export interface NavSection {
  id: string;
  title: string;
  subsections?: { id: string; title: string }[];
}
