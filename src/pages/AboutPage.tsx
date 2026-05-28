import React, { useState, useEffect, lazy, Suspense } from 'react';
import { motion } from 'motion/react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { useInView } from '@/hooks/useInView';
import { useCountUp } from '@/hooks/useCountUp';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Rocket, Eye, Award, ShieldCheck, Lightbulb, Users, Globe, Building2, Calendar, Target, GraduationCap } from 'lucide-react';
import { SEO } from '@/components/ui/seo';

const WavyBackground = lazy(() => import('@/components/ui/wavy-background').then(module => ({ default: module.WavyBackground })));

export function AboutPage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-[#f5f5f0] selection:bg-[#1a2e1a] selection:text-white"
    >
      <SEO 
        title="About Us"
        description="Learn about Evergreen Academy's history, mission and vision. Founded in 1999, we have been nurturing intellectual curiosity and character for over 25 years."
        url="https://www.evergreenacademy.edu/about"
      />
      <Navbar />
      <main>
        <AboutHero />
        <OurStory />
        <MissionVision />
        <CoreValues />
        <LeadershipTeam />
        <EvolutionTimeline />
        <JoinFamily />
      </main>
      <Footer />
    </motion.div>
  );
}

function AboutHero() {
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'About Us' }
  ];

  return (
    <header className="relative h-[70vh] flex items-center overflow-hidden">
      <Suspense fallback={<div className="absolute inset-0 bg-[#1a2e1a] z-0" />}>
        <WavyBackground 
          containerClassName="absolute inset-0 z-0 h-full w-full"
          colors={["#1a2e1a", "#2d5016", "#1a2e1a", "#4ade80", "#1a2e1a"]}
          backgroundFill="#1a2e1a"
          waveOpacity={0.3}
        />
      </Suspense>
      <div className="absolute inset-0 z-10 bg-black/20"></div>
      <div className="relative z-20 container mx-auto px-6 w-full text-center">
        <Breadcrumb items={breadcrumbItems} />
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-7xl md:text-9xl font-black text-white uppercase tracking-tighter leading-none"
        >
          ABOUT US
        </motion.h1>
      </div>
    </header>
  );
}

