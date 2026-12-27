"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { AuroraBackground, ParticleCanvas } from "@/components/ui/AuroraBackground";
import {
  ScrollProgress,
  BackToTop,
  AnimatedCursor,
  LoadingScreen,
} from "@/components/ui/ClientUtils";
import VisitorCounter from "@/components/ui/VisitorCounter";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Stats from "@/components/sections/Stats";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Achievements from "@/components/sections/Achievements";
import Leadership from "@/components/sections/Leadership";
import Certifications from "@/components/sections/Certifications";
import CurrentLearning from "@/components/sections/CurrentLearning";
import CareerRoadmap from "@/components/sections/CareerRoadmap";
import GitHubStats from "@/components/sections/GitHubStats";
import Blog from "@/components/sections/Blog";
import Contact from "@/components/sections/Contact";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <>
          <ScrollProgress />
          <AnimatedCursor />
          <AuroraBackground />
          <ParticleCanvas />
          <Navbar />

          <main className="relative z-10">
            <Hero />
            <Stats />
            <About />
            <Skills />
            <Projects />
            <Achievements />
            <Leadership />
            <Certifications />
            <CurrentLearning />
            <CareerRoadmap />
            <GitHubStats />
            <Blog />
            <Contact />
          </main>

          <Footer />
          <BackToTop />
          <VisitorCounter />
        </>
      )}
    </>
  );
}
