import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navigation } from './components/navigation';
import { Homepage } from './components/homepage';
import { ExploreMap } from './components/explore-map';
import { ItineraryGenerator } from './components/itinerary-generator';
import { VirtualGuide } from './components/virtual-guide';
import { CulturalCrafts } from './components/cultural-crafts';
import { Community } from './components/community';
import { Analytics } from './components/analytics';
import { OfflineBanner } from './components/offline-banner';
import { Toaster } from './components/ui/sonner';
import { ThemeProvider } from './components/providers/theme-provider';
import { LanguageProvider, useLanguage } from './components/providers/language-provider';
import { SkipLinks } from './components/ui/accessibility';
import { WithTTS } from './components/ui/text-to-speech';

function AppContent() {
  const [currentSection, setCurrentSection] = useState('home');
  const [isVirtualGuideOpen, setIsVirtualGuideOpen] = useState(false);

  const pageVariants = {
    initial: { 
      opacity: 0, 
      y: 50,
      scale: 0.95,
      rotateX: 10
    },
    in: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      rotateX: 0
    },
    out: { 
      opacity: 0, 
      y: -50,
      scale: 0.95,
      rotateX: -10
    }
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.6
  };

  const renderCurrentSection = () => {
    const sectionKey = currentSection;
    
    const getSectionComponent = () => {
      switch (currentSection) {
        case 'home':
          return <Homepage onSectionChange={setCurrentSection} />;
        case 'explore-map':
          return <ExploreMap />;
        case 'itinerary':
          return <ItineraryGenerator />;
        case 'crafts':
          return <CulturalCrafts />;
        case 'hidden-gems':
          return <Homepage onSectionChange={setCurrentSection} />;
        case 'community':
          return <Community />;
        // case 'analytics':
        //   return <Analytics />;
        case 'about':
          return <AboutSection onSectionChange={setCurrentSection} />;
        default:
          return <Homepage onSectionChange={setCurrentSection} />;
      }
    };

    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={sectionKey}
          initial="initial"
          animate="in"
          exit="out"
          variants={pageVariants}
          transition={pageTransition}
          className="perspective-1000"
        >
          {getSectionComponent()}
        </motion.div>
      </AnimatePresence>
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground perspective-2000 transition-colors duration-300">
      {/* Skip Links for Accessibility */}
      <SkipLinks />
      <motion.div
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
      >
        <Navigation 
          currentSection={currentSection} 
          onSectionChange={setCurrentSection} 
        />
      </motion.div>
      
      <main id="main-content" className="relative transform-3d">
        {renderCurrentSection()}
        
        {/* Offline Banner - Show on homepage */}
        <AnimatePresence>
          {currentSection === 'home' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 100 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 100 }}
              transition={{ duration: 0.5, delay: 1 }}
            >
              <OfflineBanner />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Virtual Guide Chatbot */}
      <VirtualGuide 
        isOpen={isVirtualGuideOpen}
        onToggle={() => setIsVirtualGuideOpen(!isVirtualGuideOpen)}
      />

      {/* Toast Notifications */}
      <Toaster />

      {/* Floating 3D Background Elements */}
      <motion.div
        className="fixed top-20 right-10 w-20 h-20 bg-gradient-to-r from-primary/10 to-chart-2/10 rounded-full blur-xl"
        animate={{
          y: [0, -20, 0],
          rotateY: [0, 180, 360],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="fixed bottom-32 left-10 w-16 h-16 bg-gradient-to-r from-chart-3/10 to-primary/10 rounded-full blur-xl"
        animate={{
          y: [0, 20, 0],
          rotateX: [0, 180, 360],
          scale: [1, 0.9, 1]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}

// About Section Component
function AboutSection({ onSectionChange }: { onSectionChange: (section: string) => void }) {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16 px-4 perspective-1000">
      <div className="container mx-auto max-w-4xl">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          <WithTTS text={t('about.title')} ttsPosition="top-right">
            <motion.h1 
              className="text-5xl font-semibold text-foreground mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {t('about.title')}
            </motion.h1>
          </WithTTS>
          <WithTTS text={t('about.subtitle')} ttsPosition="top-right">
            <motion.p 
              className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {t('about.subtitle')}
            </motion.p>
          </WithTTS>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50, rotateY: -10 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="transform-3d"
          >
            <WithTTS text={t('about.mission.title')} ttsPosition="top-right">
              <h2 className="text-3xl font-bold text-foreground mb-6">{t('about.mission.title')}</h2>
            </WithTTS>
            <WithTTS text="Xplor Bharat is a comprehensive smart tourism platform designed to showcase the untamed beauty of Jharkhand state. We combine cutting-edge AI technology with local community insights to provide personalized travel experiences while promoting sustainable tourism." ttsPosition="top-right">
              <p className="text-muted-foreground leading-relaxed mb-4">
                Xplor Bharat is a comprehensive smart tourism platform designed to showcase the untamed beauty 
                of Jharkhand state. We combine cutting-edge AI technology with local community insights to provide 
                personalized travel experiences while promoting sustainable tourism.
              </p>
            </WithTTS>
            <WithTTS text="Our platform serves as a bridge between travelers and the authentic cultural heritage of Jharkhand's tribal communities, ensuring that tourism benefits local economies while preserving traditional ways of life." ttsPosition="top-right">
              <p className="text-muted-foreground leading-relaxed">
                Our platform serves as a bridge between travelers and the authentic cultural heritage of Jharkhand's 
                tribal communities, ensuring that tourism benefits local economies while preserving traditional ways of life.
              </p>
            </WithTTS>
          </motion.div>
          <motion.div 
            className="bg-gradient-to-r from-primary to-pink-500 text-white p-8 rounded-2xl shadow-lg card-3d"
            initial={{ opacity: 0, x: 50, rotateY: 10 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            whileHover={{ 
              scale: 1.05, 
              rotateY: 5,
              boxShadow: "0 25px 50px rgba(255, 56, 92, 0.3)"
            }}
          >
            <WithTTS text={t('about.statistics.title')} ttsPosition="top-right">
              <h3 className="text-2xl font-bold mb-4">{t('about.statistics.title')}</h3>
            </WithTTS>
            <div className="space-y-3">
              <motion.div 
                className="flex justify-between"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
              >
                <span>Tourist Destinations</span>
                <span className="font-bold">50+</span>
              </motion.div>
              <motion.div 
                className="flex justify-between"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 }}
              >
                <span>Tribal Communities</span>
                <span className="font-bold">32</span>
              </motion.div>
              <motion.div 
                className="flex justify-between"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
              >
                <span>Waterfalls Mapped</span>
                <span className="font-bold">25+</span>
              </motion.div>
              <motion.div 
                className="flex justify-between"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3 }}
              >
                <span>Cultural Festivals</span>
                <span className="font-bold">15+</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 perspective-1000">
          {[
            {
              icon: "🤖",
              title: t('about.features.ai'),
              description: "Advanced AI algorithms create personalized itineraries based on your preferences and interests",
              gradient: "from-blue-50 to-blue-100",
              delay: 1.4
            },
            {
              icon: "🌱",
              title: t('about.features.sustainable'),
              description: "Promoting eco-friendly tourism practices that benefit local communities and preserve nature",
              gradient: "from-green-50 to-green-100",
              delay: 1.6
            },
            {
              icon: "🤝",
              title: t('about.features.community'),
              description: "Built with insights from local communities, ensuring authentic and respectful cultural experiences",
              gradient: "from-purple-50 to-purple-100",
              delay: 1.8
            }
          ].map((feature, index) => (
            <motion.div 
              key={index}
              className="text-center p-8 bg-white rounded-2xl border border-gray-200 card-3d cursor-pointer"
              initial={{ opacity: 0, y: 50, rotateX: 20 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.6, delay: feature.delay }}
              whileHover={{ 
                y: -12,
                rotateX: 8,
                rotateY: 5,
                boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
              }}
            >
              <motion.div 
                className={`bg-gradient-to-br ${feature.gradient} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm`}
                whileHover={{ 
                  scale: 1.1,
                  rotateY: 180
                }}
                transition={{ duration: 0.3 }}
              >
                <span className="text-3xl">{feature.icon}</span>
              </motion.div>
              <WithTTS text={feature.title} ttsPosition="top-right">
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
              </WithTTS>
              <WithTTS text={feature.description} ttsPosition="top-right">
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </WithTTS>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="bg-gradient-to-r from-primary/5 to-pink-50 p-12 rounded-3xl text-center mb-16 border border-primary/10 card-3d"
          initial={{ opacity: 0, scale: 0.9, rotateX: 15 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 2 }}
          whileHover={{ 
            scale: 1.02,
            rotateX: 2,
            boxShadow: "0 30px 60px rgba(255, 56, 92, 0.1)"
          }}
        >
          <WithTTS text="Experience Jharkhand Like Never Before" ttsPosition="top-right">
            <motion.h2 
              className="text-4xl font-semibold text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 2.2 }}
            >
              Experience Jharkhand Like Never Before
            </motion.h2>
          </WithTTS>
          <WithTTS text="From cascading waterfalls to vibrant tribal festivals, from ancient crafts to modern sustainable practices - discover the soul of Jharkhand through our comprehensive platform." ttsPosition="top-right">
            <motion.p 
              className="text-muted-foreground mb-8 max-w-3xl mx-auto text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 2.4 }}
            >
              From cascading waterfalls to vibrant tribal festivals, from ancient crafts to modern sustainable practices - 
              discover the soul of Jharkhand through our comprehensive platform.
            </motion.p>
          </WithTTS>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.6 }}
          >
            <motion.button 
              onClick={() => onSectionChange('itinerary')}
              className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              whileHover={{ 
                scale: 1.05, 
                y: -2,
                boxShadow: "0 20px 40px rgba(255, 56, 92, 0.3)",
                rotateX: 5
              }}
              whileTap={{ scale: 0.98 }}
              aria-label="Start planning your journey to Jharkhand"
            >
              Start Planning Your Journey
            </motion.button>
            <motion.button 
              onClick={() => onSectionChange('community')}
              className="bg-background text-primary border-2 border-primary hover:bg-primary/5 px-8 py-4 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              whileHover={{ 
                scale: 1.05, 
                y: -2,
                boxShadow: "0 20px 40px rgba(255, 56, 92, 0.2)",
                rotateX: 5
              }}
              whileTap={{ scale: 0.98 }}
              aria-label="Join the Xplor Bharat community"
            >
              Join Our Community
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.8 }}
        >
          <WithTTS text="Built for Smart India Hackathon 2024" ttsPosition="top-right">
            <motion.h2 
              className="text-2xl font-bold text-foreground mb-4"
              whileHover={{ scale: 1.05 }}
            >
              Built for Smart India Hackathon 2024
            </motion.h2>
          </WithTTS>
          <WithTTS text="This platform demonstrates the potential of technology to transform tourism while preserving cultural heritage and promoting sustainable development in Jharkhand." ttsPosition="top-right">
            <motion.p 
              className="text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 3 }}
            >
              This platform demonstrates the potential of technology to transform tourism while preserving cultural heritage 
              and promoting sustainable development in Jharkhand.
            </motion.p>
          </WithTTS>
        </motion.div>
      </div>
    </div>
  );
}