export interface NewsItem {
  id: string;
  title: {
    fr: string;
    en: string;
  };
  excerpt: {
    fr: string;
    en: string;
  };
  content: {
    fr: string;
    en: string;
  };
  date: string;
  image: string;
}

export const news: NewsItem[] = [
  {
    id: 'prix-architecture-durable-2023',
    title: {
      fr: 'Prix de l\'Architecture Durable 2023',
      en: 'Sustainable Architecture Award 2023'
    },
    excerpt: {
      fr: 'Notre projet de Villa Moderne Cannes a remporté le Prix de l\'Architecture Durable 2023.',
      en: 'Our Villa Moderne Cannes project won the 2023 Sustainable Architecture Award.'
    },
    content: {
      fr: 'C\'est avec une grande fierté que nous annonçons que notre projet Villa Moderne Cannes a été récompensé par le Prix de l\'Architecture Durable 2023. Cette distinction honore notre approche environnementale et notre engagement pour une architecture responsable.',
      en: 'We are proud to announce that our Villa Moderne Cannes project has been awarded the 2023 Sustainable Architecture Award. This distinction honors our environmental approach and our commitment to responsible architecture.'
    },
    date: '2023-11-15',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg'
  },
  {
    id: 'conference-architecture-contemporaine',
    title: {
      fr: 'Conférence Architecture Contemporaine',
      en: 'Contemporary Architecture Conference'
    },
    excerpt: {
      fr: 'Intervention lors de la conférence "Défis de l\'Architecture Contemporaine" à l\'École des Beaux-Arts.',
      en: 'Intervention at the "Contemporary Architecture Challenges" conference at École des Beaux-Arts.'
    },
    content: {
      fr: 'J\'ai eu l\'honneur d\'intervenir lors de la conférence "Défis de l\'Architecture Contemporaine" organisée par l\'École des Beaux-Arts de Paris. Ma présentation portait sur l\'intégration des technologies durables dans les projets résidentiels.',
      en: 'I had the honor of speaking at the "Contemporary Architecture Challenges" conference organized by the École des Beaux-Arts in Paris. My presentation focused on integrating sustainable technologies in residential projects.'
    },
    date: '2023-10-20',
    image: 'https://images.pexels.com/photos/2977304/pexels-photo-2977304.jpeg'
  },
  {
    id: 'nouveau-projet-montpellier',
    title: {
      fr: 'Nouveau Projet à Montpellier',
      en: 'New Project in Montpellier'
    },
    excerpt: {
      fr: 'Début des travaux pour un complexe résidentiel innovant de 50 logements à Montpellier.',
      en: 'Construction begins for an innovative residential complex of 50 units in Montpellier.'
    },
    content: {
      fr: 'Les travaux ont officiellement commencé pour notre nouveau projet résidentiel à Montpellier. Ce complexe de 50 logements met l\'accent sur la mixité sociale et l\'innovation architecturale avec des espaces communs végétalisés.',
      en: 'Construction has officially begun for our new residential project in Montpellier. This 50-unit complex emphasizes social diversity and architectural innovation with green common spaces.'
    },
    date: '2023-09-10',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg'
  }
];