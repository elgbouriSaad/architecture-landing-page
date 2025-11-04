export interface Project {
  id: string;
  title: string;
  type: 'residential' | 'commercial' | 'competition';
  year: number;
  location: string;
  client: string;
  surface: string;
  description: {
    fr: string;
    en: string;
  };
  images: string[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 'villa-moderne-cannes',
    title: 'Villa Moderne Cannes',
    type: 'residential',
    year: 2023,
    location: 'Cannes, France',
    client: 'Privé',
    surface: '380 m²',
    description: {
      fr: 'Villa contemporaine avec vue panoramique sur la Méditerranée. Architecture minimaliste intégrant des matériaux nobles et des technologies durables.',
      en: 'Contemporary villa with panoramic Mediterranean views. Minimalist architecture integrating noble materials and sustainable technologies.'
    },
    images: [
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg',
      'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg'
    ],
    featured: true
  },
  {
    id: 'centre-culturel-lyon',
    title: 'Centre Culturel Lyon',
    type: 'commercial',
    year: 2022,
    location: 'Lyon, France',
    client: 'Ville de Lyon',
    surface: '1200 m²',
    description: {
      fr: 'Centre culturel polyvalent combinant salles d\'exposition, auditorium et espaces de création. Façade bioclimatique et toiture végétalisée.',
      en: 'Multipurpose cultural center combining exhibition halls, auditorium and creative spaces. Bioclimatic facade and green roof.'
    },
    images: [
      'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg',
      'https://images.pexels.com/photos/2977304/pexels-photo-2977304.jpeg',
      'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg'
    ],
    featured: true
  },
  {
    id: 'loft-industriel-paris',
    title: 'Loft Industriel Paris',
    type: 'residential',
    year: 2023,
    location: 'Paris, France',
    client: 'Privé',
    surface: '160 m²',
    description: {
      fr: 'Réhabilitation d\'un ancien atelier en loft contemporain. Conservation des éléments industriels et intégration d\'un design moderne.',
      en: 'Rehabilitation of a former workshop into a contemporary loft. Preservation of industrial elements and integration of modern design.'
    },
    images: [
      'https://images.pexels.com/photos/2079246/pexels-photo-2079246.jpeg',
      'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
      'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg'
    ],
    featured: false
  },
  {
    id: 'concours-bibliotheque-bordeaux',
    title: 'Bibliothèque Bordeaux',
    type: 'competition',
    year: 2023,
    location: 'Bordeaux, France',
    client: 'Concours public',
    surface: '800 m²',
    description: {
      fr: 'Projet de bibliothèque municipale lauréat du concours. Architecture transparente favorisant la lumière naturelle et les interactions sociales.',
      en: 'Municipal library project winning the competition. Transparent architecture promoting natural light and social interactions.'
    },
    images: [
      'https://images.pexels.com/photos/2226458/pexels-photo-2226458.jpeg',
      'https://images.pexels.com/photos/159775/library-books-bookshelf-read-159775.jpeg',
      'https://images.pexels.com/photos/2177482/pexels-photo-2177482.jpeg'
    ],
    featured: true
  },
  {
    id: 'bureaux-startup-nantes',
    title: 'Bureaux Startup Nantes',
    type: 'commercial',
    year: 2022,
    location: 'Nantes, France',
    client: 'TechCorp',
    surface: '600 m²',
    description: {
      fr: 'Espaces de travail collaboratif pour startup technologique. Design flexible et modulaire avec espaces de détente intégrés.',
      en: 'Collaborative workspace for tech startup. Flexible and modular design with integrated relaxation spaces.'
    },
    images: [
      'https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg',
      'https://images.pexels.com/photos/1015568/pexels-photo-1015568.jpeg',
      'https://images.pexels.com/photos/2977304/pexels-photo-2977304.jpeg'
    ],
    featured: false
  },
  {
    id: 'maison-passive-annecy',
    title: 'Maison Passive Annecy',
    type: 'residential',
    year: 2021,
    location: 'Annecy, France',
    client: 'Famille Martin',
    surface: '200 m²',
    description: {
      fr: 'Maison passive certifiée avec vue sur les Alpes. Architecture bioclimatique et matériaux biosourcés pour un habitat durable.',
      en: 'Certified passive house with Alpine views. Bioclimatic architecture and bio-sourced materials for sustainable living.'
    },
    images: [
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg'
    ],
    featured: false
  }
];