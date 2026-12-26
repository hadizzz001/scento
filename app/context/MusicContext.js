"use client";
import { createContext, startTransition, useContext, useState, useRef, useEffect } from "react";

const MusicContext = createContext(null);

export function MusicProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window !== "undefined") {
      // Try to load saved state or default to true for desktop
      const saved = localStorage.getItem("musicIsPlaying");
      if (saved !== null) return JSON.parse(saved);
      return true; // default to playing on first load
    }
    return false;
  });

  const [isMobile, setIsMobile] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // A transition: it waits for the page instead of blanking it while its script loads.
    const checkMobile = () => startTransition(() => setIsMobile(window.innerWidth <= 768));
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Save isPlaying state to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("musicIsPlaying", JSON.stringify(isPlaying));
    }
  }, [isPlaying]);

  // Play/pause audio based on isPlaying and device type
  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.play().catch(() => {
        // Handle play rejection silently
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  // On desktop, if no saved state, start playing by default (handled in useState initializer)

  const toggleMusic = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    <MusicContext.Provider value={{ isPlaying, isMobile, toggleMusic }}>
      {children}
      {/* compressed copy of background.mp3 on Cloudinary; preload="none": the track is
          only downloaded once it actually starts playing */}
      <audio ref={audioRef} src="https://res.cloudinary.com/dciku5di2/video/upload/v1790866368/music_v6_h1sifu.mp3" loop preload="none" />
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error("useMusic must be used inside a MusicProvider");
  }
  return context;
}
