import React, { useState, useEffect, lazy, Suspense } from 'react';
import { motion } from 'motion/react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { useInView } from '@/hooks/useInView';
import { useCountUp } from '@/hooks/useCountUp';
import { Link, useLocation } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/breadcrumb';

const InteractiveSelector = lazy(() => import('@/components/ui/interactive-selector'));
import { 
  Beaker, 
  BookText, 
  Palette, 
  TowerControl as Tower, 
  Check, 
  Search, 
  Theater, 
  Monitor, 
  Trophy,
  Target,
  ClipboardList,
  BrainCircuit,
  Globe,
  ArrowRight,
  Download
} from 'lucide-react';
import { SEO } from '@/components/ui/seo';

export function AcademicsPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [hash]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-[#f5f5f0] selection:bg-[#1a2e1a] selection:text-white"
    >
      <SEO 
        title="Academics"
        description="Explore Evergreen Academy's world class academic programs including STEM Pathways, Liberal Arts, Creative Arts and French International. 100% university placement rate."
        keywords={["STEM education", "liberal arts", "creative arts", "French international program", "university placement", "academic programs"]}
        url="https://www.evergreenacademy.edu/academics"
      />
      <Navbar />
      <main>
        <AcademicsHero />
        <OurPrograms />
        <WhatWeTeach />
        <AcademicCalendar />
        <Suspense fallback={<div className="h-64 animate-pulse bg-gray-200 rounded-xl max-w-7xl mx-auto my-12" />}>
          <InteractiveSelector />
        </Suspense>
        <PhilosophyStats />
        <ReadyToLearn />
      </main>
      <Footer />
    </motion.div>
  );
}

function AcademicsHero() {
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Academics' }
  ];

  return (
    <header className="relative h-[300px] flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <img 
          alt="Evergreen Academy Library" 
          className="w-full h-full object-cover" 
          src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1920&q=80"
        />
        <div className="absolute inset-0 bg-black/60 mix-blend-multiply"></div>
      </div>
      <div className="relative z-10 container mx-auto px-6 w-full text-center">
        <Breadcrumb items={breadcrumbItems} />
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none mb-4"
        >
          ACADEMICS
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white/80 text-xl font-medium tracking-tight"
        >
          Explore our world class programs and curriculum
        </motion.p>
      </div>
    </header>
  );
}

