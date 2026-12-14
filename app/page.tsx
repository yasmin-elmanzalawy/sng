"use client";

import { useState, useEffect } from "react";

import Loader from "../components/Loader";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutPlanet from "../components/About";
import ReelsCarousel from "../components/ReelsCarousel";
import Services from "../components/Services";
import Clients from "../components/Clients";
import Footer from "@/components/Footer";

import Starfield from "../components/Starfield";
import GlowCursor from "../components/GlowCursor";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  // True when the page is arriving straight from the warp intro.
  const [warped, setWarped] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    // Show the intro once per browser session, and never to visitors who
    // asked their device to reduce motion.
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || sessionStorage.getItem("hasLoaded") === "true") {
      setLoading(false);
      return;
    }

    // Safety net in case the loader animation never reports completion.
    const fallback = setTimeout(finishLoading, 6000);
    return () => clearTimeout(fallback);
  }, []);

  function finishLoading() {
    sessionStorage.setItem("hasLoaded", "true");
    setWarped(true);
    setLoading(false);
  }

  // Manage body class for hiding global footer while loader is active
  useEffect(() => {
    if (loading) {
      document.body.classList.add("is-loading");
    } else {
      document.body.classList.remove("is-loading");
    }

    return () => {
      document.body.classList.remove("is-loading");
    };
  }, [loading]);

  // Prevent hydration mismatch during initial check
  if (!isMounted) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-[#05060a] text-white">
        <Loader />
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#05060a] text-white">
      {/* LOADER */}
      {loading ? (
        <Loader onComplete={finishLoading} />
      ) : (
        <>
          {/* BACKGROUND LAYERS */}
          <div className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_8%,rgba(168,85,247,0.22),transparent_60%),radial-gradient(ellipse_50%_40%_at_85%_90%,rgba(255,93,58,0.10),transparent_60%),radial-gradient(ellipse_50%_40%_at_10%_85%,rgba(168,85,247,0.10),transparent_60%)]" />

          <Starfield />
          <GlowCursor />

          {/* CONTENT (the top of the page drops out of warp after the intro) */}
          <div className={warped ? "warp-arrive" : undefined}>
            <Navbar />
            <Hero />
          </div>
          <AboutPlanet />
          <ReelsCarousel />
          <Services />
          <Clients />
          <Footer />

          {/* VIGNETTE OVERLAY */}
          <div className="pointer-events-none fixed inset-0 z-30 bg-[radial-gradient(ellipse_130%_100%_at_50%_40%,transparent_50%,rgba(0,0,0,0.5)_100%)]" />

          {/* The intro's white flash, fading away as the page arrives */}
          {warped && <div className="warp-flash-out" aria-hidden="true" />}
        </>
      )}
    </main>
  );
}