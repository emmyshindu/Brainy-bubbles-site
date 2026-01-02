/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useDragControls } from 'framer-motion';
// Add Gamepad2 to the lucide-react import
import { PlayCircle, Award, Volume2, ImagePlus, Star, Search, ChevronDown, Gamepad2, Edit, Trash2, PlusCircle, Save, Loader2 } from 'lucide-react';
import { useCustomization } from '../App'; // Import the customization hook

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
  icon?: React.ElementType;
}

// Reusable ContentEditable Component for text editing (copied from App.tsx to avoid circular dependency for now)
interface ContentEditableProps {
  tagName: keyof HTMLElementTagNameMap;
  className?: string;
  initialContent: string;
  onContentChange?: (content: string) => void;
  ariaLabel?: string;
  dataPlaceholder?: string;
}

const ContentEditable: React.FC<ContentEditableProps> = ({ tagName, className, initialContent, onContentChange, ariaLabel, dataPlaceholder }) => {
  const [content, setContent] = useState(initialContent);
  const { isCustomizationMode } = useCustomization();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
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

  const Component = tagName as any;

  return (
    <Component
      ref={ref}
      contentEditable={isCustomizationMode ? "true" : "false"}
      suppressContentEditableWarning={true}
      className={`${className} ${isCustomizationMode ? 'editable-text-active focus:outline-none focus:ring-2 focus:ring-bubble-accent1 focus:border-transparent' : ''}`}
      onBlur={handleBlur}
      aria-label={ariaLabel || `Editable ${tagName}`}
      data-placeholder={dataPlaceholder}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
};

const SectionWrapper: React.FC<SectionProps> = ({ id, title, children, className, icon: Icon }) => {
  const { isCustomizationMode } = useCustomization();
  const [sectionTitle, setSectionTitle] = useState(title);

  return (
    <section id={id} className={`py-16 md:py-24 ${className || ''}`}>
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-12">
          {Icon && <Icon size={48} className="mx-auto text-bubble-primary mb-4 drop-shadow-sm" />}
          {isCustomizationMode ? (
            <ContentEditable
              tagName="h2"
              className="text-4xl md:text-5xl font-bold text-bubble-text-dark mb-4 leading-tight editable-text"
              initialContent={sectionTitle}
              onContentChange={setSectionTitle}
            />
          ) : (
            <h2 className="text-4xl md:text-5xl font-bold text-bubble-text-dark mb-4 leading-tight">
              {sectionTitle}
            </h2>
          )}
          <motion.div
            className="w-24 h-1.5 bg-bubble-accent1 mx-auto rounded-full mt-4"
            initial={{ width: 0 }}
            whileInView={{ width: '6rem' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          ></motion.div>
        </div>
        {children}
      </div>
    </section>
  );
};

// --- VIDEOS SECTION ---
export const VideosSection: React.FC = () => {
  const { isCustomizationMode } = useCustomization();
  const [activeFilter, setActiveFilter] = useState('Episodes'); // Default filter
  const [sectionDescription, setSectionDescription] = useState('Join Brainy Bear and friends on amazing adventures. Watch, learn, and sing along to our favorite videos!');

  const initialYoutubeEmbeds = {
    'Music': 'https://www.youtube.com/embed/videoseries?list=PLp_oF7g6GkUuQ9P0X0b2l0r8z1y8r2q9b', // Example music playlist
    'Episodes': 'https://www.youtube.com/embed/videoseries?list=PLp_oF7g6GkUta7fU2Jt4H5G3d1s3s2s2s', // Example episodes playlist
    'Shorts': 'https://www.youtube.com/embed/videoseries?list=PLp_oF7g6GkUvZ-xJ8n8n8n8n8n8n8n8n', // Example shorts playlist
    'Fun Time': 'https://www.youtube.com/embed/videoseries?list=PLp_oF7g6GkUu0Z0Z0Z0Z0Z0Z0Z0Z0Z0Z', // Example fun time playlist
    'Learning': 'https://www.youtube.com/embed/videoseries?list=PLp_oF7g6GkUun4n4n4n4n4n4n4n4n4n4n', // Example learning playlist
  };
  const [youtubeEmbeds, setYoutubeEmbeds] = useState(initialYoutubeEmbeds);

  const videoFilters = ['Episodes', 'Music', 'Shorts', 'Fun Time', 'Learning'];

  const handleEmbedChange = (filterKey: string, newUrl: string) => {
    setYoutubeEmbeds(prev => ({ ...prev, [filterKey]: newUrl }));
  };

  return (
    <SectionWrapper id="videos" title="Fun Videos for Little Learners!" icon={PlayCircle} className="bg-bubble-bg-light">
      {isCustomizationMode ? (
        <ContentEditable
          tagName="p"
          className="max-w-3xl mx-auto text-center text-lg text-bubble-text-light mb-8 editable-text"
          initialContent={sectionDescription}
          onContentChange={setSectionDescription}
        />
      ) : (
        <p className="max-w-3xl mx-auto text-center text-lg text-bubble-text-light mb-8">
          {sectionDescription}
        </p>
      )}

      <div className="flex justify-center flex-wrap gap-3 mb-10">
        {videoFilters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-6 py-2 rounded-full font-semibold text-sm transition-all shadow-md
              ${activeFilter === filter
                ? 'bg-bubble-primary text-white scale-105'
                : 'bg-white text-bubble-text-dark hover:bg-gray-100'
              }`}
            aria-pressed={activeFilter === filter}
          >
            {filter}
          </button>
        ))}
      </div>

      {isCustomizationMode && (
        <div className="max-w-md mx-auto mb-6 p-4 bg-bubble-accent2/20 rounded-lg border border-bubble-accent2">
          <h4 className="font-semibold text-bubble-text-dark mb-2">Edit Playlist URL for "{activeFilter}"</h4>
          <input
            type="text"
            value={youtubeEmbeds[activeFilter]}
            onChange={(e) => handleEmbedChange(activeFilter, e.target.value)}
            className="w-full p-2 rounded-md border border-gray-300 focus:ring-bubble-primary focus:border-bubble-primary text-sm"
            placeholder="YouTube Playlist URL"
            aria-label={`Edit YouTube playlist URL for ${activeFilter}`}
          />
        </div>
      )}

      <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl border-4 border-bubble-accent1/50">
        <iframe
          width="100%"
          height="100%"
          src={youtubeEmbeds[activeFilter] + '?autoplay=0'}
          title={`BrainyBubbles ${activeFilter} Playlist`}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          loading="lazy"
          className="absolute inset-0"
        ></iframe>
      </div>
      {isCustomizationMode ? (
        <ContentEditable
          tagName="p"
          className="text-center text-sm text-bubble-text-light mt-6 editable-text"
          initialContent="*Videos are auto-synced from our child-friendly YouTube channel."
        />
      ) : (
        <p className="text-center text-sm text-bubble-text-light mt-6">
          *Videos are auto-synced from our child-friendly YouTube channel.
        </p>
      )}
    </SectionWrapper>
  );
};

// --- GAMES SECTION ---
interface GameItem {
  id: string;
  title: string;
  category: string;
}

export const GamesSection: React.FC = () => {
  const { isCustomizationMode } = useCustomization();
  const [sectionDescription, setSectionDescription] = useState('Challenge your brain with over 30 exciting mini-games! Learn colors, numbers, shapes, and more!');
  const [games, setGames] = useState<GameItem[]>(
    Array.from({ length: 12 }).map((_, i) => ({
      id: `game-${i}`,
      title: `Game Title ${i + 1}`,
      category: ['Matching', 'Puzzles', 'Counting', 'Spelling', 'Shapes', 'Music', 'Logic'][i % 7],
    }))
  );
  const [loadingGameId, setLoadingGameId] = useState<string | null>(null);

  const handleGameChange = (id: string, field: keyof GameItem, value: string) => {
    setGames(prev => prev.map(game => game.id === id ? { ...game, [field]: value } : game));
  };

  const addGame = () => {
    const newId = `game-${games.length + 1}`;
    setGames(prev => [...prev, { id: newId, title: 'New Game', category: 'New Category' }]);
  };

  const deleteGame = (id: string) => {
    setGames(prev => prev.filter(game => game.id !== id));
  };

  const moveGame = (dragIndex: number, hoverIndex: number) => {
    const draggedGame = games[dragIndex];
    setGames(prevGames => {
      const newGames = [...prevGames];
      newGames.splice(dragIndex, 1);
      newGames.splice(hoverIndex, 0, draggedGame);
      return newGames;
    });
  };
  
  const handleGameClick = (gameId: string) => {
    if (isCustomizationMode || loadingGameId) return; // Prevent clicking if in edit mode or a game is already loading
    setLoadingGameId(gameId);
    
    // Simulate game loading
    setTimeout(() => {
      setLoadingGameId(null);
      // In a real app, you would now launch the game canvas/modal
      alert(`Game "${games.find(g => g.id === gameId)?.title}" loaded!`);
    }, 2500); // 2.5 second loading simulation
  };

  return (
    <SectionWrapper id="games" title="Play & Learn with Fun Games!" icon={Gamepad2} className="bg-bubble-accent2/20">
      {isCustomizationMode ? (
        <ContentEditable
          tagName="p"
          className="max-w-3xl mx-auto text-center text-lg text-bubble-text-light mb-8 editable-text"
          initialContent={sectionDescription}
          onContentChange={setSectionDescription}
        />
      ) : (
        <p className="max-w-3xl mx-auto text-center text-lg text-bubble-text-light mb-8">
          {sectionDescription}
        </p>
      )}

      {isCustomizationMode && (
        <div className="flex justify-center mb-6">
          <button onClick={addGame} className="px-6 py-2 bg-bubble-secondary text-white rounded-full shadow-md hover:bg-bubble-secondary/80 transition-colors flex items-center gap-2">
            <PlusCircle size={20} /> Add New Game
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <AnimatePresence>
          {games.map((game, i) => (
            <DraggableGameItem 
              key={game.id} 
              game={game} 
              index={i} 
              isCustomizationMode={isCustomizationMode}
              isLoading={loadingGameId === game.id}
              onGameClick={() => handleGameClick(game.id)}
              onGameChange={handleGameChange} 
              onDeleteGame={deleteGame} 
              moveGame={moveGame} />
          ))}
        </AnimatePresence>
      </div>
      {isCustomizationMode ? (
        <ContentEditable
          tagName="p"
          className="max-w-3xl mx-auto text-center text-sm text-bubble-text-light mt-8 editable-text"
          initialContent="Games run directly in your browser using HTML5/Canvas/WebGL for a safe and interactive experience. (More games coming soon!)"
        />
      ) : (
        <p className="max-w-3xl mx-auto text-center text-sm text-bubble-text-light mt-8">
          Games run directly in your browser using HTML5/Canvas/WebGL for a safe and interactive experience. (More games coming soon!)
        </p>
      )}
    </SectionWrapper>
  );
};

interface DraggableGameItemProps {
  game: GameItem;
  index: number;
  isCustomizationMode: boolean;
  isLoading: boolean;
  onGameClick: () => void;
  onGameChange: (id: string, field: keyof GameItem, value: string) => void;
  onDeleteGame: (id: string) => void;
  moveGame: (dragIndex: number, hoverIndex: number) => void;
}

const DraggableGameItem: React.FC<DraggableGameItemProps> = ({ game, index, isCustomizationMode, isLoading, onGameClick, onGameChange, onDeleteGame, moveGame }) => {
  const ref = useRef<HTMLDivElement>(null);
  const dragControls = useDragControls();

  const handleDragStart = (event: React.PointerEvent<HTMLDivElement>) => {
    if (isCustomizationMode) {
      dragControls.start(event);
    }
  };

  return (
    <motion.div
      ref={ref}
      layoutId={game.id} // For smooth animation during reorder
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: isCustomizationMode || isLoading ? 1.0 : 1.03 }}
      whileTap={{ scale: isCustomizationMode || isLoading ? 1.0 : 0.97 }}
      drag={isCustomizationMode ? "y" : false}
      dragControls={dragControls}
      onClick={onGameClick}
      onDragEnd={(event, info) => {
        // This is a simplified drag-and-drop. For proper reordering,
        // you'd typically calculate new index based on `info.point.y`
        // and current item positions, and then call moveGame.
        // For visual representation, `layoutId` helps.
        // A full implementation requires more complex logic to determine the exact drop target.
        // For now, it's visually draggable but doesn't auto-reorder perfectly on drop without more code.
      }}
      className={`bg-white rounded-xl shadow-lg transition-all duration-300 transform cursor-pointer border-2 border-bubble-accent1/30 relative overflow-hidden group
        ${isCustomizationMode ? 'border-dashed border-bubble-primary p-2' : ''}
        ${isLoading ? 'cursor-wait' : ''}`}
    >
      {isCustomizationMode && (
        <div className="absolute top-2 right-2 z-10 flex gap-1">
          <button onClick={(e) => { e.stopPropagation(); onDeleteGame(game.id); }} className="p-1 rounded-full bg-red-500 text-white hover:bg-red-600" aria-label={`Delete ${game.title}`}>
            <Trash2 size={16} />
          </button>
        </div>
      )}
      <div className="p-4 bg-bubble-primary/10 rounded-t-lg flex items-center justify-center h-28">
          <Award size={40} className="text-bubble-primary opacity-70 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="p-4 text-center">
        {isCustomizationMode ? (
          <>
            <input
              type="text"
              value={game.title}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => onGameChange(game.id, 'title', e.target.value)}
              className="w-full font-semibold text-lg text-bubble-text-dark mb-1 text-center p-1 rounded-md border border-gray-300"
              aria-label={`Edit title for game ${game.id}`}
            />
            <input
              type="text"
              value={game.category}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => onGameChange(game.id, 'category', e.target.value)}
              className="w-full text-sm text-bubble-text-light text-center p-1 rounded-md border border-gray-300"
              aria-label={`Edit category for game ${game.id}`}
            />
          </>
        ) : (
          <>
            <h3 className="font-semibold text-lg text-bubble-text-dark mb-1">{game.title}</h3>
            <p className="text-sm text-bubble-text-light">Category: {game.category}</p>
          </>
        )}
      </div>

      {/* Loading Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-bubble-primary/80 flex flex-col items-center justify-center text-white"
          >
            <Loader2 size={48} className="animate-spin mb-4" />
            <p className="font-semibold text-lg">Loading...</p>
          </motion.div>
        )}
      </AnimatePresence>
      
      {!isCustomizationMode && !isLoading && (
        <div className="absolute inset-0 bg-bubble-primary/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white text-xl font-bold">PLAY!</span>
        </div>
      )}
    </motion.div>
  );
};


// --- SING-ALONG SECTION ---
interface SongItem {
  id: string;
  title: string;
  artist: string;
  lyrics: string;
  audioSrc: string;
}

export const SingAlongSection: React.FC = () => {
  const { isCustomizationMode } = useCustomization();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [sectionDescription, setSectionDescription] = useState('Grab a microphone and sing along to your favorite BrainyBubbles tunes!');

  const initialSongs: SongItem[] = [
    { id: "s1", title: "Brainy Bubbles Theme", artist: "Brainy Crew", lyrics: "Brainy Bubbles, bright and true, learning fun for me and you! Colors, shapes, and ABCs, learning new things with such ease!", audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { id: "s2", title: "Counting Stars", artist: "Brainy Crew", lyrics: "One, two, three, let's count with me! Four, five, six, a starry mix! Seven, eight, nine, feeling so fine! Ten little stars, shining so bright, all through the night!", audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
    { id: "s3", title: "Animal Friends", artist: "Brainy Crew", lyrics: "A lion roars, a bird can sing, so many friends, what joy they bring! A dog says 'woof', a cat says 'meow', let's learn their sounds right here, right now!", audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
  ];
  const [songs, setSongs] = useState<SongItem[]>(initialSongs);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSongIndex, songs]);

  const handlePlayPause = () => setIsPlaying(!isPlaying);
  const handleNext = () => {
    setIsPlaying(false);
    setCurrentSongIndex((prev) => (prev + 1) % songs.length);
  }
  const handlePrev = () => {
    setIsPlaying(false);
    setCurrentSongIndex((prev) => (prev - 1 + songs.length) % songs.length);
  }

  const handleSongChange = (id: string, field: keyof SongItem, value: string) => {
    setSongs(prev => prev.map(song => song.id === id ? { ...song, [field]: value } : song));
  };

  const addSong = () => {
    const newId = `s-${songs.length + 1}`;
    setSongs(prev => [...prev, { id: newId, title: 'New Song', artist: 'Unknown', lyrics: 'New lyrics here...', audioSrc: '' }]);
    setCurrentSongIndex(songs.length); // Select new song
  };

  const deleteSong = (id: string) => {
    const songToDelete = songs.findIndex(song => song.id === id);
    if (songToDelete === currentSongIndex) { // If current song is deleted
      setIsPlaying(false);
      setCurrentSongIndex(0); // Reset to first song
    } else if (songToDelete < currentSongIndex) {
      setCurrentSongIndex(prev => prev - 1); // Adjust index if a preceding song is deleted
    }
    setSongs(prev => prev.filter(song => song.id !== id));
  };

  const currentSong = songs[currentSongIndex];
  if (!currentSong && songs.length > 0) { // Fallback if currentSongIndex gets out of bounds somehow
    setCurrentSongIndex(0);
    return null;
  }
  if (!currentSong && songs.length === 0 && isCustomizationMode) { // Allow adding songs if none exist
    return (
      <SectionWrapper id="sing-along" title="Sing Your Heart Out!" icon={Volume2} className="bg-bubble-primary/10">
        <p className="max-w-3xl mx-auto text-center text-lg text-bubble-text-light mb-8">
          No songs added yet! Add your first song.
        </p>
        <div className="flex justify-center">
          <button onClick={addSong} className="px-6 py-2 bg-bubble-secondary text-white rounded-full shadow-md hover:bg-bubble-secondary/80 transition-colors flex items-center gap-2">
            <PlusCircle size={20} /> Add New Song
          </button>
        </div>
      </SectionWrapper>
    );
  } else if (!currentSong && songs.length === 0 && !isCustomizationMode) {
    return (
      <SectionWrapper id="sing-along" title="Sing Your Heart Out!" icon={Volume2} className="bg-bubble-primary/10">
        <p className="max-w-3xl mx-auto text-center text-lg text-bubble-text-light mb-8">
          No songs available right now. Please check back later!
        </p>
      </SectionWrapper>
    );
  }


  return (
    <SectionWrapper id="sing-along" title="Sing Your Heart Out!" icon={Volume2} className="bg-bubble-primary/10">
      {isCustomizationMode ? (
        <ContentEditable
          tagName="p"
          className="max-w-3xl mx-auto text-center text-lg text-bubble-text-light mb-8 editable-text"
          initialContent={sectionDescription}
          onContentChange={setSectionDescription}
        />
      ) : (
        <p className="max-w-3xl mx-auto text-center text-lg text-bubble-text-light mb-8">
          {sectionDescription}
        </p>
      )}

      <div className="bg-white rounded-xl shadow-xl p-8 max-w-2xl mx-auto border-2 border-bubble-secondary/30 relative">
        {isCustomizationMode && (
          <div className="absolute top-4 right-4 z-10 flex gap-2">
            <button onClick={addSong} className="p-2 rounded-full bg-bubble-secondary text-white hover:bg-bubble-secondary/80" aria-label="Add New Song">
              <PlusCircle size={20} />
            </button>
            <button onClick={() => deleteSong(currentSong.id)} className="p-2 rounded-full bg-red-500 text-white hover:bg-red-600" aria-label={`Delete ${currentSong.title}`}>
              <Trash2 size={20} />
            </button>
          </div>
        )}

        {isCustomizationMode ? (
          <input
            type="text"
            value={currentSong.title}
            onChange={(e) => handleSongChange(currentSong.id, 'title', e.target.value)}
            className="w-full text-2xl font-bold text-bubble-primary mb-3 text-center p-1 rounded-md border border-gray-300"
            aria-label={`Edit title for song ${currentSong.id}`}
          />
        ) : (
          <h3 className="text-2xl font-bold text-bubble-primary mb-3 text-center">{currentSong.title}</h3>
        )}
        {isCustomizationMode ? (
          <input
            type="text"
            value={currentSong.artist}
            onChange={(e) => handleSongChange(currentSong.id, 'artist', e.target.value)}
            className="w-full text-md text-bubble-text-light text-center mb-6 p-1 rounded-md border border-gray-300"
            aria-label={`Edit artist for song ${currentSong.id}`}
          />
        ) : (
          <p className="text-md text-bubble-text-light text-center mb-6">by {currentSong.artist}</p>
        )}

        {/* Placeholder for animated equalizer */}
        <div className="h-16 bg-gradient-to-r from-bubble-accent1 to-bubble-secondary rounded-full relative overflow-hidden mb-8">
          {isPlaying && (
            <motion.div
              className="absolute inset-0 flex items-end justify-between px-2"
              animate={{
                height: Array.from({ length: 10 }).map(() => Math.random() * 100 + 10) // Simulate equalizer bars
              }}
              transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
            >
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="w-1 bg-white rounded-t-full" style={{ height: `${Math.random() * 80 + 20}%` }}></div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Playback Controls */}
        <div className="flex justify-center items-center gap-6 mb-8">
          <button onClick={handlePrev} className="p-3 rounded-full bg-bubble-accent2 hover:bg-bubble-accent2/80 transition-colors shadow-md" aria-label="Previous Song">
            <PlayCircle size={24} className="rotate-180 text-white" />
          </button>
          <button onClick={handlePlayPause} className="p-4 rounded-full bg-bubble-primary hover:bg-bubble-primary/80 transition-colors shadow-lg" aria-label={isPlaying ? "Pause" : "Play"}>
            {isPlaying ? <PauseIcon size={28} className="text-white" /> : <PlayCircle size={28} className="text-white" />}
          </button>
          <button onClick={handleNext} className="p-3 rounded-full bg-bubble-accent2 hover:bg-bubble-accent2/80 transition-colors shadow-md" aria-label="Next Song">
            <PlayCircle size={24} className="text-white" />
          </button>
        </div>
        <audio ref={audioRef} src={currentSong.audioSrc} onEnded={handleNext} preload="auto" />


        {/* Lyrics */}
        {isCustomizationMode ? (
          <textarea
            value={currentSong.lyrics}
            onChange={(e) => handleSongChange(currentSong.id, 'lyrics', e.target.value)}
            className="w-full text-center text-bubble-text-dark text-xl md:text-2xl font-semibold leading-relaxed max-h-60 overflow-y-auto custom-scrollbar p-2 rounded-md border border-gray-300 editable-text"
            rows={5}
            aria-label={`Edit lyrics for song ${currentSong.id}`}
          />
        ) : (
          <div className="text-center text-bubble-text-dark text-xl md:text-2xl font-semibold leading-relaxed max-h-60 overflow-y-auto custom-scrollbar p-2">
            {currentSong.lyrics.split('\n').map((line, index) => (
              <p key={index} className="mb-2">{line}</p>
            ))}
          </div>
        )}
      </div>
      {isCustomizationMode ? (
        <ContentEditable
          tagName="p"
          className="max-w-3xl mx-auto text-center text-sm text-bubble-text-light mt-8 editable-text"
          initialContent="Easily upload new audio songs and lyrics anytime to keep the fun going! (Replace audio source URL in edit mode)."
        />
      ) : (
        <p className="max-w-3xl mx-auto text-center text-sm text-bubble-text-light mt-8">
          Easily upload new audio songs and lyrics anytime to keep the fun going!
        </p>
      )}
    </SectionWrapper>
  );
};

// Pause Icon (since lucide-react doesn't have a direct Pause)
const PauseIcon: React.FC<{ size: number, className?: string }> = ({ size, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="6" y="4" width="4" height="16"></rect>
    <rect x="14" y="4" width="4" height="16"></rect>
  </svg>
);


// --- IMAGES SECTION ---
interface ImageItem {
  id: string;
  src: string;
  alt: string;
}

export const ImagesSection: React.FC = () => {
  const { isCustomizationMode } = useCustomization();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [sectionDescription, setSectionDescription] = useState('See Brainy Bear and friends in action! A gallery full of happy memories and colorful adventures.');

  const initialImages: ImageItem[] = Array.from({ length: 9 }).map((_, i) => ({
    id: `img-${i}`,
    src: `https://picsum.photos/id/${1000 + i}/400/300`, // Placeholder images
    alt: `Kid's fun moment ${i + 1}`,
  }));
  const [images, setImages] = useState<ImageItem[]>(initialImages);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [currentImageForUpload, setCurrentImageForUpload] = useState<string | null>(null);

  const handleImageReplace = (id: string, file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setImages(prev => prev.map(img => img.id === id ? { ...img, src: reader.result as string } : img));
    };
    reader.readAsDataURL(file);
  };

  const addImage = () => {
    const newId = `img-${images.length + 1}`;
    setImages(prev => [...prev, { id: newId, src: 'https://via.placeholder.com/400x300?text=New+Image', alt: 'New placeholder image' }]);
  };

  const deleteImage = (id: string) => {
    setImages(prev => prev.filter(img => img.id !== id));
  };

  const moveImage = useCallback((dragIndex: number, hoverIndex: number) => {
    setImages((prevImages) => {
      const newImages = [...prevImages];
      const [removed] = newImages.splice(dragIndex, 1);
      newImages.splice(hoverIndex, 0, removed);
      return newImages;
    });
  }, []);

  return (
    <SectionWrapper id="images" title="Smile! Fun Photo Gallery" icon={ImagePlus} className="bg-bubble-bg-light">
      {isCustomizationMode ? (
        <ContentEditable
          tagName="p"
          className="max-w-3xl mx-auto text-center text-lg text-bubble-text-light mb-8 editable-text"
          initialContent={sectionDescription}
          onContentChange={setSectionDescription}
        />
      ) : (
        <p className="max-w-3xl mx-auto text-center text-lg text-bubble-text-light mb-8">
          {sectionDescription}
        </p>
      )}

      {isCustomizationMode && (
        <div className="flex justify-center mb-6">
          <button onClick={addImage} className="px-6 py-2 bg-bubble-secondary text-white rounded-full shadow-md hover:bg-bubble-secondary/80 transition-colors flex items-center gap-2">
            <PlusCircle size={20} /> Add New Image
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        <AnimatePresence>
          {images.map((img, i) => (
            <DraggableImageItem
              key={img.id}
              image={img}
              index={i}
              isCustomizationMode={isCustomizationMode}
              onImageClick={setSelectedImage}
              onImageReplace={handleImageReplace}
              onDeleteImage={deleteImage}
              moveImage={moveImage}
            />
          ))}
        </AnimatePresence>
      </div>

      {isCustomizationMode ? (
        <ContentEditable
          tagName="p"
          className="max-w-3xl mx-auto text-center text-sm text-bubble-text-light mt-8 editable-text"
          initialContent="Easy uploading allows new images to be added anytime to keep the gallery fresh!"
        />
      ) : (
        <p className="max-w-3xl mx-auto text-center text-sm text-bubble-text-light mt-8">
          Easy uploading allows new images to be added anytime to keep the gallery fresh!
        </p>
      )}

      {/* Image Preview Modal */}
      <AnimatePresence>
        {selectedImage && !isCustomizationMode && ( // Only show preview if not in customization mode
          <motion.div
            className="fixed inset-0 bg-black/70 z-[100] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.img
              src={selectedImage}
              alt="Full size preview"
              className="max-w-full max-h-[90vh] rounded-xl shadow-2xl border-4 border-bubble-accent1"
              initial={{ scale: 0.8, rotate: -5 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.8, rotate: 5 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image
            />
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
};

interface DraggableImageItemProps {
  image: ImageItem;
  index: number;
  isCustomizationMode: boolean;
  onImageClick: (src: string) => void;
  onImageReplace: (id: string, file: File) => void;
  onDeleteImage: (id: string) => void;
  moveImage: (dragIndex: number, hoverIndex: number) => void;
}

const DraggableImageItem: React.FC<DraggableImageItemProps> = ({ image, index, isCustomizationMode, onImageClick, onImageReplace, onDeleteImage, moveImage }) => {
  const ref = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragControls = useDragControls();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageReplace(image.id, e.target.files[0]);
    }
  };

  const handleReplaceClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent opening image preview
    fileInputRef.current?.click();
  };

  const handleDragStart = (event: React.PointerEvent<HTMLDivElement>) => {
    if (isCustomizationMode) {
      dragControls.start(event);
    }
  };

  return (
    <motion.div
      ref={ref}
      layoutId={image.id}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ scale: isCustomizationMode ? 1.05 : 1.0 }}
      whileTap={{ scale: isCustomizationMode ? 0.95 : 1 }}
      drag={isCustomizationMode}
      dragListener={false} // Use dragControls instead
      dragControls={dragControls}
      onPointerDown={handleDragStart} // Start drag only on pointer down on the item
      onDragEnd={(event, info) => {
        // Simplified: In a real drag-and-drop, you'd calculate the new index based on info.point
        // For visual smooth reordering, `layoutId` helps with `framer-motion`.
        // `moveImage` would be called with actual indices.
        const parent = ref.current?.parentElement;
        if (parent && ref.current) {
          const items = Array.from(parent.children);
          const currentItemRect = ref.current.getBoundingClientRect();
          let newIndex = index;

          for (let i = 0; i < items.length; i++) {
            if (items[i] === ref.current) continue;
            // Fix: Cast items[i] to HTMLElement to ensure getBoundingClientRect is recognized
            const itemRect = (items[i] as HTMLElement).getBoundingClientRect();
            // Check if the current item is now over another item
            if (currentItemRect.y < itemRect.y + itemRect.height / 2 && currentItemRect.y > itemRect.y - itemRect.height / 2) {
              newIndex = i;
              break;
            }
          }
          if (newIndex !== index) {
            moveImage(index, newIndex);
          }
        }
      }}
      className={`relative overflow-hidden rounded-xl shadow-lg cursor-pointer group border-2 border-bubble-accent2/20
        ${isCustomizationMode ? 'border-dashed border-bubble-primary p-1' : ''}`}
      onClick={() => !isCustomizationMode && onImageClick(image.src)}
      style={{ touchAction: isCustomizationMode ? 'none' : 'auto' }} // Disable default touch actions if draggable
    >
      {isCustomizationMode && (
        <div className="absolute top-2 right-2 z-10 flex gap-1">
          <button onClick={() => onDeleteImage(image.id)} className="p-1 rounded-full bg-red-500 text-white hover:bg-red-600" aria-label={`Delete image ${image.id}`}>
            <Trash2 size={16} />
          </button>
          <button onClick={handleReplaceClick} className="p-1 rounded-full bg-blue-500 text-white hover:bg-blue-600" aria-label={`Replace image ${image.id}`}>
            <Edit size={16} />
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/*"
          />
        </div>
      )}
      <img
        src={image.src}
        alt={image.alt}
        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300 ease-in-out"
      />
      {!isCustomizationMode && (
        <div className="absolute inset-0 bg-bubble-primary/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Search size={36} className="text-white drop-shadow-md" />
        </div>
      )}
      {isCustomizationMode && (
         <input
           type="text"
           value={image.alt}
           onChange={(e) => { /* Update alt text logic if needed, e.g., onImageChange(image.id, 'alt', e.target.value) */ }}
           onClick={(e) => e.stopPropagation()}
           className="w-full text-center text-xs p-1 bg-white/80 border-t border-gray-300"
           placeholder="Edit Alt Text"
         />
       )}
    </motion.div>
  );
};


// --- PARENTS REVIEW SECTION ---
interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export const ParentsReviewSection: React.FC = () => {
  const { isCustomizationMode } = useCustomization();
  const [sectionDescription, setSectionDescription] = useState('Read what other parents are saying about BrainyBubbles and share your own feedback to help us grow!');
  const [reviews, setReviews] = useState<ReviewItem[]>([
    { id: "r1", name: "Sarah J.", rating: 5, comment: "My kids absolutely adore BrainyBubbles! The games are educational and the songs are super catchy. Highly recommend for any parent looking for quality screen time.", date: "2024-03-15" },
    { id: "r2", name: "Mark T.", rating: 4, comment: "Great content and a safe environment. My daughter loves the counting games. Wish there were more videos, but what's there is fantastic!", date: "2024-03-10" },
    { id: "r3", name: "Emily R.", rating: 5, comment: "Brainy Bear is a hit in our house! The sing-alongs are perfect for car rides. A truly engaging platform for young children.", date: "2024-02-28" },
  ]);

  const handleReviewChange = (id: string, field: keyof ReviewItem, value: string | number) => {
    setReviews(prev => prev.map(review => review.id === id ? { ...review, [field]: value } : review));
  };

  const addReview = () => {
    const newId = `r-${reviews.length + 1}`;
    setReviews(prev => [...prev, { id: newId, name: 'New Parent', rating: 5, comment: 'Amazing new review!', date: new Date().toISOString().split('T')[0] }]);
  };

  const deleteReview = (id: string) => {
    setReviews(prev => prev.filter(review => review.id !== id));
  };

  const renderStars = (rating: number, reviewId: string) => {
    return (
      <div className="flex justify-center text-bubble-accent1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={20}
            fill={i < rating ? 'currentColor' : 'none'}
            strokeWidth={0}
            className={isCustomizationMode ? 'cursor-pointer hover:scale-110 transition-transform' : ''}
            onClick={() => isCustomizationMode && handleReviewChange(reviewId, 'rating', i + 1)}
          />
        ))}
      </div>
    );
  };

  return (
    <SectionWrapper id="parents-review" title="Parents Love BrainyBubbles!" icon={Star} className="bg-bubble-accent1/10">
      {isCustomizationMode ? (
        <ContentEditable
          tagName="p"
          className="max-w-3xl mx-auto text-center text-lg text-bubble-text-light mb-8 editable-text"
          initialContent={sectionDescription}
          onContentChange={setSectionDescription}
        />
      ) : (
        <p className="max-w-3xl mx-auto text-center text-lg text-bubble-text-light mb-8">
          {sectionDescription}
        </p>
      )}

      {isCustomizationMode && (
        <div className="flex justify-center mb-6">
          <button onClick={addReview} className="px-6 py-2 bg-bubble-secondary text-white rounded-full shadow-md hover:bg-bubble-secondary/80 transition-colors flex items-center gap-2">
            <PlusCircle size={20} /> Add New Review
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <AnimatePresence>
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              layoutId={review.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`bg-white rounded-xl shadow-lg p-6 border-2 border-bubble-primary/20 flex flex-col items-center text-center relative
                ${isCustomizationMode ? 'border-dashed border-bubble-primary' : ''}`}
            >
              {isCustomizationMode && (
                <button onClick={() => deleteReview(review.id)} className="absolute top-2 right-2 p-1 rounded-full bg-red-500 text-white hover:bg-red-600" aria-label={`Delete review by ${review.name}`}>
                  <Trash2 size={16} />
                </button>
              )}
              {renderStars(review.rating, review.id)}
              {isCustomizationMode ? (
                <textarea
                  value={review.comment}
                  onChange={(e) => handleReviewChange(review.id, 'comment', e.target.value)}
                  className="w-full text-bubble-text-dark italic my-4 leading-relaxed text-center p-1 rounded-md border border-gray-300 editable-text"
                  rows={3}
                  aria-label={`Edit comment for review by ${review.name}`}
                />
              ) : (
                <p className="text-bubble-text-dark italic my-4 leading-relaxed">"{review.comment}"</p>
              )}

              {isCustomizationMode ? (
                <input
                  type="text"
                  value={review.name}
                  onChange={(e) => handleReviewChange(review.id, 'name', e.target.value)}
                  className="w-full font-semibold text-bubble-primary p-1 rounded-md border border-gray-300 text-center"
                  aria-label={`Edit reviewer name for review ${review.id}`}
                />
              ) : (
                <p className="font-semibold text-bubble-primary">- {review.name}</p>
              )}
              {isCustomizationMode ? (
                <input
                  type="date"
                  value={review.date}
                  onChange={(e) => handleReviewChange(review.id, 'date', e.target.value)}
                  className="w-full text-xs text-bubble-text-light mt-1 p-1 rounded-md border border-gray-300 text-center"
                  aria-label={`Edit date for review by ${review.name}`}
                />
              ) : (
                <p className="text-xs text-bubble-text-light mt-1">{review.date}</p>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-12 text-center max-w-2xl mx-auto p-6 bg-bubble-secondary/10 rounded-xl border-2 border-bubble-secondary/30">
        {isCustomizationMode ? (
          <ContentEditable
            tagName="h3"
            className="text-2xl font-bold text-bubble-text-dark mb-4 editable-text"
            initialContent="Share Your Thoughts!"
          />
        ) : (
          <h3 className="text-2xl font-bold text-bubble-text-dark mb-4">Share Your Thoughts!</h3>
        )}
        {isCustomizationMode ? (
          <ContentEditable
            tagName="p"
            className="text-bubble-text-light mb-6 editable-text"
            initialContent="Your feedback helps us make BrainyBubbles even better for kids everywhere. (Submission form coming soon!)"
          />
        ) : (
          <p className="text-bubble-text-light mb-6">
            Your feedback helps us make BrainyBubbles even better for kids everywhere. (Submission form coming soon!)
          </p>
        )}
        <button className="px-8 py-3 bg-bubble-secondary text-white rounded-full shadow-lg hover:bg-bubble-secondary/80 transition-all font-semibold text-lg">
          Write a Review
        </button>
        {isCustomizationMode ? (
          <ContentEditable
            tagName="p"
            className="text-sm text-bubble-text-light mt-4 editable-text"
            initialContent="All submissions are admin-approved to ensure a safe and friendly community."
          />
        ) : (
          <p className="text-sm text-bubble-text-light mt-4">
            All submissions are admin-approved to ensure a safe and friendly community.
          </p>
        )}
      </div>
    </SectionWrapper>
  );
};

// --- Q & A SECTION ---
interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const QnASection: React.FC = () => {
  const { isCustomizationMode } = useCustomization();
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sectionDescription, setSectionDescription] = useState('Find quick answers to common questions about BrainyBubbles.');

  const initialFaqItems: FaqItem[] = [
    { id: "q1", question: "What is BrainyBubbles?", answer: "BrainyBubbles is an online platform for kids aged 2-7, offering educational videos, interactive games, sing-alongs, and a fun photo gallery to foster learning and creativity." },
    { id: "q2", question: "Is BrainyBubbles safe for my child?", answer: "Absolutely! We prioritize child safety with curated content, a secure browsing environment, and admin-approved user interactions (like parent reviews)." },
    { id: "q3", question: "Do I need to pay for BrainyBubbles?", answer: "Currently, BrainyBubbles is free to access! We believe in making quality educational content available to all children." },
    { id: "q4", question: "How often are new videos and games added?", answer: "We regularly update our library with fresh videos, exciting games, and new songs to keep the learning fun and engaging. Check back often!" },
    { id: "q5", question: "Can I submit ideas for new content?", answer: "We'd love to hear your ideas! While we don't have a direct submission portal yet, you can send us feedback through the Parents Review section or our contact page." },
  ];
  const [faqItems, setFaqItems] = useState<FaqItem[]>(initialFaqItems);

  const filteredFaqs = faqItems.filter(faq =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleFaqChange = (id: string, field: keyof FaqItem, value: string) => {
    setFaqItems(prev => prev.map(faq => faq.id === id ? { ...faq, [field]: value } : faq));
  };

  const addFaq = () => {
    const newId = `q-${faqItems.length + 1}`;
    setFaqItems(prev => [...prev, { id: newId, question: 'New Question?', answer: 'New Answer here.' }]);
    setOpenQuestion(newId); // Open the new question for editing
  };

  const deleteFaq = (id: string) => {
    setFaqItems(prev => prev.filter(faq => faq.id !== id));
    if (openQuestion === id) {
      setOpenQuestion(null);
    }
  };


  return (
    <SectionWrapper id="q-a" title="Got Questions? We Have Answers!" icon={ChevronDown} className="bg-bubble-secondary/10">
      {isCustomizationMode ? (
        <ContentEditable
          tagName="p"
          className="max-w-3xl mx-auto text-center text-lg text-bubble-text-light mb-8 editable-text"
          initialContent={sectionDescription}
          onContentChange={setSectionDescription}
        />
      ) : (
        <p className="max-w-3xl mx-auto text-center text-lg text-bubble-text-light mb-8">
          {sectionDescription}
        </p>
      )}

      <div className="max-w-3xl mx-auto mb-8">
        <div className="relative">
          <input
            type="text"
            placeholder="Search questions..."
            className={`w-full p-4 pl-12 rounded-full shadow-md border-2 border-bubble-accent2/50 focus:ring-2 transition-all text-bubble-text-dark outline-none
              ${isCustomizationMode ? 'focus:border-bubble-accent1 focus:ring-bubble-accent1/20' : 'focus:border-bubble-primary focus:ring-bubble-primary/20'}`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search questions and answers"
            disabled={isCustomizationMode} // Disable search in customization mode for simplicity
          />
          <Search size={24} className="absolute left-4 top-1/2 -translate-y-1/2 text-bubble-text-light" />
        </div>
      </div>

      {isCustomizationMode && (
        <div className="flex justify-center mb-6">
          <button onClick={addFaq} className="px-6 py-2 bg-bubble-secondary text-white rounded-full shadow-md hover:bg-bubble-secondary/80 transition-colors flex items-center gap-2">
            <PlusCircle size={20} /> Add New FAQ
          </button>
        </div>
      )}

      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg border-2 border-bubble-primary/20 p-4">
        {filteredFaqs.length > 0 ? filteredFaqs.map((faq, i) => (
          <div key={faq.id} className={`border-b last:border-b-0 border-bubble-bg-light py-4 relative
            ${isCustomizationMode ? 'border-dashed border-bubble-primary p-2 mb-2 rounded-lg' : ''}`}>
            {isCustomizationMode && (
              <div className="absolute top-2 right-2 z-10 flex gap-1">
                <button onClick={() => deleteFaq(faq.id)} className="p-1 rounded-full bg-red-500 text-white hover:bg-red-600" aria-label={`Delete FAQ ${faq.id}`}>
                  <Trash2 size={16} />
                </button>
              </div>
            )}
            <button
              className="flex justify-between items-center w-full text-left font-semibold text-lg text-bubble-text-dark hover:text-bubble-primary transition-colors focus:outline-none"
              onClick={() => setOpenQuestion(openQuestion === faq.id ? null : faq.id)}
              aria-expanded={openQuestion === faq.id}
              aria-controls={`faq-answer-${faq.id}`}
            >
              {isCustomizationMode ? (
                <textarea
                  value={faq.question}
                  onChange={(e) => handleFaqChange(faq.id, 'question', e.target.value)}
                  className="w-full font-semibold text-lg text-bubble-text-dark p-1 rounded-md border border-gray-300 editable-text mr-4"
                  rows={1}
                  onClick={(e) => e.stopPropagation()} // Prevent accordion toggle when editing
                  aria-label={`Edit question for FAQ ${faq.id}`}
                />
              ) : (
                <span>{faq.question}</span>
              )}
              <motion.span
                animate={{ rotate: openQuestion === faq.id ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown size={24} className="text-bubble-primary" />
              </motion.span>
            </button>
            <AnimatePresence>
              {openQuestion === faq.id && (
                <motion.div
                  id={`faq-answer-${faq.id}`}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="mt-3 text-bubble-text-light leading-relaxed"
                >
                  {isCustomizationMode ? (
                    <textarea
                      value={faq.answer}
                      onChange={(e) => handleFaqChange(faq.id, 'answer', e.target.value)}
                      className="w-full p-1 rounded-md border border-gray-300 editable-text"
                      rows={3}
                      aria-label={`Edit answer for FAQ ${faq.id}`}
                    />
                  ) : (
                    faq.answer
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )) : (
            <p className="text-center text-bubble-text-light text-lg p-6">No questions found matching your search.</p>
        )}
      </div>
      {isCustomizationMode ? (
        <ContentEditable
          tagName="p"
          className="max-w-3xl mx-auto text-center text-sm text-bubble-text-light mt-8 editable-text"
          initialContent="We frequently update our Q&A section with new information."
        />
      ) : (
        <p className="max-w-3xl mx-auto text-center text-sm text-bubble-text-light mt-8">
          We frequently update our Q&A section with new information.
        </p>
      )}
    </SectionWrapper>
  );
};