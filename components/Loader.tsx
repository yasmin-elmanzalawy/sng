"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/**
 * "Warp jump" intro: the stars stretch into hyperspace streaks around the
 * logo, a white flash hits, and the page drops out of warp (the page itself
 * plays the matching `warp-arrive` animation, see app/page.tsx).
 */

interface SupernovaLoaderProps {
  onComplete?: () => void;
}

// When the flash is at its brightest; the page takes over from here.
const FLASH_PEAK_MS = 1850;

// Deterministic pseudo-random numbers: this markup is rendered into the static
// HTML, so the streaks must come out the same on the server and the client.
function rand(i: number, seed: number) {
  const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const COLORS = ["#ffffff", "#e9d5ff", "#c084fc", "#93c5fd", "#f9c275"];

const STREAKS = Array.from({ length: 140 }, (_, i) => ({
  angle: (rand(i, 1) * 360).toFixed(1),
  start: (2 + rand(i, 2) * 30).toFixed(1), // vmin from the centre
  thickness: (rand(i, 3) * 1.5 + 1).toFixed(1),
  color: COLORS[i % COLORS.length],
  duration: (1.1 + rand(i, 4) * 0.6).toFixed(2),
  delay: (rand(i, 5) * 0.35).toFixed(2),
}));

export default function SupernovaLoader({ onComplete }: SupernovaLoaderProps) {
  // The timer is set up once on mount, so read the latest callback via a ref.
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      onCompleteRef.current?.();
    };

    const timer = setTimeout(finish, FLASH_PEAK_MS);

    // Let visitors skip the intro with a click, tap or key press.
    window.addEventListener("pointerdown", finish);
    window.addEventListener("keydown", finish);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointerdown", finish);
      window.removeEventListener("keydown", finish);
    };
  }, []);

  return (
    <div className="warp-loader" role="status" aria-label="Loading Supernova Gaming">
      <style>{`
        .warp-loader {
          position: fixed; inset: 0; z-index: 100; overflow: hidden;
          background: radial-gradient(circle at 50% 50%, #140828 0%, #05030c 70%);
        }
        .warp-streak {
          position: absolute; left: 50%; top: 50%; width: 2px; border-radius: 2px;
          transform-origin: 0 50%; will-change: transform, opacity;
          animation-name: warp-streak; animation-fill-mode: both;
          animation-timing-function: cubic-bezier(.75, 0, .9, .6);
        }
        @keyframes warp-streak {
          0%   { transform: rotate(var(--a)) translateX(var(--r)) scaleX(1); opacity: 0; }
          10%  { opacity: 1; }
          100% { transform: rotate(var(--a)) translateX(75vmax) scaleX(70); opacity: 1; }
        }
        .warp-logo {
          position: absolute; left: 50%; top: 50%;
          animation: warp-logo 1.9s ease-in both;
        }
        @keyframes warp-logo {
          0%   { opacity: 0; transform: translate(-50%, -50%) scale(.6); }
          20%  { opacity: 1; }
          80%  { opacity: 1; transform: translate(-50%, -50%) scale(1.05); }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(2.6); }
        }
        .warp-label {
          position: absolute; left: 0; right: 0; top: calc(50% + 70px);
          text-align: center; letter-spacing: .3em; font-size: 13px; color: #c4b5fd;
          animation: warp-blink .6s ease-in-out 3, warp-fade 1.9s ease-in both;
        }
        @keyframes warp-blink { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
        @keyframes warp-fade { 0%, 75% { opacity: 1; } 100% { opacity: 0; } }
        .warp-flash {
          position: absolute; inset: 0; pointer-events: none;
          background: radial-gradient(circle, #ffffff 0%, #e9d5ff 40%, #a855f7 100%);
          animation: warp-flash-in .25s ease-out 1.6s both;
        }
        @keyframes warp-flash-in { from { opacity: 0; } to { opacity: 1; } }
      `}</style>

      {STREAKS.map((s, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="warp-streak"
          style={
            {
              height: `${s.thickness}px`,
              marginTop: `-${Number(s.thickness) / 2}px`,
              background: s.color,
              "--a": `${s.angle}deg`,
              "--r": `${s.start}vmin`,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}

      <Image
        src="/whitelogo.webp"
        alt=""
        width={96}
        height={96}
        priority
        className="warp-logo"
      />
      <div className="warp-label square-px" aria-hidden="true">
        ENTERING ORBIT
      </div>
      <div className="warp-flash" aria-hidden="true" />
    </div>
  );
}
