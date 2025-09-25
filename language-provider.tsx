import React, { createContext, useContext, useState } from 'react';

export type SupportedLanguage = 'en' | 'hi' | 'es' | 'fr';

interface LanguageContextType {
  language: SupportedLanguage;
  setLanguage: (language: SupportedLanguage) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.explore': 'Explore Map',
    'nav.itinerary': 'Itinerary Generator',
    'nav.crafts': 'Local Crafts',
    'nav.hidden-gems': 'Hidden Gems',
    'nav.community': 'Community',
    'nav.about': 'About Us',
    'nav.language': 'Language',
    'nav.theme.light': 'Light Mode',
    'nav.theme.dark': 'Dark Mode',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'Error occurred',
    'common.success': 'Success',
    'common.close': 'Close',
    'common.open': 'Open',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.continue': 'Continue',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.submit': 'Submit',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.sort': 'Sort',
    'common.view': 'View',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.share': 'Share',
    'common.like': 'Like',
    'common.comment': 'Comment',
    
    // Homepage
    'home.hero.title': 'Discover the Untamed Beauty of Jharkhand',
    'home.hero.subtitle': 'Your AI-powered companion for exploring pristine waterfalls, vibrant tribal culture, and sustainable eco-tourism experiences.',
    'home.hero.cta': 'Start Your Journey',
    'home.popular.title': 'Popular Destinations',
    'home.features.title': 'Why Choose Xplor Bharat?',
    
    // Virtual Guide
    'guide.title': 'Virtual Guide',
    'guide.placeholder': 'Ask me anything about Jharkhand...',
    'guide.send': 'Send',
    'guide.welcome': 'Hello! I\'m your virtual guide. How can I help you explore Jharkhand today?',
    
    // About
    'about.title': 'About Xplor Bharat',
    'about.subtitle': 'Your AI-powered companion for exploring the natural beauty and rich culture of Jharkhand through India\'s most innovative travel platform',
    'about.mission.title': 'Our Mission',
    'about.statistics.title': 'Key Statistics',
    'about.features.ai': 'AI-Powered',
    'about.features.sustainable': 'Sustainable',
    'about.features.community': 'Community-Driven',
    
    // Accessibility
    'a11y.menu.toggle': 'Toggle navigation menu',
    'a11y.theme.toggle': 'Toggle theme',
    'a11y.language.select': 'Select language',
    'a11y.tts.play': 'Listen to this content',
    'a11y.tts.stop': 'Stop audio',
    'a11y.tts.speaking': 'Currently speaking',
    'a11y.skip.content': 'Skip to main content',
    'a11y.close.dialog': 'Close dialog',
    'a11y.open.menu': 'Open menu',
    
