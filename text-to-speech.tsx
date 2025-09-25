import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './button';
import { Volume2, VolumeX, Loader2 } from 'lucide-react';
import { useLanguage } from '../providers/language-provider';

interface TextToSpeechProps {
  text: string;
  className?: string;
  size?: 'sm' | 'default' | 'lg';
  showLabel?: boolean;
}

export function TextToSpeech({ text, className = '', size = 'default', showLabel = false }: TextToSpeechProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const { t, language } = useLanguage();

  // Check if Speech Synthesis is supported
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const getVoiceForLanguage = (lang: string) => {
    if (!isSupported) return null;
    
    const voices = window.speechSynthesis.getVoices();
    
    // Language to voice mapping
    const languageMap: Record<string, string[]> = {
      'en': ['en-US', 'en-GB', 'en'],
      'hi': ['hi-IN', 'hi'],
      'es': ['es-ES', 'es-MX', 'es'],
      'fr': ['fr-FR', 'fr-CA', 'fr']
    };
    
    const preferredLangs = languageMap[lang] || ['en-US', 'en'];
    
    for (const preferredLang of preferredLangs) {
      const voice = voices.find(voice => 
        voice.lang.toLowerCase().startsWith(preferredLang.toLowerCase())
      );
      if (voice) return voice;
    }
    
    // Fallback to any available voice
    return voices[0] || null;
  };

  const speak = async () => {
    if (!isSupported || !text.trim()) return;

    try {
      setIsLoading(true);
      
      // Stop any ongoing speech
      window.speechSynthesis.cancel();
      
      // Wait for voices to be loaded
      let voices = window.speechSynthesis.getVoices();
      if (voices.length === 0) {
        await new Promise(resolve => {
          const loadVoices = () => {
            voices = window.speechSynthesis.getVoices();
            if (voices.length > 0) {
              window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
              resolve(voices);
            }
          };
          window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
          // Fallback timeout
          setTimeout(() => {
            window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
            resolve(voices);
          }, 1000);
        });
      }
      
      const utterance = new SpeechSynthesisUtterance(text);
      const voice = getVoiceForLanguage(language);
      
      if (voice) {
        utterance.voice = voice;
      }
      
      utterance.lang = language === 'hi' ? 'hi-IN' : 
                      language === 'es' ? 'es-ES' : 
                      language === 'fr' ? 'fr-FR' : 'en-US';
      
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      
      utterance.onstart = () => {
        setIsLoading(false);
        setIsPlaying(true);
      };
      
      utterance.onend = () => {
        setIsPlaying(false);
        utteranceRef.current = null;
      };
      
      utterance.onerror = () => {
        setIsLoading(false);
        setIsPlaying(false);
        utteranceRef.current = null;
      };
      
      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
      
    } catch (error) {
      console.error('TTS Error:', error);
      setIsLoading(false);
      setIsPlaying(false);
    }
  };

  const stop = () => {
    if (!isSupported) return;
    
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setIsLoading(false);
    utteranceRef.current = null;
  };

  const toggle = () => {
    if (isPlaying) {
      stop();
    } else {
      speak();
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (utteranceRef.current) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!isSupported) {
    return null; // Don't render anything if TTS is not supported
  }

  const buttonSize = size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'default';
  const iconSize = size === 'sm' ? 'h-3 w-3' : size === 'lg' ? 'h-5 w-5' : 'h-4 w-4';

  return (
    <motion.div 
      className={`inline-flex items-center gap-2 ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Button
          variant="ghost" 
          size={buttonSize}
          onClick={toggle}
          disabled={isLoading}
          className="text-muted-foreground hover:text-foreground transition-colors duration-200 p-2"
          aria-label={isPlaying ? t('a11y.tts.stop') : t('a11y.tts.play')}
          title={isPlaying ? t('a11y.tts.stop') : t('a11y.tts.play')}
        >
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, rotate: 0 }}
                animate={{ opacity: 1, rotate: 360 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, repeat: Infinity, ease: "linear" }}
              >
                <Loader2 className={iconSize} />
              </motion.div>
            ) : isPlaying ? (
              <motion.div
                key="playing"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  rotate: [0, 5, -5, 0]
                }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ 
                  duration: 0.2,
                  rotate: { duration: 1, repeat: Infinity, ease: "easeInOut" }
                }}
              >
                <VolumeX className={iconSize} />
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
              >
                <Volume2 className={iconSize} />
              </motion.div>
            )}
          </AnimatePresence>
        </Button>
      </motion.div>
      
      {showLabel && (
        <motion.span 
          className="text-xs text-muted-foreground"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2, delay: 0.1 }}
        >
          {isLoading ? t('tts.loading') :
           isPlaying ? t('tts.playing') : 
           t('a11y.tts.play')}
        </motion.span>
      )}
    </motion.div>
  );
}

// Higher-order component to add TTS to any text element
interface WithTTSProps {
  children: React.ReactNode;
  text?: string;
  className?: string;
  ttsSize?: 'sm' | 'default' | 'lg';
  ttsPosition?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'inline';
}

export function WithTTS({ 
  children, 
  text, 
  className = '',
  ttsSize = 'sm',
  ttsPosition = 'top-right'
}: WithTTSProps) {
  const [extractedText, setExtractedText] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (text) {
      setExtractedText(text);
    } else if (containerRef.current) {
      // Extract text content from children
      const textContent = containerRef.current.textContent || '';
      setExtractedText(textContent);
    }
  }, [text, children]);

  const positionClasses = {
    'top-right': 'absolute top-1 right-1',
    'top-left': 'absolute top-1 left-1',
    'bottom-right': 'absolute bottom-1 right-1',
    'bottom-left': 'absolute bottom-1 left-1',
    'inline': 'inline-flex ml-2'
  };

  if (ttsPosition === 'inline') {
    return (
      <div className={`inline-flex items-start gap-2 ${className}`} ref={containerRef}>
        {children}
        <TextToSpeech text={extractedText} size={ttsSize} />
      </div>
    );
  }

  return (
    <div className={`relative ${className}`} ref={containerRef}>
      {children}
      <div className={positionClasses[ttsPosition]}>
        <TextToSpeech text={extractedText} size={ttsSize} />
      </div>
    </div>
  );
}