function OurStory() {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-32 px-6 container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center overflow-hidden">
      <div 
        className={`relative transition-all duration-700 ease-out transform ${
          isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-[60px]'
        }`}
      >
        <img 
          className="w-full aspect-[4/3] object-cover rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" 
          src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800&auto=format&fit=crop"
        />
        <div 
          className={`absolute -bottom-6 -right-6 bg-[#1a2e1a] p-8 text-white rounded-2xl shadow-2xl hidden lg:block transition-all duration-500 delay-500 transform ${
            isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}
        >
          <p className="text-5xl font-black mb-0 leading-none">1999</p>
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Established</p>
        </div>
      </div>
      <div 
        className={`flex flex-col gap-8 transition-all duration-700 ease-out transform ${
          isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[60px]'
        }`}
      >
        <div className="relative">
          <h2 className="text-5xl font-black text-[#1a2e1a] uppercase mb-2 tracking-tighter">Our Story</h2>
          <div className="w-32 h-1.5 bg-[#4ade80]"></div>
        </div>
        <p className="text-[#111] text-xl font-medium leading-relaxed">
          Evergreen Academy was born from a vision of academic rigor meeting sustainable ethics. Founded in the heart of the educational district, we began as a small cohort of visionary educators dedicated to rethinking how modern curricula interact with real-world environmental and social challenges.
        </p>
        <p className="text-gray-600 text-lg leading-relaxed">
          Over the last two decades, our campus has grown into a world-class facility, yet our core philosophy remains unchanged: to provide a structured environment where excellence isn't just an outcome, but a daily practice. We cultivate leaders who are as empathetic as they are analytical.
        </p>
        <p className="text-gray-600 text-lg leading-relaxed">
          Today, we stand at the forefront of global education, consistently ranked among the top institutions for our innovative STEM pathways and our commitment to liberal arts that foster critical, independent thinking in a rapidly changing world.
        </p>
      </div>
    </section>
  );
}

function MissionVision() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  return (
    <section ref={ref} className="grid grid-cols-1 md:grid-cols-2 min-h-[60vh] overflow-hidden">
      <div 
        className={`bg-[#1a2e1a] p-12 md:p-24 flex flex-col justify-center items-start transition-all duration-700 ease-out transform ${
          isInView ? 'opacity-100 translate-y-0 translate-x-0' : 'opacity-0 translate-y-[60px]'
        }`}
      >
        <motion.div
          animate={isInView ? { rotate: 360 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-[#4ade80] mb-8"
        >
          <Rocket size={56} />
        </motion.div>
        <h3 className="text-4xl font-black text-white uppercase mb-6 tracking-tighter">Our Mission</h3>
        <p className="text-white/80 text-xl font-medium max-w-xl leading-relaxed">
          To empower a diverse community of learners through a rigorous, interdisciplinary curriculum that fosters intellectual curiosity, environmental stewardship, and the courage to lead with integrity in a global society.
        </p>
      </div>
      <div 
        className={`bg-white p-12 md:p-24 flex flex-col justify-center items-start transition-all duration-700 ease-out transform ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[60px]'
        }`}
        style={{ transitionDelay: '200ms' }}
      >
        <motion.div
           animate={isInView ? { rotate: 360 } : {}}
           transition={{ duration: 1, delay: 0.7 }}
           className="text-[#1a2e1a] mb-8"
        >
          <Eye size={56} />
        </motion.div>
        <h3 className="text-4xl font-black text-[#1a2e1a] uppercase mb-6 tracking-tighter">Our Vision</h3>
        <p className="text-gray-600 text-xl font-medium max-w-xl leading-relaxed">
          To be the global benchmark for structured excellence in education, where every student graduates as a socially responsible innovator capable of solving the world's most complex challenges through sustainable thinking.
        </p>
      </div>
    </section>
  );
}

function CoreValues() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  const values = [
    { title: 'Excellence', desc: 'Striving for the highest standards in every academic and personal pursuit.', icon: Award },
    { title: 'Integrity', desc: 'Holding ourselves accountable through honest and ethical conduct.', icon: ShieldCheck },
    { title: 'Innovation', desc: 'Embracing creative solutions and new technologies in learning.', icon: Lightbulb },
    { title: 'Diversity', desc: 'Celebrating the richness of our multi-cultural global community.', icon: Globe },
    { title: 'Community', desc: 'Building strong, collaborative networks for shared success.', icon: Users },
  ];

  return (
    <section ref={ref} className="py-32 px-6 container mx-auto text-center overflow-hidden">
      <h2 
        className={`text-5xl font-black text-[#1a2e1a] uppercase mb-20 tracking-tighter transition-all duration-500 ease-out transform ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[40px]'
        }`}
      >
        Core Values
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-5 gap-8">
        {values.map((v, i) => {
          let colSpanClass = 'col-span-1 lg:col-span-1';
          if (i === 4) {
            colSpanClass = 'col-span-2 md:col-span-3 lg:col-span-1';
          } else if (i === 3) {
            colSpanClass = 'col-span-1 md:col-span-3 lg:col-span-1';
          } else {
            colSpanClass = 'col-span-1 md:col-span-2 lg:col-span-1';
          }
          return (
            <div
              key={v.title}
              className={`p-8 bg-white rounded-3xl border border-gray-100 flex flex-col items-center group hover:bg-[#1a2e1a] hover:border-[#4ade80] transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-2 transform ${colSpanClass} ${
                isInView ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-[0.95] translate-y-[30px]'
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className={`w-16 h-16 rounded-full bg-[#f5f5f0] flex items-center justify-center mb-6 group-hover:bg-[#4ade80] transition-colors duration-300 transform group-hover:scale-110 shadow-inner`}>
                <v.icon className="text-[#1a2e1a] group-hover:text-white transition-colors duration-300" size={32} />
              </div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-4 group-hover:text-white transition-colors">{v.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed group-hover:text-white/80 transition-colors">{v.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function LeadershipTeam() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  const team = [
    { name: 'Dr. Elias Thorne', role: 'Executive Principal', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop', desc: 'A veteran educator with 25 years of experience in global school governance and curriculum design.' },
    { name: 'Prof. Sarah Jenkins', role: 'Academic Director', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop', desc: 'Pioneer in interdisciplinary STEAM education and former head of national academic standards.' },
    { name: 'Mr. Julian Vance', role: 'Director of Operations', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop', desc: 'Expert in sustainable facility management and student-centric administrative structures.' },
  ];

  return (
    <section ref={ref} className="bg-[#1a2e1a] py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 
          className={`text-5xl font-black text-white uppercase mb-20 text-center tracking-tighter transition-all duration-500 ease-out transform ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[40px]'
          }`}
        >
          Our Leadership
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {team.map((member, i) => (
            <Link 
              key={member.name}
              to="/faculty"
              className={`bg-white/5 p-6 rounded-3xl border border-white/10 hover:bg-white/10 transition-all duration-300 group hover:-translate-y-2 transform no-underline block ${
                i === 2 ? 'md:col-span-2 lg:col-span-1 max-w-md mx-auto md:max-w-none' : ''
              } ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[60px]'
              }`}
              style={{ transitionDelay: `${i * 200}ms` }}
            >
              <div className="overflow-hidden rounded-2xl mb-8">
                <img 
                  alt={member.name} 
                  className="w-full aspect-[3/4] object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105" 
                  src={member.image} 
                />
              </div>
              <h4 className="text-3xl font-black text-white uppercase mb-1 tracking-tight">{member.name}</h4>
              <p className="text-[10px] font-bold uppercase text-[#4ade80] tracking-[0.2em] mb-4">{member.role}</p>
              <p className="text-white/60 font-medium leading-relaxed">{member.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function EvolutionTimeline() {
  const [sectionRef, isInView] = useInView<HTMLElement>({ threshold: 0.1 });
  
  const timelineItems = [
    { year: 1999, title: 'Foundation', desc: 'Evergreen Academy opens its doors to the first cohort of 100 students in our historic East Wing.' },
    { year: 2008, title: 'Campus Expansion', desc: "The 'Green Hub' sustainable laboratory is inaugurated, setting a new standard for eco-centric learning spaces." },
    { year: 2015, title: 'National Recognition', desc: 'Ranked #1 for Sustainable Innovation in the National Academic Excellence Awards.' },
    { year: 2024, title: 'Global Accreditation', desc: "Achieving international Ivy-Pathway status, connecting our students to the world's most prestigious universities." },
  ];

  return (
    <section ref={sectionRef} className="py-32 px-6 container mx-auto">
      <h2 
        className={`text-5xl font-black text-[#1a2e1a] uppercase mb-24 text-center tracking-tighter transition-all duration-500 ease-out transform ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[40px]'
        }`}
      >
        Our Evolution
      </h2>
      <div className="relative">
        <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gray-200">
           {/* Progress Line */}
           <div 
             className={`absolute top-0 left-0 w-full bg-[#1a2e1a] transition-all duration-[2000ms] ease-linear`}
             style={{ height: isInView ? '100%' : '0%' }}
           />
        </div>
        <div className="space-y-24">
          {timelineItems.map((item, i) => (
            <TimelineItem key={item.year} item={item} index={i} isVisible={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface TimelineItemProps {
  item: {
    year: number;
    title: string;
    desc: string;
  };
  index: number;
  isVisible: boolean;
  key?: any;
}

function TimelineItem({ item, index, isVisible }: TimelineItemProps) {
  const isEven = index % 2 === 0;
  const count = useCountUp(item.year, 1500, isVisible);

  return (
    <div className="flex flex-col md:flex-row items-start md:items-center relative pl-12 md:pl-0">
      {/* Timeline Dot */}
      <div 
        className="absolute left-4 md:left-1/2 transform -translate-x-1/2 z-10 bg-[#1a2e1a] w-5 h-5 rounded-full border-4 border-[#f5f5f0] transition-all duration-500"
        style={{ transitionDelay: `${index * 300}ms` }}
      />

      {/* Left text for alternating desktop layout */}
      <div className={`w-full md:w-1/2 ${isEven ? 'md:pr-16 md:text-right hidden md:block' : 'hidden'}`}>
        <div 
          className={`transition-all duration-700 ease-out transform ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-[40px]'
          }`}
          style={{ transitionDelay: `${index * 300}ms` }}
        >
          <span className="text-4xl font-black text-[#4ade80] mb-2 block leading-none">{count}</span>
          <h4 className="text-2xl font-black text-[#1a2e1a] uppercase mb-2 tracking-tight">{item.title}</h4>
          <p className="text-gray-500 font-medium leading-relaxed max-w-md ml-auto mr-0">{item.desc}</p>
        </div>
      </div>

      {/* Content container that shows on Mobile for Even, and normally on Desktop for Odd */}
      <div className={`w-full md:w-1/2 ${isEven ? 'md:pl-16 md:text-left md:hidden' : 'md:pl-16 md:text-left'}`}>
        <div 
          className={`transition-all duration-700 ease-out transform ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[40px]'
          }`}
          style={{ transitionDelay: `${index * 300}ms` }}
        >
          <span className="text-4xl font-black text-[#4ade80] mb-2 block leading-none">{count}</span>
          <h4 className="text-2xl font-black text-[#1a2e1a] uppercase mb-2 tracking-tight">{item.title}</h4>
          <p className="text-gray-500 font-medium leading-relaxed max-w-md">{item.desc}</p>
        </div>
      </div>

      {/* Spacing for Even items on Desktop */}
      <div className={`w-full md:w-1/2 hidden md:block ${isEven ? '' : 'hidden'}`} />
    </div>
  );
}

function JoinFamily() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  return (
    <section ref={ref} className="bg-[#1a2e1a] py-40 relative overflow-hidden">
      <div 
        className={`absolute inset-0 opacity-10 font-black text-white pointer-events-none select-none text-[20vw] flex items-center justify-center transition-all duration-1000 transform ${
          isInView ? 'scale-100 opacity-10' : 'scale-150 opacity-0'
        }`}
      >
        EVERGREEN
      </div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 
           className={`text-5xl md:text-8xl font-black text-white uppercase mb-16 tracking-tighter transition-all duration-700 transform ${
             isInView ? 'translate-y-0 opacity-100' : 'translate-y-[40px] opacity-0'
           }`}
        >
          Join The Evergreen Family
        </h2>
        <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
          <Link 
            to="/admissions"
            className={`bg-white text-[#1a2e1a] px-12 py-5 rounded font-black uppercase text-sm tracking-widest hover:bg-[#4ade80] hover:text-white transition-all duration-300 transform no-underline inline-block ${
              isInView ? 'translate-y-0 opacity-100' : 'translate-y-[20px] opacity-0'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            Apply Now
          </Link>
          <Link 
            to="/contact"
            className={`border-2 border-white text-white px-12 py-5 rounded font-black uppercase text-sm tracking-widest hover:bg-white hover:text-[#1a2e1a] transition-all duration-300 transform no-underline inline-block ${
              isInView ? 'translate-y-0 opacity-100' : 'translate-y-[20px] opacity-0'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