    // TTS
    'tts.loading': 'Loading audio...',
    'tts.error': 'Audio not available',
    'tts.playing': 'Playing audio',
    'tts.paused': 'Audio paused',
  },
  hi: {
    // Navigation
    'nav.home': 'होम',
    'nav.explore': 'नक्शा देखें',
    'nav.itinerary': 'यात्रा योजना',
    'nav.crafts': 'स्थानीय शिल्प',
    'nav.hidden-gems': 'छुपे हुए रत्न',
    'nav.community': 'समुदाय',
    'nav.about': 'हमारे बारे में',
    'nav.language': 'भाषा',
    'nav.theme.light': 'लाइट मोड',
    'nav.theme.dark': 'डार्क मोड',
    
    // Common
    'common.loading': 'लोड हो रहा है...',
    'common.error': 'त्रुटि हुई',
    'common.success': 'सफल',
    'common.close': 'बंद करें',
    'common.open': 'खोलें',
    'common.save': 'सेव करें',
    'common.cancel': 'रद्द करें',
    'common.continue': 'आगे बढ़ें',
    'common.back': 'वापस',
    'common.next': 'अगला',
    'common.submit': 'जमा करें',
    'common.search': 'खोजें',
    'common.filter': 'फिल्टर',
    'common.sort': 'क्रमबद्ध करें',
    'common.view': 'देखें',
    'common.edit': 'संपादित करें',
    'common.delete': 'हटाएं',
    'common.share': 'साझा करें',
    'common.like': 'पसंद',
    'common.comment': 'टिप्पणी',
    
    // Homepage
    'home.hero.title': 'झारखंड की अछूती सुंदरता की खोज करें',
    'home.hero.subtitle': 'प्राकृतिक झरनों, जीवंत आदिवासी संस्कृति और टिकाऊ पर्यटन अनुभवों की खोज के लिए आपका AI-संचालित साथी।',
    'home.hero.cta': 'अपनी यात्रा शुरू करें',
    'home.popular.title': 'लोकप्रिय गंतव्य',
    'home.features.title': 'Xplor Bharat क्यों चुनें?',
    
    // Virtual Guide
    'guide.title': 'वर्चुअल गाइड',
    'guide.placeholder': 'झारखंड के बारे में कुछ भी पूछें...',
    'guide.send': 'भेजें',
    'guide.welcome': 'नमस्ते! मैं आपका वर्चुअल गाइड हूं। आज झारखंड की खोज में मैं आपकी कैसे मदद कर सकता हूं?',
    
    // About
    'about.title': 'Xplor Bharat के बारे में',
    'about.subtitle': 'भारत के सबसे नवाचार यात्रा प्लेटफॉर्म के माध्यम से झारखंड की प्राकृतिक सुंदरता और समृद्ध संस्कृति की खोज के लिए आपका AI-संचालित साथी',
    'about.mission.title': 'हमारा मिशन',
    'about.statistics.title': 'मुख्य आंकड़े',
    'about.features.ai': 'AI-संचालित',
    'about.features.sustainable': 'टिकाऊ',
    'about.features.community': 'समुदाय-संचालित',
    
    // Accessibility
    'a11y.menu.toggle': 'नेवीगेशन मेनू टॉगल करें',
    'a11y.theme.toggle': 'थीम टॉगल करें',
    'a11y.language.select': 'भाषा चुनें',
    'a11y.tts.play': 'इस सामग्री को सुनें',
    'a11y.tts.stop': 'ऑडियो बंद करें',
    'a11y.tts.speaking': 'वर्तमान में बोल रहा है',
    'a11y.skip.content': 'मुख्य सामग्री पर जाएं',
    'a11y.close.dialog': 'डायलॉग बंद करें',
    'a11y.open.menu': 'मेनू खोलें',
    
    // TTS
    'tts.loading': 'ऑडियो लोड हो रहा है...',
    'tts.error': 'ऑडियो उपलब्ध नहीं',
    'tts.playing': 'ऑडियो चल रहा है',
    'tts.paused': 'ऑडियो रुका हुआ है',
  },
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.explore': 'Explorar Mapa',
    'nav.itinerary': 'Generador de Itinerarios',
    'nav.crafts': 'Artesanías Locales',
    'nav.hidden-gems': 'Joyas Ocultas',
    'nav.community': 'Comunidad',
    'nav.about': 'Acerca de',
    'nav.language': 'Idioma',
    'nav.theme.light': 'Modo Claro',
    'nav.theme.dark': 'Modo Oscuro',
    
    // Common
    'common.loading': 'Cargando...',
    'common.error': 'Error ocurrido',
    'common.success': 'Éxito',
    'common.close': 'Cerrar',
    'common.open': 'Abrir',
    'common.save': 'Guardar',
    'common.cancel': 'Cancelar',
    'common.continue': 'Continuar',
    'common.back': 'Volver',
    'common.next': 'Siguiente',
    'common.submit': 'Enviar',
    'common.search': 'Buscar',
    'common.filter': 'Filtrar',
    'common.sort': 'Ordenar',
    'common.view': 'Ver',
    'common.edit': 'Editar',
    'common.delete': 'Eliminar',
    'common.share': 'Compartir',
    'common.like': 'Me gusta',
    'common.comment': 'Comentario',
    
    // Homepage
    'home.hero.title': 'Descubre la Belleza Salvaje de Jharkhand',
    'home.hero.subtitle': 'Tu compañero potenciado por IA para explorar cascadas prístinas, cultura tribal vibrante y experiencias de ecoturismo sostenible.',
    'home.hero.cta': 'Comienza tu Viaje',
    'home.popular.title': 'Destinos Populares',
    'home.features.title': '¿Por qué elegir Xplor Bharat?',
    
    // Virtual Guide
    'guide.title': 'Guía Virtual',
    'guide.placeholder': 'Pregúntame cualquier cosa sobre Jharkhand...',
    'guide.send': 'Enviar',
    'guide.welcome': '¡Hola! Soy tu guía virtual. ¿Cómo puedo ayudarte a explorar Jharkhand hoy?',
    
    // About
    'about.title': 'Acerca de Xplor Bharat',
    'about.subtitle': 'Tu compañero potenciado por IA para explorar la belleza natural y rica cultura de Jharkhand a través de la plataforma de viajes más innovadora de India',
    'about.mission.title': 'Nuestra Misión',
    'about.statistics.title': 'Estadísticas Clave',
    'about.features.ai': 'Potenciado por IA',
    'about.features.sustainable': 'Sostenible',
    'about.features.community': 'Impulsado por la Comunidad',
    
    // Accessibility
    'a11y.menu.toggle': 'Alternar menú de navegación',
    'a11y.theme.toggle': 'Alternar tema',
    'a11y.language.select': 'Seleccionar idioma',
    'a11y.tts.play': 'Escuchar este contenido',
    'a11y.tts.stop': 'Detener audio',
    'a11y.tts.speaking': 'Actualmente hablando',
    'a11y.skip.content': 'Saltar al contenido principal',
    'a11y.close.dialog': 'Cerrar diálogo',
    'a11y.open.menu': 'Abrir menú',
    
    // TTS
    'tts.loading': 'Cargando audio...',
    'tts.error': 'Audio no disponible',
    'tts.playing': 'Reproduciendo audio',
    'tts.paused': 'Audio pausado',
  },
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.explore': 'Explorer la Carte',
    'nav.itinerary': 'Générateur d\'Itinéraires',
    'nav.crafts': 'Artisanat Local',
    'nav.hidden-gems': 'Joyaux Cachés',
    'nav.community': 'Communauté',
    'nav.about': 'À Propos',
    'nav.language': 'Langue',
    'nav.theme.light': 'Mode Clair',
    'nav.theme.dark': 'Mode Sombre',
    
    // Common
    'common.loading': 'Chargement...',
    'common.error': 'Erreur survenue',
    'common.success': 'Succès',
    'common.close': 'Fermer',
    'common.open': 'Ouvrir',
    'common.save': 'Sauvegarder',
    'common.cancel': 'Annuler',
    'common.continue': 'Continuer',
    'common.back': 'Retour',
    'common.next': 'Suivant',
    'common.submit': 'Soumettre',
    'common.search': 'Rechercher',
    'common.filter': 'Filtrer',
    'common.sort': 'Trier',
    'common.view': 'Voir',
    'common.edit': 'Modifier',
    'common.delete': 'Supprimer',
    'common.share': 'Partager',
    'common.like': 'J\'aime',
    'common.comment': 'Commentaire',
    
    // Homepage
    'home.hero.title': 'Découvrez la Beauté Sauvage du Jharkhand',
    'home.hero.subtitle': 'Votre compagnon alimenté par l\'IA pour explorer les cascades pristines, la culture tribale vibrante et les expériences d\'écotourisme durable.',
    'home.hero.cta': 'Commencez votre Voyage',
    'home.popular.title': 'Destinations Populaires',
    'home.features.title': 'Pourquoi choisir Xplor Bharat?',
    
    // Virtual Guide
    'guide.title': 'Guide Virtuel',
    'guide.placeholder': 'Demandez-moi tout sur le Jharkhand...',
    'guide.send': 'Envoyer',
    'guide.welcome': 'Bonjour! Je suis votre guide virtuel. Comment puis-je vous aider à explorer le Jharkhand aujourd\'hui?',
    
    // About
    'about.title': 'À Propos de Xplor Bharat',
    'about.subtitle': 'Votre compagnon alimenté par l\'IA pour explorer la beauté naturelle et la riche culture du Jharkhand à travers la plateforme de voyage la plus innovante d\'Inde',
    'about.mission.title': 'Notre Mission',
    'about.statistics.title': 'Statistiques Clés',
    'about.features.ai': 'Alimenté par l\'IA',
    'about.features.sustainable': 'Durable',
    'about.features.community': 'Communautaire',
    
    // Accessibility
    'a11y.menu.toggle': 'Basculer le menu de navigation',
    'a11y.theme.toggle': 'Basculer le thème',
    'a11y.language.select': 'Sélectionner la langue',
    'a11y.tts.play': 'Écouter ce contenu',
    'a11y.tts.stop': 'Arrêter l\'audio',
    'a11y.tts.speaking': 'Actuellement en cours de lecture',
    'a11y.skip.content': 'Aller au contenu principal',
    'a11y.close.dialog': 'Fermer le dialogue',
    'a11y.open.menu': 'Ouvrir le menu',
    
    // TTS
    'tts.loading': 'Chargement audio...',
    'tts.error': 'Audio non disponible',
    'tts.playing': 'Lecture audio',
    'tts.paused': 'Audio en pause',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<SupportedLanguage>(() => {
    if (typeof window !== 'undefined') {
      const savedLanguage = localStorage.getItem('xplor-language') as SupportedLanguage;
      if (savedLanguage && Object.keys(translations).includes(savedLanguage)) {
        return savedLanguage;
      }
      
      // Check browser language
      const browserLang = navigator.language.split('-')[0] as SupportedLanguage;
      if (Object.keys(translations).includes(browserLang)) {
        return browserLang;
      }
    }
    return 'en';
  });

  const handleSetLanguage = (newLanguage: SupportedLanguage) => {
    setLanguage(newLanguage);
    if (typeof window !== 'undefined') {
      localStorage.setItem('xplor-language', newLanguage);
    }
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export const languageNames = {
  en: 'English',
  hi: 'हिन्दी',
  es: 'Español',
  fr: 'Français'
};