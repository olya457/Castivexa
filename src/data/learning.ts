

export type IntroSlide = {
  title: string;
  body: string;
};

export const introSlides: IntroSlide[] = [
  {
    title: 'Explore the world’s lakes',
    body: 'Discover famous lakes across five continents, from volcanic craters to ancient tectonic basins.',
  },
  {
    title: 'Read the atlas',
    body: 'Browse each lake on the map and compare their depth, area and elevation at a glance.',
  },
  {
    title: 'Learn by heart',
    body: 'Bookmark lakes, pin your own study notes and build a personal collection to revisit.',
  },
  {
    title: 'Test yourself',
    body: 'Take short geography quizzes and watch your best score climb as you learn.',
  },
];

// Rotating facts surfaced on the Learn and Progress screens.
export const studyFacts = [
  'A lake is called "ancient" only if it has existed continuously for over a million years.',
  'The colour of a lake depends on depth, minerals and how much light its water absorbs.',
  'Glacial lakes often sit in U-shaped valleys carved by moving ice.',
  'Caldera lakes form when a volcano empties and its summit collapses inward.',
  'Reservoirs are lakes created by people, usually by damming a river.',
  'Very clear lakes tend to be low in nutrients, which limits algae growth.',
];

export const formationNotes: Record<string, string> = {
  Glacial: 'Carved by moving ice during past ice ages.',
  Volcanic: 'Formed in or by volcanic activity.',
  Tectonic: 'Held in a basin created by shifting of the Earth’s crust.',
  Reservoir: 'Human-made, usually by damming a river.',
  Crater: 'Fills a collapsed volcanic caldera or crater.',
};
