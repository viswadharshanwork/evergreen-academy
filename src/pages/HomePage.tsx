import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { HeroSection } from '@/components/sections/hero';
import { StatsSection } from '@/components/sections/stats';
import { WelcomeSection } from '@/components/sections/welcome';
import { ProgramsSection } from '@/components/sections/programs';
import { NewsSection } from '@/components/sections/news';
import { motion } from 'motion/react';
import { SEO } from '@/components/ui/seo';

export function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <SEO 
        title="Evergreen Academy | Where Excellence Begins"
        description="Welcome to Evergreen Academy. Ranked #1 in the region with 1200+ students, 150 faculty members and 25 years of academic excellence. Explore our programs and apply today."
        url="https://www.evergreenacademy.edu"
      />
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <WelcomeSection />
        <ProgramsSection />
        <NewsSection />
      </main>
      <Footer />
    </motion.div>
  );
}
