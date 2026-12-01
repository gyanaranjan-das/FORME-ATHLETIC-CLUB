'use client';

import { useState } from 'react';
import { Navbar } from './layout/Navbar';
import { ScrollProgress } from './common/ScrollProgress';
import { Hero } from './sections/Hero';
import { Marquee } from './common/Marquee';
import { Philosophy } from './sections/Philosophy';
import { Programs } from './sections/Programs';
import { Studio } from './sections/Studio';
import { Trainers } from './sections/Trainers';
import { Statistics } from './sections/Statistics';
import { Membership } from './sections/Membership';
import { Testimonials } from './sections/Testimonials';
import { FAQ } from './sections/FAQ';
import { Contact } from './sections/Contact';
import { Footer } from './layout/Footer';

export function HomeClient() {
  const [selectedPlan, setSelectedPlan] = useState('Not decided');

  return (
    <div className="min-h-screen bg-[#F4F3EE] text-[#171916]">
      <ScrollProgress />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#C5F467] focus:text-[#171916] focus:px-4 focus:py-2 focus:font-mono-label focus:rounded-[2px]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <Marquee />
        <Philosophy />
        <Programs />
        <Studio />
        <Trainers />
        <Statistics />
        <Membership
          selectedPlan={selectedPlan}
          onSelectPlan={setSelectedPlan}
        />
        <Testimonials />
        <FAQ />
        <Contact selectedPlan={selectedPlan} />
      </main>

      <Footer />
    </div>
  );
}
