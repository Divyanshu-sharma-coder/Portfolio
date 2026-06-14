import { useState, useEffect, useRef, useCallback } from "react";
import ttsVoice from "../assets/TTS VOICE/voice-ai-venom-2026-02-17-151602.mp3";

const BUBBLE_TEXT = "Welcome to Divyanshu's Portfolio!";

// Session level flag TTS only plays once per page load and survives remounts and route changes
let hasPlayedThisSession = false;

/**
 * Manga style speech bubble with typewriter text and TTS.
 * Positioned above and to the left of the robot on the Home page.
 */
export function RobotChatBubble() {
  const [visible, setVisible] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [done, setDone] = useState(false);
  const [audioBlocked, setAudioBlocked] = useState(false);
  const spoken = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Preload the TTS audio on mount so there is zero lag when the bubble appears
  useEffect(() => {
    const audio = new Audio(ttsVoice);
    audio.volume = 1;
    audio.preload = "auto";
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  // Force play helper used by Ctrl D cheat code
  const forcePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => {});
    // Rerun typewriter
    setDisplayedText("");
    setDone(false);
    setVisible(true);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayedText(BUBBLE_TEXT.slice(0, i));
      if (i >= BUBBLE_TEXT.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, 45);
  }, []);

  // Try to play audio if blocked by autoplay policy show tap to play hint
  const tryPlay = useCallback(() => {
    if (hasPlayedThisSession) return;       // already played this session
    const audio = audioRef.current;
    if (!audio || spoken.current) return;

    audio.currentTime = 0;
    const p = audio.play();
    if (p) {
      p.then(() => {
        spoken.current = true;
        hasPlayedThisSession = true;
        setAudioBlocked(false);
      }).catch(() => {
        // Autoplay blocked wait for first user interaction
        setAudioBlocked(true);
        const unlock = () => {
          if (!spoken.current && audioRef.current) {
            spoken.current = true;
            hasPlayedThisSession = true;
            audioRef.current.currentTime = 0;
            audioRef.current.play().catch(() => {});
            setAudioBlocked(false);
          }
          document.removeEventListener("click", unlock);
          document.removeEventListener("touchstart", unlock);
          document.removeEventListener("keydown", unlock);
        };
        document.addEventListener("click", unlock, { once: true });
        document.addEventListener("touchstart", unlock, { once: true });
        document.addEventListener("keydown", unlock, { once: true });
      });
    }
  }, []);

  // Show bubble after Spline loads and fire TTS at the same moment
  useEffect(() => {
    const show = setTimeout(() => {
      setVisible(true);
      tryPlay();
    }, 2400);
    return () => clearTimeout(show);
  }, [tryPlay]);

  // Typewriter effect starts at the same tick as TTS
  useEffect(() => {
    if (!visible) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayedText(BUBBLE_TEXT.slice(0, i));
      if (i >= BUBBLE_TEXT.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, 45);
    return () => clearInterval(interval);
  }, [visible]);

  // Ctrl D cheat code to replay TTS and typewriter
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "d") {
        e.preventDefault();
        forcePlay();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [forcePlay]);

  // Manual play handler for the speaker button
  const handleSpeakerClick = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    spoken.current = true;
    hasPlayedThisSession = true;
    audio.currentTime = 0;
    audio.play().catch(() => {});
    setAudioBlocked(false);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="absolute z-30 select-none"
      style={{
        /* sit above and slightly left of the robot */
        top: "-10px",
        left: "50%",
        transform: "translateX(-50%)",
        animation: "bubblePop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both",
      }}
    >
      {/* Bubble body */}
      <div
        className="relative px-5 py-3 rounded-2xl"
        style={{
          background: "#fff",
          color: "#1a1a1a",
          fontFamily: "'Comic Sans MS', 'Chalkboard SE', 'Patrick Hand', cursive",
          fontSize: "14px",
          fontWeight: 700,
          lineHeight: 1.35,
          maxWidth: 220,
          boxShadow: "0 4px 20px rgba(0,0,0,0.35), inset 0 0 0 2.5px #222",
          borderRadius: "20px 20px 20px 6px",
        }}
      >
        {/* Manga style inner dots and emphasis lines */}
        <div
          className="absolute -top-1 -right-1 w-3 h-3 rounded-full"
          style={{ background: "#e50914", boxShadow: "0 0 8px #e50914" }}
        />

        {/* Text with cursor */}
        <span>{displayedText}</span>
        {!done && (
          <span
            className="inline-block w-[2px] h-[14px] ml-[2px] align-middle"
            style={{
              background: "#e50914",
              animation: "bubbleCursor 0.6s step-end infinite",
            }}
          />
        )}

        {/* Speaker button shown when autoplay is blocked or as replay */}
        {(audioBlocked || done) && (
          <button
            onClick={handleSpeakerClick}
            className="pointer-events-auto"
            style={{
              position: "absolute",
              top: -10,
              right: -10,
              width: 26,
              height: 26,
              borderRadius: "50%",
              background: audioBlocked ? "#e50914" : "#333",
              border: "2px solid #222",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              animation: audioBlocked ? "bubbleCursor 0.8s ease-in-out infinite" : "none",
              boxShadow: audioBlocked ? "0 0 10px #e50914" : "none",
              padding: 0,
            }}
            title={audioBlocked ? "Tap to hear voice" : "Replay voice"}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
            </svg>
          </button>
        )}
      </div>

      {/* Tail manga thought trail */}
      <div className="relative flex flex-col items-start" style={{ marginLeft: 28 }}>
        <div
          className="rounded-full"
          style={{
            width: 14,
            height: 14,
            background: "#fff",
            border: "2.5px solid #222",
            marginTop: -2,
          }}
        />
        <div
          className="rounded-full"
          style={{
            width: 9,
            height: 9,
            background: "#fff",
            border: "2px solid #222",
            marginTop: 2,
            marginLeft: 6,
          }}
        />
        <div
          className="rounded-full"
          style={{
            width: 5,
            height: 5,
            background: "#fff",
            border: "1.5px solid #222",
            marginTop: 1,
            marginLeft: 12,
          }}
        />
      </div>
    </div>
  );
}
