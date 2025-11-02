"use client";
import { useEffect } from "react";

interface WelcomeScreenProps {
  setCurrentScreen: (screen: string) => void;
  setIsLoaded: (loaded: boolean) => void;
}

export default function WelcomeScreen({ setCurrentScreen, setIsLoaded }: WelcomeScreenProps) {
  useEffect(() => {
    const welcomeTimer = setTimeout(() => {
      setCurrentScreen("selection");
    }, 1800);

    const loadTimer = setTimeout(() => {
      setIsLoaded(true);
    }, 300);

    return () => {
      clearTimeout(welcomeTimer);
      clearTimeout(loadTimer);
    };
  }, [setCurrentScreen, setIsLoaded]);

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ animation: "fadeIn 0.8s ease-out" }}
    >
      <div className="text-center text-white">
        <div
          className="w-28 h-28 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-8 backdrop-blur-sm"
          style={{ animation: "scaleIn 0.8s ease-out 0.2s both" }}
        >
          <svg
            className="w-14 h-14 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
            />
          </svg>
        </div>

        <h1
          className="text-5xl font-bold mb-4"
          style={{ animation: "fadeIn 0.8s ease-out 0.4s both" }}
        >
          Echo Canvas
        </h1>

        <p
          className="text-lg text-blue-100 mb-2"
          style={{ animation: "fadeIn 0.8s ease-out 0.6s both" }}
        >
          Transform sounds into beautiful art
        </p>

        <div className="w-48 h-1 bg-blue-400/30 rounded-full mx-auto mt-8 overflow-hidden">
          <div className="w-full h-full bg-blue-300 loading-line"></div>
        </div>
      </div>
    </div>
  );
}
