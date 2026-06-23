"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CanvasLayer from "@/components/CanvasLayer";
import Navigation from "@/components/layout/Navigation";
import PageLoader from "@/components/layout/PageLoader";
import Indicator from "@/components/layout/Indicator";
import HtmlOverlay from "@/components/HtmlOverlay";

export default function Home() {
  useEffect(() => {
    // 1. Initialize Lenis
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    
    // 2. Sync Lenis with GSAP
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
      lenis.destroy();
    };
  }, []);

  return (
    <main className="relative w-full min-h-screen overflow-x-hidden">
      <Indicator />
      <PageLoader />
      <Navigation />
      
      {/* 3D WebGL Background Layer (Fixed) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <CanvasLayer />
      </div>

      {/* DOM/HTML Layer (Scrollable) */}
      <div className="relative z-10 w-full" id="main-scroll-container">
        <HtmlOverlay />
      </div>
    </main>
  );
}
