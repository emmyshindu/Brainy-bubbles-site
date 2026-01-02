/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect, createContext, useContext, useRef } from 'react';
import { Menu, X, Youtube, Gamepad2, Mic2, Image, MessageSquare, HelpCircle, Settings } from 'lucide-react';
import { VideosSection, GamesSection, SingAlongSection, ImagesSection, ParentsReviewSection, QnASection } from './components/Sections';
import { CharacterPopUp } from './components/CharacterPopUp';

// Placeholder images for characters (replace with actual assets)
const brainyBearImg = 'https://storage.googleapis.com/aistudio-template-assets/brainybubbles/bear.png'; // Example placeholder
const luluImg = 'https://storage.googleapis.com/aistudio-template-assets/brainybubbles/rabbit.png'; // Example placeholder
const sonnyImg = 'https://storage.googleapis.com/aistudio-template-assets/brainybubbles/fox.png'; // Example placeholder
const lilaImg = 'https://storage.googleapis.com/aistudio-template-assets/brainybubbles/cat.png'; // Example placeholder
const giraffeImg = 'https://storage.googleapis.com/aistudio-template-assets/brainybubbles/giraffe.png'; // Example placeholder

interface CustomizationContextType {
  isCustomizationMode: boolean;
  toggleCustomizationMode: () => void;
}

const CustomizationContext = createContext<CustomizationContextType | undefined>(undefined);

export const useCustomization = () => {
  const context = useContext(CustomizationContext);
  if (context === undefined) {
    throw new Error('useCustomization must be used within a CustomizationProvider');
  }
  return context;
};