function OurPrograms() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  const programs = [
    {
      title: 'STEM PATHWAYS',
      icon: '🔬',
      subtitle: 'Future Innovators in Science & Technology',
      desc: 'Comprehensive program with advanced labs and project based learning',
      subjects: ['Biology', 'Chemistry', 'Physics', 'Computer Science', 'Robotics'],
      dark: true,
      delay: 100
    },
    {
      title: 'LIBERAL ARTS',
      icon: '📚',
      subtitle: 'Developing Critical Thinkers & Global Citizens',
      desc: 'Fosters critical thinking and global perspectives through history and literature',
      subjects: ['History', 'Literature', 'Philosophy', 'Sociology', 'International Relations'],
      dark: false,
      delay: 250
    },
    {
      title: 'CREATIVE ARTS',
      icon: '🎨',
      subtitle: 'Fostering Artistic Expression & Design',
      desc: 'Nurturing creativity through various visual and performing arts disciplines',
      subjects: ['Fine Arts', 'Music', 'Drama', 'Graphic Design', 'Media Studies'],
      dark: false,
      delay: 400
    },
    {
      title: 'FRENCH INTERNATIONAL',
      icon: '🗼',
      subtitle: 'Language & Culture Immersion',
      desc: 'Full immersion program taught in French following international curriculum',
      subjects: ['French Language', 'Literature', 'History', 'Geography', 'Cultural Studies'],
      dark: true,
      delay: 550
    }
  ];

  return (
    <section ref={ref} className="py-32 px-6 container mx-auto overflow-hidden">
      <div className="relative mb-20 inline-block">
        <h2 className={`text-5xl font-black text-[#1a2e1a] uppercase tracking-tighter transition-all duration-500 transform ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          Our Programs
        </h2>
        <div className={`h-1.5 bg-[#4ade80] transition-all duration-700 delay-300 transform origin-left ${isInView ? 'scale-x-100' : 'scale-x-0'}`} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {programs.map((p) => (
          <div 
            key={p.title}
            className={`p-12 rounded-3xl transition-all duration-600 ease-out transform ${
              p.dark ? 'bg-[#1a2e1a] text-white' : 'bg-white text-[#1a2e1a] border border-gray-100'
            } ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-[50px] opacity-0'} hover:-translate-y-[6px] hover:shadow-2xl group cursor-default`}
            style={{ transitionDelay: `${p.delay}ms` }}
          >
            <div className="text-5xl mb-8 group-hover:scale-110 transition-transform">{p.icon}</div>
            <h3 className="text-sm font-bold tracking-[0.2em] mb-2 uppercase opacity-70">{p.title} —</h3>
            <h4 className="text-3xl font-black mb-4 tracking-tight leading-tight">{p.subtitle}</h4>
            <p className={`mb-8 font-medium leading-relaxed ${p.dark ? 'text-white/60' : 'text-gray-500'}`}>
              {p.desc}
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mb-10">
               {p.subjects.map(s => (
                 <span key={s} className="text-[10px] font-bold uppercase tracking-widest opacity-80">{s}</span>
               ))}
            </div>
            <Link to="/admissions" className={`inline-block text-center no-underline px-8 py-3 rounded font-black text-[10px] tracking-widest uppercase transition-all ${
              p.dark ? 'border border-white/20 text-white hover:bg-white hover:text-[#1a2e1a]' : 'bg-[#1a2e1a] text-white hover:bg-[#4ade80]'
            }`}>
              EXPLORE
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

function WhatWeTeach() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  const columns = [
    {
      title: 'Sciences',
      items: ['Biology', 'Chemistry', 'Physics', 'Environmental Science', 'Robotics'],
      delay: 100
    },
    {
      title: 'Humanities',
      items: ['History', 'Geography', 'Economics', 'Political Science', 'Psychology'],
      delay: 250
    },
    {
      title: 'Arts & Skills',
      items: ['Fine Arts', 'Music', 'Drama', 'Computer Science', 'Physical Education'],
      delay: 400
    }
  ];

  return (
    <section ref={ref} className="py-32 bg-[#0d1a0d] text-white px-6 overflow-hidden">
      <div className="container mx-auto">
        <h2 
          className={`text-5xl font-black uppercase tracking-tighter mb-20 transition-all duration-500 transform ${
            isInView ? 'translate-x-0 opacity-100' : '-translate-x-[60px] opacity-0'
          }`}
        >
          What We Teach
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20">
          {columns.map((col, index) => (
            <div 
              key={col.title}
              className={`transition-all duration-600 transform ${
                index === 2 ? 'md:col-span-2 lg:col-span-1' : 'col-span-1'
              } ${
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-[40px] opacity-0'
              }`}
              style={{ transitionDelay: `${col.delay}ms` }}
            >
              <h3 className="text-[#4ade80] text-sm font-bold uppercase tracking-[0.3em] mb-10 border-b border-white/10 pb-4">
                {col.title}
              </h3>
              <ul className="space-y-6">
                {col.items.map((item, i) => (
                  <li 
                    key={item}
                    className={`flex items-center gap-4 group cursor-default transition-all duration-300 transform ${
                      isInView ? 'translate-y-0 opacity-100' : 'translate-y-[10px] opacity-0'
                    } hover:text-[#4ade80] hover:translate-x-[6px]`}
                    style={{ transitionDelay: `${col.delay + (i * 80)}ms` }}
                  >
                    <Check size={16} className="text-[#4ade80] shrink-0" />
                    <span className="text-lg font-medium opacity-80 group-hover:opacity-100 transition-opacity">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AcademicCalendar() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 });

  const events = [
    { month: 'Sep', event: 'New Term Begins', position: 'below' },
    { month: 'Oct', event: 'Fall Break', position: 'below' },
    { month: 'Nov', event: 'Mid Term Exams', position: 'above' },
    { month: 'Dec', event: 'Winter Break', position: 'below' },
    { month: 'Jan', event: 'Science Fair', position: 'above' },
    { month: 'Feb', event: 'Parent Teacher Meetings', position: 'below' },
    { month: 'Mar', event: 'Spring Break', position: 'above' },
    { month: 'Apr', event: 'Sports Day', position: 'below' },
    { month: 'May', event: 'Final Exams', position: 'above' },
    { month: 'Jun', event: 'Graduation Ceremony', position: 'below' },
  ];

  return (
    <section id="academic-calendar" ref={ref} className="py-20 md:py-40 bg-[#f5f5f0] px-6 overflow-hidden">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-[#1a2e1a] uppercase text-center tracking-tighter mb-16 md:mb-32">
          Academic Calendar
        </h2>
        
        {/* Desktop timeline */}
        <div className="relative pt-20 pb-20 hidden md:block">
          {/* Main Timeline Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2">
            <div 
              className={`absolute top-0 left-0 h-full bg-[#1a2e1a] transition-all duration-[1500ms] ease-linear`}
              style={{ width: isInView ? '100%' : '0%' }}
            />
          </div>

          <div className="flex justify-between items-center relative">
            {events.map((e, i) => (
              <div key={e.month} className="flex flex-col items-center relative w-0">
                {/* Dot */}
                <div 
                  className={`w-4 h-4 rounded-full border-4 border-[#f5f5f0] z-10 transition-all duration-500 transform ${
                    isInView && e.month === 'Sep' ? 'bg-[#4ade80]' : 'bg-[#1a2e1a]'
                  } ${isInView ? 'scale-100' : 'scale-0'}`}
                  style={{ transitionDelay: `${i * 150}ms` }}
                />
                
                {/* Month Label */}
                <div 
                  className={`absolute -top-12 text-xs font-bold text-[#1a2e1a] uppercase tracking-widest transition-opacity duration-300 ${isInView ? 'opacity-100' : 'opacity-0'}`}
                  style={{ transitionDelay: `${i * 150 + 200}ms` }}
                >
                  {e.month}
                </div>

                {/* Event Label */}
                <div 
                  className={`absolute w-32 text-center pointer-events-none transition-all duration-500 transform ${
                    e.position === 'above' ? '-top-28' : 'top-10'
                  } ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: `${i * 150 + 400}ms` }}
                >
                  <p className="text-[10px] font-bold text-[#1a2e1a]/60 uppercase tracking-widest leading-tight">
                    {e.event}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <div className="relative pl-8 md:hidden">
          {/* Vertical Line */}
          <div className="absolute top-0 bottom-0 left-2 w-0.5 bg-gray-200">
            <div 
              className="absolute top-0 left-0 w-full bg-[#1a2e1a] transition-all duration-[1500ms] ease-linear"
              style={{ height: isInView ? '100%' : '0%' }}
            />
          </div>

          <div className="space-y-8">
            {events.map((e, i) => (
              <div 
                key={e.month} 
                className={`relative flex items-start gap-4 transition-all duration-500 transform ${
                  isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Dot */}
                <div 
                  className={`absolute -left-[28px] top-1 w-4 h-4 rounded-full bg-[#1a2e1a] border-4 border-[#f5f5f0] z-10 transition-transform duration-300 ${
                    isInView ? 'scale-100' : 'scale-0'
                  }`}
                  style={{ transitionDelay: `${i * 100 + 100}ms` }}
                />
                <div>
                  <span className="text-[#4ade80] font-black tracking-widest text-xs uppercase block mb-1">
                    {e.month}
                  </span>
                  <p className="text-[#1a2e1a] font-bold text-base leading-tight uppercase">
                    {e.event}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PhilosophyStats() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });
  
  const universityPlacement = useCountUp(100, 2000, isInView);
  const passRate = useCountUp(98, 2000, isInView);
  const ranking = useCountUp(1, 2000, isInView);
  const ratio = useCountUp(15, 2000, isInView);

  const philosophy = [
    { icon: <Target size={24} />, title: 'Student Centered Learning', desc: 'Focus on individual needs' },
    { icon: <ClipboardList size={24} />, title: 'Project Based Activities', desc: 'Hands on learning' },
    { icon: <BrainCircuit size={24} />, title: 'Critical Thinking Focus', desc: 'Encouraging questioning' },
    { icon: <Globe size={24} />, title: 'Real World Applications', desc: 'Connecting to practical scenarios' },
  ];

  return (
    <section ref={ref} className="grid grid-cols-1 lg:grid-cols-2 min-h-[70vh] items-stretch overflow-hidden">
      <div 
        className={`bg-white p-12 lg:p-24 flex flex-col justify-center transition-all duration-700 transform ${
          isInView ? 'translate-x-0 opacity-100' : '-translate-x-[60px] opacity-0'
        }`}
      >
        <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&q=80" 
            alt="Teacher with students" 
            className="w-full object-cover aspect-video"
          />
        </div>
        <h2 className="text-4xl font-black text-[#1a2e1a] uppercase mb-12 tracking-tighter">Our Teaching Philosophy</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
          {philosophy.map((item, i) => (
            <div 
              key={item.title} 
              className={`flex gap-4 transition-all duration-500 transform ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
              style={{ transitionDelay: `${400 + (i * 100)}ms` }}
            >
              <div className="text-[#4ade80] shrink-0 mt-1">{item.icon}</div>
              <div>
                <h4 className="text-sm font-black text-[#1a2e1a] uppercase mb-1">{item.title}</h4>
                <p className="text-gray-500 text-xs font-medium">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div 
        className={`bg-[#1a2e1a] p-12 lg:p-24 flex flex-col justify-center text-white transition-all duration-700 transform ${
          isInView ? 'translate-x-0 opacity-100' : 'translate-x-[60px] opacity-0'
        }`}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-20">
          <div className="text-center sm:text-left">
            <p className="text-7xl font-black mb-2 text-[#4ade80] tracking-tighter">{universityPlacement}%</p>
            <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-60">UNIVERSITY PLACEMENT</p>
          </div>
          <div className="text-center sm:text-left">
            <p className="text-7xl font-black mb-2 text-[#4ade80] tracking-tighter">{passRate}%</p>
            <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-60">PASS RATE</p>
          </div>
          <div className="text-center sm:text-left">
            <p className="text-7xl font-black mb-2 text-[#4ade80] tracking-tighter">#{ranking}</p>
            <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-60">REGIONAL RANKING</p>
          </div>
          <div className="text-center sm:text-left">
            <p className="text-7xl font-black mb-2 text-[#4ade80] tracking-tighter">{ratio}:1</p>
            <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-60">STUDENT TEACHER RATIO</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReadyToLearn() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-40 bg-[#f5f5f0] text-center px-6 overflow-hidden">
      <div className="container mx-auto max-w-4xl">
        <h2 
          className={`text-6xl md:text-8xl font-black text-[#1a2e1a] uppercase mb-8 tracking-tighter transition-all duration-700 transform ${
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-[40px] opacity-0'
          }`}
        >
          Ready To Learn?
        </h2>
        <p 
          className={`text-gray-500 text-xl md:text-2xl font-medium mb-16 transition-all duration-700 transform ${
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-[40px] opacity-0'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          Join Evergreen Academy and unlock your potential
        </p>
        <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
          <Link 
            to="/admissions"
            className={`bg-[#1a2e1a] text-white px-12 py-5 rounded font-black uppercase text-sm tracking-widest hover:bg-[#4ade80] hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 transform no-underline inline-block ${
              isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            APPLY NOW
          </Link>
          <Link 
            to="/admissions"
            className={`border-2 border-[#1a2e1a] text-[#1a2e1a] px-12 py-5 rounded font-black uppercase text-sm tracking-widest hover:bg-[#1a2e1a] hover:text-white hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 transform no-underline inline-flex ${
              isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            DOWNLOAD PROSPECTUS <Download size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
