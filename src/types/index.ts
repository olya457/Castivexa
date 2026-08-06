

export type Continent =
  | 'Europe'
  | 'North America'
  | 'South America'
  | 'Asia'
  | 'Oceania';

export type Formation =
  | 'Glacial'
  | 'Volcanic'
  | 'Tectonic'
  | 'Reservoir'
  | 'Crater';

export type LakeMetrics = {
  areaKm2: number; 
  maxDepthM: number;
  elevationM: number; 
  volumeKm3?: number; 
};

export type Lake = {
  id: string;
  name: string;
  country: string;
  region: string;
  continent: Continent;
  formation: Formation;
  coordinates: [number, number]; 
  summary: string; 
  overview: string; 
  metrics: LakeMetrics;
  highlights: string[]; 
  trivia: string[]; 
  bookmarked?: boolean;
};

export type QuizQuestion = {
  id: string;
  topic: string; 
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

export type QuizResult = {
  id: string;
  createdAt: string;
  topicLabel: string;
  total: number;
  correct: number;
};

export type StudyNote = {
  id: string;
  lakeId: string;
  lakeName: string;
  body: string;
  createdAt: string;
};

export type LearningStats = {
  lakesViewed: number;
  bookmarks: number;
  quizzesTaken: number;
  bestScorePct: number;
  notes: number;
};