const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isCustomizationMode, setIsCustomizationMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleCustomizationMode = () => {
    setIsCustomizationMode(prev => {
      const newState = !prev;
      if (newState) {
        console.warn("Customization Mode activated. Changes are not persistent and will be lost on page refresh without a backend.");
      }
      return newState;
    });
  };

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80; // Adjust for fixed header height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const navItems = [
    { id: 'videos', label: 'Videos', icon: Youtube },
    { id: 'games', label: 'Games', icon: Gamepad2 },
    { id: 'sing-along', label: 'Sing-Along', icon: Mic2 },
    { id: 'images', label: 'Images', icon: Image },
    { id: 'parents-review', label: 'Parents Review', icon: MessageSquare },
    { id: 'q-a', label: 'Q & A', icon: HelpCircle },
  ];

  return (
    <CustomizationContext.Provider value={{ isCustomizationMode, toggleCustomizationMode }}>
      <div className="min-h-screen bg-bubble-bg-light text-bubble-text-dark selection:bg-bubble-accent1 selection:text-bubble-text-dark font-sans relative">
        
        {/* Character Pop-ups (hidden in customization mode) */}
        {!isCustomizationMode && (
          <>
            <CharacterPopUp imageSrc={brainyBearImg} alt="Brainy Bear" initialDelayMs={1000} intervalMs={12000} durationMs={6000} />
            <CharacterPopUp imageSrc={luluImg} alt="Lulu" initialDelayMs={3000} intervalMs={15000} durationMs={5000} />
            <CharacterPopUp imageSrc={sonnyImg} alt="Sonny" initialDelayMs={5000} intervalMs={18000} durationMs={7000} />
            <CharacterPopUp imageSrc={lilaImg} alt="Lila" initialDelayMs={2000} intervalMs={10000} durationMs={4000} />
            <CharacterPopUp imageSrc={giraffeImg} alt="Giraffe" initialDelayMs={7000} intervalMs={20000} durationMs={8000} />
          </>
        )}

        {/* Navigation */}
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-4'}`}>
          <div className="container mx-auto px-6 flex justify-between items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <img src={brainyBearImg} alt="BrainyBubbles Logo" className="w-10 h-10 object-contain" />
              <span className={`font-bold text-xl tracking-wide text-bubble-primary transition-opacity ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
                BRAINYBUBBLES
              </span>
            </div>
            
            <div className="hidden lg:flex items-center gap-6 text-sm font-medium tracking-wide text-bubble-text-dark">
              {navItems.map((item) => (
                <a 
                  key={item.id} 
                  href={`#${item.id}`} 
                  onClick={scrollToSection(item.id)} 
                  className="hover:text-bubble-primary transition-colors cursor-pointer uppercase flex items-center gap-2"
                >
                  <item.icon size={18} /> {item.label}
                </a>
              ))}
              <button
                onClick={toggleCustomizationMode}
                className={`px-4 py-2 rounded-full font-semibold text-sm transition-all shadow-md flex items-center gap-2
                  ${isCustomizationMode ? 'bg-bubble-primary text-white scale-105' : 'bg-bubble-accent1 text-bubble-text-dark hover:bg-bubble-accent1/80'}`}
                aria-pressed={isCustomizationMode}
                title={isCustomizationMode ? "Exit Customization Mode" : "Enter Customization Mode"}
              >
                <Settings size={18} /> {isCustomizationMode ? "Exit" : "Customize"}
              </button>
            </div>

            <button className="lg:hidden text-bubble-primary p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation menu">
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="fixed inset-0 z-40 bg-bubble-bg-light flex flex-col items-center justify-center gap-6 text-xl animate-fade-in">
              <button className="absolute top-4 right-4 text-bubble-primary p-2" onClick={() => setMenuOpen(false)} aria-label="Close navigation menu">
                  <X size={32} />
              </button>
              {navItems.map((item) => (
                <a 
                  key={item.id} 
                  href={`#${item.id}`} 
                  onClick={scrollToSection(item.id)} 
                  className="hover:text-bubble-primary transition-colors cursor-pointer uppercase flex items-center gap-3 py-2"
                >
                  <item.icon size={24} /> {item.label}
                </a>
              ))}
              <button
                onClick={() => { toggleCustomizationMode(); setMenuOpen(false); }}
                className={`px-8 py-3 rounded-full font-semibold text-xl transition-all shadow-lg flex items-center gap-3 mt-4
                  ${isCustomizationMode ? 'bg-bubble-primary text-white scale-105' : 'bg-bubble-accent1 text-bubble-text-dark hover:bg-bubble-accent1/80'}`}
                aria-pressed={isCustomizationMode}
                title={isCustomizationMode ? "Exit Customization Mode" : "Enter Customization Mode"}
              >
                <Settings size={28} /> {isCustomizationMode ? "Exit Customization" : "Customize Site"}
              </button>
          </div>
        )}

        {/* Customization Toolbar (Desktop Only) */}
        {isCustomizationMode && (
          <div className="fixed right-4 top-1/2 -translate-y-1/2 z-[100] bg-white p-4 rounded-lg shadow-xl border-2 border-bubble-primary animate-fade-in hidden lg:block">
            <h3 className="font-bold text-lg text-bubble-primary mb-3">Customization Mode</h3>
            <p className="text-sm text-bubble-text-light mb-4">Click elements to edit. Drag images to reorder.</p>
            <button
              onClick={toggleCustomizationMode}
              className="px-4 py-2 bg-bubble-primary text-white rounded-full text-sm hover:bg-bubble-primary/80 transition-all w-full"
            >
              Exit Customization
            </button>
          </div>
        )}

        {/* Hero Section */}
        <header className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-bubble-primary to-bubble-secondary text-white py-20">
          <div className="absolute inset-0 z-0 opacity-20">
              <div className="w-64 h-64 rounded-full bg-bubble-accent1 blur-[100px] absolute top-10 left-10 animate-blob"></div>
              <div className="w-80 h-80 rounded-full bg-bubble-accent2 blur-[120px] absolute bottom-20 right-20 animate-blob animation-delay-2000"></div>
              <div className="w-72 h-72 rounded-full bg-bubble-accent1 blur-[110px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-blob animation-delay-4000"></div>
          </div>
          <div className="relative z-10 container mx-auto px-6 text-center">
            {isCustomizationMode ? (
              <ContentEditable
                tagName="h1"
                className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight md:leading-tight mb-6 drop-shadow-md editable-text"
                initialContent="Welcome to BrainyBubbles!"
              />
            ) : (
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight md:leading-tight mb-6 drop-shadow-md">
                Welcome to BrainyBubbles!
              </h1>
            )}

            {isCustomizationMode ? (
              <ContentEditable
                tagName="p"
                className="max-w-3xl mx-auto text-lg md:text-xl font-light leading-relaxed mb-10 editable-text"
                initialContent="Dive into a world of fun, learning, and exciting adventures with Brainy Bear and all your favorite friends!"
              />
            ) : (
              <p className="max-w-3xl mx-auto text-lg md:text-xl font-light leading-relaxed mb-10">
                Dive into a world of fun, learning, and exciting adventures with Brainy Bear and all your favorite friends!
              </p>
            )}
            
            <div className="flex justify-center gap-4">
              <a 
                href="#videos" 
                onClick={scrollToSection('videos')}
                className="px-8 py-3 bg-bubble-accent1 text-bubble-text-dark rounded-full shadow-lg hover:bg-bubble-accent1/80 transition-all font-semibold text-lg"
              >
                Watch Videos
              </a>
              <a 
                href="#games" 
                onClick={scrollToSection('games')}
                className="px-8 py-3 bg-white text-bubble-primary rounded-full shadow-lg hover:bg-gray-100 transition-all font-semibold text-lg"
              >
                Play Games
              </a>
            </div>
          </div>
        </header>

        <main>
          <VideosSection />
          <GamesSection />
          <SingAlongSection />
          <ImagesSection />
          <ParentsReviewSection />
          <QnASection />
        </main>

        <footer className="bg-bubble-primary text-white py-12">
          <div className="container mx-auto px-6 text-center">
              {isCustomizationMode ? (
                <ContentEditable
                  tagName="div"
                  className="font-bold text-3xl mb-3 editable-text"
                  initialContent="BrainyBubbles"
                />
              ) : (
                <div className="font-bold text-3xl mb-3">BrainyBubbles</div>
              )}
              {isCustomizationMode ? (
                <ContentEditable
                  tagName="p"
                  className="text-sm mb-6 editable-text"
                  initialContent="Fun, Learn, Grow!"
                />
              ) : (
                <p className="text-sm mb-6">Fun, Learn, Grow!</p>
              )}
              <div className="flex justify-center gap-4 text-white">
                  {/* Social Media Links (placeholders) - these could also be made editable */}
                  <a href="#" className="hover:text-bubble-accent1 transition-colors" aria-label="Facebook">Facebook</a>
                  <span className="opacity-50">|</span>
                  <a href="#" className="hover:text-bubble-accent1 transition-colors" aria-label="YouTube">YouTube</a>
                  <span className="opacity-50">|</span>
                  <a href="#" className="hover:text-bubble-accent1 transition-colors" aria-label="Instagram">Instagram</a>
              </div>
              {isCustomizationMode ? (
                <ContentEditable
                  tagName="div"
                  className="mt-8 text-xs opacity-80 editable-text"
                  initialContent="© 2024 BrainyBubbles. All rights reserved."
                />
              ) : (
                <div className="mt-8 text-xs opacity-80">
                    © 2024 BrainyBubbles. All rights reserved.
                </div>
              )}
          </div>
        </footer>
      </div>
    </CustomizationContext.Provider>
  );
};

