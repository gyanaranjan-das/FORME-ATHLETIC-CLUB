import { useState } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Hero } from '../components/sections/Hero';
import { Marquee } from '../components/common/Marquee';
import { Philosophy } from '../components/sections/Philosophy';
import { Programs } from '../components/sections/Programs';
import { Studio } from '../components/sections/Studio';
import { Trainers } from '../components/sections/Trainers';
import { Statistics } from '../components/sections/Statistics';
import { Membership } from '../components/sections/Membership';
import { Testimonials } from '../components/sections/Testimonials';
import { FAQ } from '../components/sections/FAQ';
import { Contact } from '../components/sections/Contact';
import { Footer } from '../components/layout/Footer';

export function App() {
  const [selectedPlan, setSelectedPlan] = useState('Not decided');

  return (
    <div className="min-h-screen bg-[#F4F3EE] text-[#171916]">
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

export default App;
