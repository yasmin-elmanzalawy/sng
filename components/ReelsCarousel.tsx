"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FaTiktok, FaEye, FaHeart } from "react-icons/fa";
import { TIKTOK_VIDEOS, SOCIAL_LINKS } from "@/lib/site";

// "https://www.tiktok.com/@user/video/7592649509847682324?is_from_webapp=1" -> "7592649509847682324"
const REELS = TIKTOK_VIDEOS.flatMap((v) => {
  const id = v.url.match(/\/video\/(\d+)/)?.[1];
  return id ? [{ ...v, id }] : [];
});

export default function ReelsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges]);

  const scrollByCards = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-reel]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  if (REELS.length === 0) return null;

  const arrow =
    "absolute top-1/2 z-20 hidden -translate-y-1/2 h-12 w-12 items-center justify-center rounded-full border border-[#a855f7]/60 bg-[#1a0f33]/90 text-white backdrop-blur transition-all duration-300 hover:bg-[#2a1650] hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] disabled:pointer-events-none disabled:opacity-0 md:flex";

  return (
    <section aria-labelledby="reels-heading" className="relative w-full overflow-hidden px-6 py-16 sm:py-20">
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col items-center justify-center text-center">
          <h2 id="reels-heading" className="title-font text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-[0.2em] text-white uppercase">
            Latest Reels
          </h2>
          <div className="mt-3 flex items-center justify-center gap-3">
            <span className="h-[1px] w-12 bg-gradient-to-r from-transparent via-[#a855f7]/60 to-[#F9C275]" />
            <span className="text-xs text-[#F9C275]">✦</span>
            <span className="h-[1px] w-12 bg-gradient-to-l from-transparent via-[#a855f7]/60 to-[#F9C275]" />
          </div>
          {SOCIAL_LINKS.tiktok && (
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="square-px mt-6 inline-flex min-h-[44px] items-center gap-3 rounded-full border border-[#a855f7]/60 bg-[#1a0f33]/80 px-6 text-sm tracking-wider text-white transition-all duration-300 hover:bg-[#2a1650] hover:shadow-[0_0_20px_rgba(168,85,247,0.45)]"
            >
              <FaTiktok className="h-4 w-4" aria-hidden="true" />
              FOLLOW @THESNGSHORTS
            </a>
          )}
        </div>

        {/* Carousel */}
        <div className="relative mt-12">
          <button type="button" aria-label="Previous videos" onClick={() => scrollByCards(-1)} disabled={atStart} className={`${arrow} -left-4 lg:-left-16`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
          </button>

          <div
            ref={trackRef}
            onScroll={updateEdges}
            className="reels-track mx-auto flex w-fit max-w-full snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
          >
            {REELS.map((reel, i) => (
              <div
                key={reel.id}
                data-reel
                className="flex w-[min(280px,calc(100vw-48px))] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#4c1d95]/70 bg-[#0b061d] shadow-[0_0_30px_rgba(168,85,247,0.15)] sm:w-[300px]"
              >
                <iframe
                  src={`https://www.tiktok.com/player/v1/${reel.id}?music_info=1&description=1&rel=0`}
                  title={`Supernova Gaming TikTok video ${i + 1}`}
                  loading="lazy"
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="block aspect-[9/16] w-full border-0 bg-black"
                />
                <div className="flex items-center gap-3 whitespace-nowrap px-3 py-3 text-[13px] text-gray-200 sm:gap-5 sm:px-4 sm:text-sm" style={{ fontFamily: "var(--font-poppins), sans-serif" }}>
                  {reel.views && (
                    <span className="inline-flex items-center gap-2">
                      <FaEye className="h-4 w-4 text-[#c084fc]" aria-hidden="true" />
                      <span><strong className="font-semibold text-white">{reel.views}</strong> views</span>
                    </span>
                  )}
                  {reel.likes && (
                    <span className="inline-flex items-center gap-2">
                      <FaHeart className="h-4 w-4 text-[#f472b6]" aria-hidden="true" />
                      <span><strong className="font-semibold text-white">{reel.likes}</strong> likes</span>
                    </span>
                  )}
                  <a
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex min-h-[44px] items-center text-[#c084fc] hover:text-white"
                    aria-label={`Watch video ${i + 1} on TikTok`}
                  >
                    <FaTiktok className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <button type="button" aria-label="Next videos" onClick={() => scrollByCards(1)} disabled={atEnd} className={`${arrow} -right-4 lg:-right-16`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>
      </div>

      <style jsx>{`
        .reels-track {
          scrollbar-width: thin;
          scrollbar-color: #6d28d9 transparent;
        }
      `}</style>
    </section>
  );
}