export default App;


// Reusable ContentEditable Component for text editing
interface ContentEditableProps {
  tagName: keyof HTMLElementTagNameMap;
  className?: string;
  initialContent: string;
  onContentChange?: (content: string) => void;
  ariaLabel?: string;
}

const ContentEditable: React.FC<ContentEditableProps> = ({ tagName, className, initialContent, onContentChange, ariaLabel }) => {
  const [content, setContent] = useState(initialContent);
  const { isCustomizationMode } = useCustomization();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    // Update local state if initialContent prop changes (e.g., when a parent re-renders with new content)
    setContent(initialContent);
  }, [initialContent]);

  const handleBlur = () => {
    if (ref.current) {
      const newContent = ref.current.innerText;
      if (newContent !== content) {
        setContent(newContent);
        if (onContentChange) {
          onContentChange(newContent);
        }
      }
    }
  };

  const handleInput = (e: React.FormEvent<HTMLElement>) => {
    // Use onInput to capture changes as they happen, but only update state on blur for performance
    // or if a more real-time update is needed, but for simplicity, blur is better.
    // However, for contentEditable, sometimes innerText changes are needed on input.
    // For now, sticking with blur.
  };

  const Component = tagName as any;

  return (
    <Component
      ref={ref}
      contentEditable={isCustomizationMode ? "true" : "false"}
      suppressContentEditableWarning={true}
      className={`${className} ${isCustomizationMode ? 'editable-text-active focus:outline-none focus:ring-2 focus:ring-bubble-accent1 focus:border-transparent' : ''}`}
      onBlur={handleBlur}
      onInput={handleInput}
      aria-label={ariaLabel || `Editable ${tagName}`}
      dangerouslySetInnerHTML={{ __html: content }} // Use dangerouslySetInnerHTML to set initial content with potential HTML
    />
  );
};