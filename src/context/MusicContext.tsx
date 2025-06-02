
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

export type MoodType = 'sad' | 'romantic' | 'chill' | 'motivational';

interface MusicContextType {
  isPlaying: boolean;
  currentMood: MoodType;
  togglePlay: () => void;
  setMood: (mood: MoodType) => void;
  volume: number;
  setVolume: (volume: number) => void;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

const musicTracks = {
  sad: 'https://res.cloudinary.com/dplvjyy58/video/upload/v1748848478/sad_xotinz.mp3',
  romantic: 'https://res.cloudinary.com/dplvjyy58/video/upload/v1748848479/romantic_zh3mpl.mp3',
  chill: 'https://res.cloudinary.com/dplvjyy58/video/upload/v1748848477/chill_cufj0w.mp3',
  motivational: 'https://res.cloudinary.com/dplvjyy58/video/upload/v1748848477/motivation_egrg1h.mp3'
};

export const MusicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentMood, setCurrentMood] = useState<MoodType>('chill');
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const savedMood = localStorage.getItem('musicMood') as MoodType | null;
    const savedVolume = localStorage.getItem('musicVolume');
    
    if (savedMood) {
      setCurrentMood(savedMood);
    }
    
    if (savedVolume) {
      setVolume(parseFloat(savedVolume));
    }
    
    audioRef.current = new Audio(musicTracks[currentMood]);
    audioRef.current.loop = true;
    audioRef.current.volume = volume;
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = musicTracks[currentMood];
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
      }
      localStorage.setItem('musicMood', currentMood);
    }
  }, [currentMood]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      localStorage.setItem('musicVolume', volume.toString());
    }
  }, [volume]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
    }
    
    setIsPlaying(!isPlaying);
  };

  const setMood = (mood: MoodType) => {
    setCurrentMood(mood);
  };

  return (
    <MusicContext.Provider value={{ isPlaying, currentMood, togglePlay, setMood, volume, setVolume }}>
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const context = useContext(MusicContext);
  if (context === undefined) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
};
