import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'fr' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.projects': 'Projets',
    'nav.about': 'À propos',
    'nav.services': 'Services',
    'nav.news': 'Actualités',
    'nav.contact': 'Contact',
    
    // Home
    'home.hero.title': 'Architecture Contemporaine',
    'home.hero.subtitle': 'Créer des espaces qui inspirent et transforment',
    'home.hero.cta': 'Découvrir mes projets',
    'home.featured.title': 'Projets Récents',
    'home.bio.title': 'Marie Dubois',
    'home.bio.subtitle': 'Architecte DPLG',
    'home.bio.text': 'Passionnée par l\'architecture contemporaine, je conçois des espaces uniques qui allient fonctionnalité et esthétique. Mon approche privilégie le dialogue entre environnement naturel et innovation architecturale.',
    'home.testimonials.title': 'Témoignages',
    'home.stats.projects': 'Projets',
    'home.stats.clients': 'Clients',
    'home.stats.awards': 'Prix',
    'home.view.all.projects': 'Voir tous les projets',
    
    // Projects
    'projects.title': 'Projets',
    'projects.subtitle': 'Une sélection de nos réalisations architecturales les plus marquantes',
    'projects.filter.all': 'Tous',
    'projects.filter.residential': 'Résidentiel',
    'projects.filter.commercial': 'Commercial',
    'projects.filter.competition': 'Concours',
    'projects.year': 'Année',
    'projects.client': 'Client',
    'projects.location': 'Localisation',
    'projects.surface': 'Surface',
    'projects.back': 'Retour aux projets',
    'projects.no.results': 'Aucun projet trouvé pour ce filtre.',
    'projects.filter.by': 'Filtrer par type:',
    'projects.type.residential': 'Résidentiel',
    'projects.type.commercial': 'Commercial',
    'projects.type.competition': 'Concours',
    
    // About
    'about.title': 'À propos',
    'about.subtitle': 'Découvrez mon parcours, ma philosophie et mon approche de l\'architecture contemporaine',
    'about.biography': 'Biographie',
    'about.approach': 'Approche',
    'about.awards': 'Distinctions',
    'about.download.cv': 'Télécharger CV',
    'about.bio.text': 'Diplômée de l\'École Nationale Supérieure d\'Architecture de Paris en 2015, j\'ai développé une expertise dans l\'architecture résidentielle et commerciale contemporaine. Mon travail se caractérise par une attention particulière aux matériaux durables et à l\'intégration paysagère.',
    'about.approach.text': 'Mon approche architecturale privilégie l\'écoute du client et l\'analyse approfondie du site. Je crois en une architecture responsable qui respecte l\'environnement tout en créant des espaces de vie exceptionnels.',
    'about.bio.extended': 'Depuis le début de ma carrière, j\'ai eu l\'opportunité de travailler sur des projets variés, allant de résidences privées à des équipements publics. Cette diversité m\'a permis d\'acquérir une vision globale de l\'architecture et de développer une approche personnalisée pour chaque projet.',
    'about.approach.listen': 'Écoute & Dialogue',
    'about.approach.listen.desc': 'Chaque projet commence par une écoute attentive des besoins et des aspirations du client.',
    'about.approach.innovation': 'Innovation Durable',
    'about.approach.innovation.desc': 'Intégration de solutions techniques innovantes respectueuses de l\'environnement.',
    'about.approach.context': 'Contexte & Site',
    'about.approach.context.desc': 'Analyse approfondie du site et de son environnement pour une intégration harmonieuse.',
    'about.approach.quality': 'Qualité Spatiale',
    'about.approach.quality.desc': 'Création d\'espaces généreux privilégiant la lumière naturelle et les vues.',
    
    // Services
    'services.title': 'Services',
    'services.subtitle': 'Un accompagnement complet de la conception à la réalisation de votre projet architectural',
    'services.consultation': 'Consultation',
    'services.consultation.desc': 'Analyse de faisabilité et conseils architecturaux',
    'services.design': 'Conception',
    'services.design.desc': 'Plans, élévations et modélisation 3D',
    'services.permits': 'Permis',
    'services.permits.desc': 'Constitution des dossiers administratifs',
    'services.supervision': 'Suivi de chantier',
    'services.supervision.desc': 'Accompagnement durant la réalisation',
    'services.process.title': 'Processus de Travail',
    'services.process.subtitle': 'Une méthodologie éprouvée pour mener à bien votre projet',
    'services.process.contact': 'Premier Contact',
    'services.process.contact.desc': 'Rencontre et définition du programme avec le client',
    'services.process.studies': 'Études Préliminaires',
    'services.process.studies.desc': 'Analyse du site et études de faisabilité',
    'services.process.design': 'Conception',
    'services.process.design.desc': 'Élaboration du projet architectural',
    'services.process.admin': 'Démarches Administratives',
    'services.process.admin.desc': 'Constitution et dépôt des dossiers réglementaires',
    'services.process.construction': 'Réalisation',
    'services.process.construction.desc': 'Suivi et coordination du chantier',
    'services.cta.title': 'Prêt à démarrer votre projet ?',
    'services.cta.subtitle': 'Contactez-moi pour discuter de vos besoins et obtenir un devis personnalisé',
    'services.cta.button': 'Demander un devis',
    'services.features.feasibility': 'Étude de faisabilité',
    'services.features.programming': 'Conseil en programmation',
    'services.features.site.analysis': 'Analyse de site',
    'services.features.budget': 'Évaluation budgétaire',
    'services.features.sketch': 'Esquisse et avant-projet',
    'services.features.execution': 'Plans d\'exécution',
    'services.features.3d': 'Modélisation 3D',
    'services.features.renders': 'Rendus photorealistiques',
    'services.features.building.permit': 'Dossier de permis de construire',
    'services.features.declaration': 'Déclaration préalable',
    'services.features.accessibility': 'Dossier accessibilité',
    'services.features.admin.follow': 'Suivi administratif',
    'services.features.direction': 'Direction de travaux',
    'services.features.coordination': 'Coordination des corps d\'état',
    'services.features.quality': 'Contrôle qualité',
    'services.features.reception': 'Réception des ouvrages',
    
    // News
    'news.title': 'Actualités',
    'news.subtitle': 'Suivez les dernières actualités de l\'agence, nos publications et nos projets en cours',
    'news.read.more': 'Lire la suite',
    'news.newsletter.title': 'Restez informé de nos actualités',
    'news.newsletter.subtitle': 'Inscrivez-vous à notre newsletter pour recevoir nos dernières nouvelles et projets',
    'news.newsletter.placeholder': 'Votre adresse email',
    'news.newsletter.button': 'S\'inscrire',
    
    // Contact
    'contact.title': 'Contact',
    'contact.subtitle': 'Discutons de votre projet architectural. Je serais ravie de vous accompagner dans sa réalisation.',
    'contact.form.title': 'Écrivez-moi',
    'contact.form.name': 'Nom',
    'contact.form.email': 'Email',
    'contact.form.message': 'Message',
    'contact.form.send': 'Envoyer',
    'contact.form.success.title': 'Message envoyé !',
    'contact.form.success.message': 'Merci pour votre message. Je vous répondrai dans les plus brefs délais.',
    'contact.info.title': 'Informations',
    'contact.info.address': 'Adresse',
    'contact.info.phone': 'Téléphone',
    'contact.info.email': 'Email',
    'contact.location.title': 'Localisation',
    'contact.location.placeholder': 'Carte interactive',
    'contact.hours.title': 'Horaires',
    'contact.hours.weekdays': 'Lundi - Vendredi',
    'contact.hours.saturday': 'Samedi',
    'contact.hours.sunday': 'Dimanche',
    'contact.hours.closed': 'Fermé',
    
    // Footer
    'footer.follow': 'Suivez-nous',
    'footer.copyright': '© 2023 Marie Dubois Architecte. Tous droits réservés.',
    
    // Common
    'common.loading': 'Chargement...',
    'common.error': 'Une erreur est survenue',
    'common.back': 'Retour',
    'common.next': 'Suivant',
    'common.previous': 'Précédent',
    'common.close': 'Fermer',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.news': 'News',
    'nav.contact': 'Contact',
    
    // Home
    'home.hero.title': 'Contemporary Architecture',
    'home.hero.subtitle': 'Creating spaces that inspire and transform',
    'home.hero.cta': 'Discover my projects',
    'home.featured.title': 'Recent Projects',
    'home.bio.title': 'Marie Dubois',
    'home.bio.subtitle': 'Licensed Architect',
    'home.bio.text': 'Passionate about contemporary architecture, I design unique spaces that combine functionality and aesthetics. My approach emphasizes the dialogue between natural environment and architectural innovation.',
    'home.testimonials.title': 'Testimonials',
    'home.stats.projects': 'Projects',
    'home.stats.clients': 'Clients',
    'home.stats.awards': 'Awards',
    'home.view.all.projects': 'View all projects',
    
    // Projects
    'projects.title': 'Projects',
    'projects.subtitle': 'A selection of our most remarkable architectural achievements',
    'projects.filter.all': 'All',
    'projects.filter.residential': 'Residential',
    'projects.filter.commercial': 'Commercial',
    'projects.filter.competition': 'Competition',
    'projects.year': 'Year',
    'projects.client': 'Client',
    'projects.location': 'Location',
    'projects.surface': 'Surface',
    'projects.back': 'Back to projects',
    'projects.no.results': 'No projects found for this filter.',
    'projects.filter.by': 'Filter by type:',
    'projects.type.residential': 'Residential',
    'projects.type.commercial': 'Commercial',
    'projects.type.competition': 'Competition',
    
    // About
    'about.title': 'About',
    'about.subtitle': 'Discover my journey, philosophy and approach to contemporary architecture',
    'about.biography': 'Biography',
    'about.approach': 'Approach',
    'about.awards': 'Awards',
    'about.download.cv': 'Download CV',
    'about.bio.text': 'Graduated from the École Nationale Supérieure d\'Architecture de Paris in 2015, I have developed expertise in contemporary residential and commercial architecture. My work is characterized by particular attention to sustainable materials and landscape integration.',
    'about.approach.text': 'My architectural approach emphasizes listening to the client and in-depth site analysis. I believe in responsible architecture that respects the environment while creating exceptional living spaces.',
    'about.bio.extended': 'Since the beginning of my career, I have had the opportunity to work on various projects, ranging from private residences to public facilities. This diversity has allowed me to acquire a global vision of architecture and develop a personalized approach for each project.',
    'about.approach.listen': 'Listen & Dialogue',
    'about.approach.listen.desc': 'Each project begins with careful listening to the client\'s needs and aspirations.',
    'about.approach.innovation': 'Sustainable Innovation',
    'about.approach.innovation.desc': 'Integration of innovative technical solutions that respect the environment.',
    'about.approach.context': 'Context & Site',
    'about.approach.context.desc': 'In-depth analysis of the site and its environment for harmonious integration.',
    'about.approach.quality': 'Spatial Quality',
    'about.approach.quality.desc': 'Creation of generous spaces emphasizing natural light and views.',
    
    // Services
    'services.title': 'Services',
    'services.subtitle': 'Complete support from design to realization of your architectural project',
    'services.consultation': 'Consultation',
    'services.consultation.desc': 'Feasibility analysis and architectural advice',
    'services.design': 'Design',
    'services.design.desc': 'Plans, elevations and 3D modeling',
    'services.permits': 'Permits',
    'services.permits.desc': 'Administrative file preparation',
    'services.supervision': 'Site supervision',
    'services.supervision.desc': 'Support during construction',
    'services.process.title': 'Work Process',
    'services.process.subtitle': 'A proven methodology to successfully complete your project',
    'services.process.contact': 'First Contact',
    'services.process.contact.desc': 'Meeting and program definition with the client',
    'services.process.studies': 'Preliminary Studies',
    'services.process.studies.desc': 'Site analysis and feasibility studies',
    'services.process.design': 'Design',
    'services.process.design.desc': 'Architectural project development',
    'services.process.admin': 'Administrative Procedures',
    'services.process.admin.desc': 'Preparation and submission of regulatory files',
    'services.process.construction': 'Construction',
    'services.process.construction.desc': 'Site monitoring and coordination',
    'services.cta.title': 'Ready to start your project?',
    'services.cta.subtitle': 'Contact me to discuss your needs and get a personalized quote',
    'services.cta.button': 'Request a quote',
    'services.features.feasibility': 'Feasibility study',
    'services.features.programming': 'Programming advice',
    'services.features.site.analysis': 'Site analysis',
    'services.features.budget': 'Budget evaluation',
    'services.features.sketch': 'Sketch and preliminary project',
    'services.features.execution': 'Execution plans',
    'services.features.3d': '3D modeling',
    'services.features.renders': 'Photorealistic renders',
    'services.features.building.permit': 'Building permit file',
    'services.features.declaration': 'Prior declaration',
    'services.features.accessibility': 'Accessibility file',
    'services.features.admin.follow': 'Administrative follow-up',
    'services.features.direction': 'Work direction',
    'services.features.coordination': 'Trade coordination',
    'services.features.quality': 'Quality control',
    'services.features.reception': 'Work reception',
    
    // News
    'news.title': 'News',
    'news.subtitle': 'Follow the latest news from the agency, our publications and ongoing projects',
    'news.read.more': 'Read more',
    'news.newsletter.title': 'Stay informed of our news',
    'news.newsletter.subtitle': 'Subscribe to our newsletter to receive our latest news and projects',
    'news.newsletter.placeholder': 'Your email address',
    'news.newsletter.button': 'Subscribe',
    
    // Contact
    'contact.title': 'Contact',
    'contact.subtitle': 'Let\'s discuss your architectural project. I would be delighted to accompany you in its realization.',
    'contact.form.title': 'Write to me',
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.message': 'Message',
    'contact.form.send': 'Send',
    'contact.form.success.title': 'Message sent!',
    'contact.form.success.message': 'Thank you for your message. I will respond to you as soon as possible.',
    'contact.info.title': 'Information',
    'contact.info.address': 'Address',
    'contact.info.phone': 'Phone',
    'contact.info.email': 'Email',
    'contact.location.title': 'Location',
    'contact.location.placeholder': 'Interactive map',
    'contact.hours.title': 'Hours',
    'contact.hours.weekdays': 'Monday - Friday',
    'contact.hours.saturday': 'Saturday',
    'contact.hours.sunday': 'Sunday',
    'contact.hours.closed': 'Closed',
    
    // Footer
    'footer.follow': 'Follow us',
    'footer.copyright': '© 2023 Marie Dubois Architect. All rights reserved.',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.previous': 'Previous',
    'common.close': 'Close',
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'fr';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['fr']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};