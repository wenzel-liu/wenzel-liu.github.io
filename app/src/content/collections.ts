export const collections = {
  medprism: {
    title: 'MedPrism',
    subtitle: 'Biopharma Insight',
    kicker: 'Research & analysis',
    description: 'Research notes on biopharma companies, development pipelines, and clinical evidence.',
    path: 'medprism/',
    tags: ['Biopharma', 'Clinical Research']
  },
  'sci-industrialist': {
    title: 'Sci-Industrialist',
    subtitle: 'Technology, Manufacturing & Historical Materialism',
    kicker: 'Ideas & industry',
    description: 'Essays on how technology and institutions shape the way we work, and how reading, research, and everyday experience change the way we think.',
    path: 'sci-industrialist/',
    tags: ['Industry', 'Political Economy', 'Reading', 'Research']
  },
  notes: {
    title: 'Notes & essays',
    subtitle: '',
    kicker: 'From the notebook',
    description: 'Personal notes on everyday life, learning, and working in Tokyo.',
    path: 'notes/',
    tags: ['Life', 'Learning']
  }
};

export type CollectionId = keyof typeof collections;
