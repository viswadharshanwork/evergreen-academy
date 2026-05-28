import React, { useState, useMemo, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { useInView } from '@/hooks/useInView';
import { Link, useSearchParams } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/breadcrumb';

const WavyBackground = lazy(() => import('@/components/ui/wavy-background').then(module => ({ default: module.WavyBackground })));
import { 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight, 
  Mail, 
  MapPin, 
  Clock, 
  Calendar as CalendarIcon,
  Heart,
  Globe,
  Instagram,
  Twitter,
  Target,
  Trophy,
  Palette,
  Beaker,
  Users,
  Check,
  GraduationCap
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/ui/seo';
import { Skeleton } from '@/components/ui/skeleton';

export function NewsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filterParam = searchParams.get('filter')?.toUpperCase() || 'ALL';
  const [activeFilter, setActiveFilter] = useState(filterParam);

  useEffect(() => {
    setActiveFilter(filterParam);
  }, [filterParam]);

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    setSearchParams({ filter: filter.toLowerCase() });
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-[#f5f5f0] selection:bg-[#1a2e1a] selection:text-white"
    >
      <SEO 
        title="News & Events"
        description="Stay updated with the latest news, achievements and upcoming events at Evergreen Academy. From robotics championships to graduation ceremonies and science fairs."
        keywords={["school news", "school events", "academic calendar", "school achievements", "upcoming events"]}
        url="https://www.evergreenacademy.edu/news"
      />
      <Navbar />
      <main>
        <NewsHero activeFilter={activeFilter} setActiveFilter={handleFilterChange} />
        
        <AnimatePresence mode="wait">
          {(activeFilter === 'ALL' || activeFilter === 'NEWS') && (
            <motion.div
              key="news-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <FeaturedStory />
              <LatestNews />
              <BrowseByCategory />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {(activeFilter === 'ALL' || activeFilter === 'EVENTS') && (
            <motion.div
              key="events-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <UpcomingEvents />
              <EventCalendarSection />
            </motion.div>
          )}
        </AnimatePresence>

        <StayInformed />
        <FollowUs />
      </main>
      <Footer />
    </motion.div>
  );
}

function NewsHero({ activeFilter, setActiveFilter }: { activeFilter: string, setActiveFilter: (f: string) => void }) {
  return (
    <header className="relative min-h-[45vh] md:min-h-[60vh] flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <img 
          alt="Students celebrating at Evergreen Academy" 
          className="w-full h-full object-cover" 
          src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1920&q=80"
        />
        <div className="absolute inset-0 bg-black/65 mix-blend-multiply"></div>
      </div>
      <div className="relative z-10 container mx-auto px-6 w-full text-center">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'News & Events' }]} />
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl sm:text-5xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none mb-6"
        >
          NEWS & EVENTS
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-2xl text-white/80 max-w-2xl font-light leading-relaxed mb-12 mx-auto"
        >
          Stay updated with the latest happenings, breakthroughs and milestones at Evergreen Academy
        </motion.p>
        
        <div className="flex flex-wrap gap-4">
          {['ALL', 'NEWS', 'EVENTS'].map((f, i) => (
            <motion.button
              key={f}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + (i * 0.1) }}
              onClick={() => setActiveFilter(f)}
              className={cn(
                "px-10 py-3 rounded font-black uppercase text-[10px] tracking-[0.3em] transition-all duration-300",
                activeFilter === f 
                  ? "bg-[#4ade80] text-white" 
                  : "border-2 border-white/30 text-white hover:border-white"
              )}
            >
              {f}
            </motion.button>
          ))}
        </div>
      </div>
    </header>
  );
}

function FeaturedStory() {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-32 px-6 container mx-auto">
      <div className="flex flex-col lg:flex-row bg-white rounded-[40px] overflow-hidden shadow-sm border border-gray-100">
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:w-[60%] relative overflow-hidden group"
        >
          <img 
            src="https://images.unsplash.com/photo-1561144257-e32e8506e902?w=1200&q=80" 
            alt="Robotics students" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </motion.div>
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:w-[40%] p-12 lg:p-20 flex flex-col justify-center"
        >
          <div className="flex items-center gap-4 mb-8">
            <span className="bg-[#4ade80] text-[#1a2e1a] px-4 py-1 rounded-full font-black text-[10px] tracking-widest uppercase">FEATURED</span>
            <span className="text-gray-400 font-bold text-[10px] tracking-widest uppercase">April 17, 2024</span>
          </div>
          <h2 className="text-4xl font-black text-[#1a2e1a] uppercase tracking-tighter leading-tight mb-8">
            EVERGREEN STUDENTS WIN NATIONAL ROBOTICS CHAMPIONSHIP
          </h2>
          <p className="text-gray-500 font-medium leading-relaxed mb-12">
            Our robotics team has secured first place in the 2024 national invitational, showcasing groundbreaking AI integration and sustainable hardware design.
          </p>
          
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gray-100">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&q=80" alt="Dr. Helena Vance" />
            </div>
            <div>
              <p className="text-sm font-black text-[#1a2e1a] uppercase tracking-tight leading-none mb-1">DR. HELENA VANCE</p>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Dean of Engineering</p>
            </div>
          </div>

          <Link to="/news" className="flex items-center gap-4 text-[#1a2e1a] font-black uppercase text-[10px] tracking-[0.3em] hover:text-[#4ade80] transition-colors group no-underline inline-flex">
            READ FULL STORY <ArrowRight size={16} className="transition-transform group-hover:translate-x-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function LatestNews() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 });
  const [visibleCount, setVisibleCount] = useState(3);
  const [selectedNews, setSelectedNews] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(t);
  }, [visibleCount]);

  const news = [
    {
      id: 1,
      badge: "ACADEMICS",
      badgeColor: "bg-blue-500",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=400&q=80",
      date: "April 15, 2024",
      title: "NEW CAMPUS WING FOR SUSTAINABLE STUDIES OPENS",
      desc: "A state of the art facility dedicated to climate research and ecological engineering."
    },
    {
      id: 2,
      badge: "SCIENCE",
      badgeColor: "bg-[#4ade80]",
      image: "https://images.unsplash.com/photo-1532094349884-543559196a5b?w=400&q=80",
      date: "April 12, 2024",
      title: "FACULTY RESEARCH ON CLIMATE CHANGE PUBLISHED",
      desc: "Professor Julian Thornes breakthrough paper on urban reforestation has been featured in the international journal."
    },
    {
      id: 3,
      badge: "SPORTS",
      badgeColor: "bg-orange-500",
      image: "https://images.unsplash.com/photo-1551958219-acbc595d81d7?w=400&q=80",
      date: "April 10, 2024",
      title: "ANNUAL SPORTS DAY RESULTS: FOREST HOUSE WINS",
      desc: "After a week of intense competition and school spirit Forest House emerged as the overall champions of the 2024 sports day."
    },
    // Extra mock items
    {
      id: 4,
      badge: "COMMUNITY",
      badgeColor: "bg-purple-500",
      image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=400&q=80",
      date: "April 08, 2024",
      title: "CULTURAL FESTIVAL: A TRIBUTE TO GLOBAL DIVERSITY",
      desc: "Students celebrated diversity through a vibrant display of arts, music, and cuisine from over 30 countries."
    },
    {
      id: 5,
      badge: "AWARDS",
      badgeColor: "bg-[#1a2e1a]",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&q=80",
      date: "April 05, 2024",
      title: "EVERGREEN RECEIVES 'GREEN CAMPUS' TOP ACCREDITATION",
      desc: "Recognized for our zero-waste initiative and net-zero energy buildings on the main campus academic wing."
    },
    {
      id: 6,
      badge: "ADMISSIONS",
      badgeColor: "bg-teal-500",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&q=80",
      date: "April 01, 2024",
      title: "PRIORITY ADMISSIONS WINDOW OPENS FOR 2024/25",
      desc: "Join our legacy of excellence. Early application phase is now open for prospective families worldwide."
    }
  ];

  return (
    <section ref={ref} className="py-32 px-6 bg-[#f5f5f0]">
      <div className="container mx-auto">
        <div className="flex justify-between items-end mb-20">
          <h2 className="text-4xl font-black text-[#1a2e1a] uppercase tracking-tighter">LATEST NEWS</h2>
          <div className="flex gap-4">
            <button className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-[#1a2e1a] transition-colors"><ChevronLeft size={20} /></button>
            <button className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-[#1a2e1a] transition-colors"><ChevronRight size={20} /></button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            Array.from({ length: visibleCount }).map((_, i) => (
              <div key={i} className="bg-white rounded-[32px] overflow-hidden border border-gray-50 flex flex-col p-10 space-y-6">
                <Skeleton className="h-64 w-full rounded-2xl" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <div className="pt-4">
                  <Skeleton className="h-8 w-28 rounded-lg" />
                </div>
              </div>
            ))
          ) : (
            <AnimatePresence mode="popLayout">
              {news.slice(0, visibleCount).map((item, i) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: (i % 3) * 0.15 }}
                  onClick={() => setSelectedNews(item)}
                  className="bg-white rounded-[32px] overflow-hidden border border-gray-50 flex flex-col group hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-pointer"
                >
                  <div className="relative h-64 w-full overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
                    <motion.span 
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      transition={{ repeat: Infinity, duration: 2, repeatType: "reverse" }}
                      className={cn("absolute top-6 left-6 px-4 py-1 rounded-full text-white font-black text-[9px] tracking-widest uppercase shadow-lg", item.badgeColor)}
                    >
                      {item.badge}
                    </motion.span>
                  </div>
                  <div className="p-10 flex flex-col flex-1">
                    <p className="text-gray-400 font-bold text-[10px] tracking-widest uppercase mb-4">{item.date}</p>
                    <h3 className="text-lg font-black text-[#1a2e1a] uppercase tracking-tight leading-snug mb-6 group-hover:text-[#4ade80] transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 font-medium text-sm leading-relaxed mb-8 flex-1">
                      {item.desc}
                    </p>
                    <button onClick={(e) => { e.stopPropagation(); setSelectedNews(item); }} className="flex items-center gap-3 text-[#1a2e1a] font-black uppercase text-[10px] tracking-[0.3em] hover:text-[#4ade80] transition-colors group/btn no-underline inline-flex bg-transparent border-none text-left w-fit p-0">
                      READ MORE <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-2" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* Centered Modal Backdrop Close on tap */}
        <AnimatePresence>
          {selectedNews && (
            <div 
              onClick={() => setSelectedNews(null)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white p-8 md:p-12 rounded-[40px] max-w-2xl w-full relative border border-gray-105 shadow-2xl overflow-y-auto max-h-[90vh]"
              >
                <button 
                  onClick={() => setSelectedNews(null)}
                  className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-all font-black"
                >
                  ✕
                </button>
                <div className="flex flex-col">
                  <div className="relative h-64 w-full overflow-hidden rounded-3xl mb-8">
                    <img src={selectedNews.image} alt={selectedNews.title} className="w-full h-full object-cover" />
                    <span className={cn("absolute top-6 left-6 px-4 py-1 rounded-full text-white font-black text-[9px] tracking-widest uppercase shadow-lg", selectedNews.badgeColor)}>
                      {selectedNews.badge}
                    </span>
                  </div>
                  <p className="text-gray-400 font-bold text-xs tracking-widest uppercase mb-4">{selectedNews.date}</p>
                  <h3 className="text-2xl md:text-3xl font-black text-[#1a2e1a] uppercase tracking-tight leading-snug mb-6">
                    {selectedNews.title}
                  </h3>
                  <p className="text-gray-600 font-medium text-base leading-relaxed mb-8">
                    {selectedNews.desc}
                  </p>
                  <div className="w-full h-px bg-gray-100 my-6" />
                  <p className="text-xs text-gray-400 font-medium">
                    This news bulletin details an active event/program update at Evergreen Academy. For further details, please reach out to the communications coordinator at the administrative block.
                  </p>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {visibleCount < news.length && (
          <div className="text-center mt-24">
            <button 
              onClick={() => setVisibleCount(prev => prev + 3)}
              className="px-12 py-4 rounded border-2 border-[#1a2e1a] text-[#1a2e1a] font-black uppercase text-[10px] tracking-[0.3em] hover:bg-[#1a2e1a] hover:text-white transition-all flex items-center justify-center gap-3 mx-auto"
            >
              LOAD MORE NEWS
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function UpcomingEvents() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 });

  const events = [
    {
      day: '15',
      month: 'MAY',
      badge: 'SCIENCE',
      badgeColor: 'text-blue-400',
      title: 'SCIENCE & INNOVATION FAIR',
      time: '08:00 AM - 04:00 PM',
      location: 'Main Exhibition Hall'
    },
    {
      day: '22',
      month: 'MAY',
      badge: 'ARTS',
      badgeColor: 'text-purple-400',
      title: 'SUMMER MUSIC CONCERT',
      time: '06:00 PM - 09:00 PM',
      location: 'Auditorium A'
    },
    {
      day: '01',
      month: 'JUN',
      badge: 'FEATURED',
      badgeColor: 'text-[#4ade80]',
      title: 'ALUMNI HOMECOMING',
      time: 'All Day Event',
      location: 'Campus Gardens'
    },
    {
      day: '15',
      month: 'JUN',
      badge: 'SPORTS',
      badgeColor: 'text-orange-400',
      title: 'INTER-SCHOOL REGATTA',
      time: '10:00 AM - 02:00 PM',
      location: 'Academy Boat Club'
    }
  ];

  return (
    <section ref={ref} className="py-32 bg-[#0d1a0d] text-white px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div>
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-4">UPCOMING EVENTS</h2>
            <div className="h-1.5 bg-[#4ade80] w-20" />
          </div>
          <Link 
            to="/news#calendar" 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('calendar')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-[#4ade80] font-black uppercase text-[10px] tracking-[0.3em] hover:text-white transition-colors no-underline border-b border-[#4ade80] pb-2 inline-block"
          >
            VIEW FULL CALENDAR →
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {events.map((e, i) => (
            <motion.div 
              key={e.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group p-8 rounded-3xl border-2 border-white/5 bg-[#1a2e1a]/20 hover:border-[#4ade80] hover:-translate-y-2 transition-all duration-500 flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-8">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ type: 'spring', damping: 10, stiffness: 100, delay: 0.5 + (i * 0.1) }}
                  className="w-16 h-16 bg-[#1a2e1a] border-2 border-[#4ade80] rounded-2xl flex flex-col items-center justify-center"
                >
                  <span className="text-xl font-black leading-none">{e.day}</span>
                  <span className="text-[8px] font-black text-[#4ade80]">{e.month}</span>
                </motion.div>
                <span className={cn("text-[9px] font-black tracking-widest uppercase", e.badgeColor)}>{e.badge}</span>
              </div>
              
              <h3 className="text-lg font-black uppercase tracking-tight mb-8 flex-1">{e.title}</h3>
              
              <div className="space-y-3 mb-10">
                <div className="flex items-center gap-3 text-white/40">
                  <Clock size={14} className="text-[#4ade80]" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">{e.time}</span>
                </div>
                <div className="flex items-center gap-3 text-white/40">
                  <MapPin size={14} className="text-[#4ade80]" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">{e.location}</span>
                </div>
              </div>

              <Link to="/contact" className="w-full py-4 rounded-xl border-2 border-white/10 text-white font-black uppercase text-[10px] tracking-widest hover:bg-[#4ade80] hover:border-[#4ade80] hover:text-white transition-all text-center no-underline inline-block">REGISTER</Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EventCalendarSection() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 });
  const [selectedDate, setSelectedDate] = useState(15);
  const [currentMonth, setCurrentMonth] = useState('MAY 2024');

  const events = [
    { day: 15, title: 'SCIENCE & INNOVATION FAIR', time: '9am - 4pm', location: 'Exhibition Hall', badge: 'FEATURED' },
    { day: 15, title: 'FACULTY MEETING', time: '12 to 1 staff Lounge', location: 'Lodge' },
    { day: 22, title: 'SUMMER MUSIC CONCERT', time: '6pm - 9pm', location: 'Auditorium A', badge: 'ARTS' },
    { day: 4, title: 'BOARD OF DIRECTORS MEETING', time: '10am - 12pm', location: 'Conference Room' },
    { day: 8, title: 'PARENT TEACHER MEETING', time: '2pm - 5pm', location: 'Classrooms' },
  ];

  const selectedEvents = events.filter(e => e.day === selectedDate);

  return (
    <section ref={ref} id="calendar" className="py-32 px-6 container mx-auto overflow-hidden">
      <h2 className="text-5xl font-black text-[#1a2e1a] uppercase tracking-tighter mb-20 text-center">EVENT CALENDAR</h2>
      
      <div className="flex flex-col lg:flex-row bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden min-h-[600px]">
        {/* Calendar Left */}
        <div className="lg:w-[65%] border-r border-gray-100 p-12">
          <div className="flex justify-between items-center mb-12">
            <h3 className="text-2xl font-black text-[#1a2e1a] uppercase flex items-center gap-4">
              <CalendarIcon size={24} className="text-[#4ade80]" />
              {currentMonth}
            </h3>
            <div className="flex gap-4">
              <button className="p-3 border-2 border-gray-100 rounded-xl hover:border-[#1a2e1a] transition-all"><ChevronLeft size={20} /></button>
              <button className="p-3 border-2 border-gray-100 rounded-xl hover:border-[#1a2e1a] transition-all"><ChevronRight size={20} /></button>
            </div>
          </div>

          <div className="grid grid-cols-7 text-center mb-8">
            {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(day => (
              <div key={day} className="text-[10px] font-black text-gray-300 tracking-widest py-4">{day}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 31 }, (_, i) => {
              const day = i + 1;
              const hasEvents = events.some(e => e.day === day);
              const isSelected = selectedDate === day;
              const isToday = day === 17; // Mock today

              return (
                <button
                  key={day}
                  onClick={() => setSelectedDate(day)}
                  className={cn(
                    "aspect-square relative flex items-center justify-center rounded-2xl transition-all duration-300 group",
                    isSelected ? "bg-[#1a2e1a] text-white shadow-xl scale-110 z-10" : "hover:bg-gray-50",
                    isToday && !isSelected ? "ring-2 ring-[#4ade80]" : ""
                  )}
                >
                  <span className={cn("text-xs font-black", !isSelected && "text-[#1a2e1a]")}>{day}</span>
                  {hasEvents && !isSelected && (
                    <motion.div 
                      layoutId={`dot-${day}`}
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#4ade80] rounded-full" 
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Date Events Right */}
        <div className="lg:w-[35%] bg-[#fcfcfc] p-12 lg:p-16">
          <motion.div
            key={selectedDate}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-10">SELECTED DATE: MAY {selectedDate}</p>
            
            <div className="space-y-8">
              {selectedEvents.length > 0 ? (
                selectedEvents.map((e, idx) => (
                  <div key={`${e.title}-${idx}`} className="group p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all">
                    {e.badge && (
                      <span className="inline-block px-3 py-0.5 rounded-full bg-[#f0f5f0] text-[#1a2e1a] text-[8px] font-black tracking-widest mb-4">{e.badge}</span>
                    )}
                    <h4 className="text-sm font-black text-[#1a2e1a] uppercase tracking-tight mb-4 group-hover:text-[#4ade80] transition-colors">{e.title}</h4>
                    <div className="flex flex-col gap-2 mb-6">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400">
                        <Clock size={12} className="text-[#4ade80]" /> {e.time}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400">
                        <MapPin size={12} className="text-[#4ade80]" /> {e.location}
                      </div>
                    </div>
                    <Link to="#" className="text-[9px] font-black text-[#1a2e1a] uppercase tracking-widest transition-colors hover:text-[#4ade80]">DETAILS →</Link>
                  </div>
                ))
              ) : (
                <div className="py-20 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 mb-6">
                    <CalendarIcon size={24} />
                  </div>
                  <p className="text-sm font-bold text-gray-300 uppercase tracking-widest">No events scheduled</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function BrowseByCategory() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 });

  const categories = [
    { name: 'ACADEMICS', count: 24, icon: <GraduationCap size={44} /> },
    { name: 'SPORTS', count: 16, icon: <Trophy size={44} /> },
    { name: 'ARTS', count: 18, icon: <Palette size={44} /> },
    { name: 'SCIENCE', count: 18, icon: <Beaker size={44} /> },
    { name: 'COMMUNITY', count: 20, icon: <Users size={44} /> },
  ];

  return (
    <section ref={ref} className="bg-[#1a2e1a] text-white overflow-hidden relative min-h-[600px] flex items-center">
      <Suspense fallback={<div className="absolute inset-0 bg-[#1a2e1a] z-0" />}>
        <WavyBackground 
          containerClassName="w-full py-32" 
          backgroundFill="#1a2e1a" 
          colors={["#0d1a0d", "#2d5016", "#1a2e1a", "#4ade80", "#061907"]}
          waveOpacity={0.2}
        >
          <div className="container mx-auto px-6 relative z-10">
            <h2 className="text-5xl font-black uppercase text-center tracking-tighter mb-24">BROWSE BY CATEGORY</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {categories.map((c, i) => (
                <motion.div 
                  key={c.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="group p-10 rounded-[32px] border-2 border-white/5 bg-[#0d1a0d]/50 hover:bg-[#4ade80] hover:border-[#4ade80] hover:-translate-y-4 transition-all duration-500 text-center cursor-pointer"
                >
                  <motion.div 
                    animate={isInView ? { y: [0, -10, 0] } : {}}
                    transition={{ duration: 1, repeat: Infinity, repeatType: "reverse", delay: i * 0.2 }}
                    className="text-white/20 group-hover:text-white mb-8 transition-colors group-hover:scale-110"
                  >
                    {c.icon}
                  </motion.div>
                  <h3 className="text-xs font-black tracking-[0.2em] mb-2">{c.name}</h3>
                  <p className="text-[10px] font-bold text-white/40 group-hover:text-white/70 uppercase tracking-widest">{c.count} ARTICLES</p>
                </motion.div>
              ))}
            </div>
          </div>
        </WavyBackground>
      </Suspense>
    </section>
  );
}

function StayInformed() {
  const [email, setEmail] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSuccess(true);
      setEmail('');
      setTimeout(() => setIsSuccess(false), 5000);
    }
  };

  return (
    <section className="py-32 px-6 container mx-auto">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="w-20 h-20 bg-[#f0f5f0] rounded-full flex items-center justify-center text-[#4ade80] mx-auto mb-10"
        >
          <Mail size={32} />
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-black text-[#1a2e1a] uppercase tracking-tighter mb-6"
        >
          STAY INFORMED
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 font-medium leading-relaxed mb-16"
        >
          Subscribe to our monthly newsletter for insights into campus life, student achievements and academic breakthroughs
        </motion.p>
        
        <motion.form 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-4"
        >
          <input 
            type="email" 
            placeholder="ENTER YOUR EMAIL ADDRESS"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-white border-2 border-gray-100 rounded-xl px-8 py-5 focus:border-[#4ade80] focus:ring-4 focus:ring-[#4ade80]/10 transition-all outline-none text-xs font-bold tracking-widest text-[#1a2e1a]"
          />
          <button 
            type="submit"
            disabled={isSuccess}
            className={cn(
              "px-12 py-5 rounded-xl font-black uppercase text-xs tracking-[0.2em] transition-all flex items-center justify-center gap-3",
              isSuccess ? "bg-[#4ade80] text-white" : "bg-[#1a2e1a] text-white hover:bg-[#4ade80]"
            )}
          >
            {isSuccess ? (
              <>SUBSCRIBED <Check size={16} /></>
            ) : "SUBSCRIBE"}
          </button>
        </motion.form>
        
        {isSuccess && (
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-[#4ade80] font-black text-[10px] tracking-widest uppercase"
          >
            Welcome to the community! Please check your inbox for verification.
          </motion.p>
        )}
        
        <p className="mt-8 text-[10px] font-bold text-gray-300 uppercase tracking-widest">We respect your privacy. Unsubscribe anytime.</p>
      </div>
    </section>
  );
}

function FollowUs() {
  const images = [
    "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80",
    "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=600&q=80",
    "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80",
    "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&q=80",
    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
    "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=600&q=80"
  ];

  return (
    <section className="py-32 bg-[#0d1a0d] text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-16 px-4">
          <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter">FOLLOW US @EVERGREEN</h2>
          <div className="flex gap-6 mb-2">
            <Link to="#" className="text-white/40 hover:text-white transition-colors"><Globe size={24} /></Link>
            <Link to="#" className="text-white/40 hover:text-white transition-colors"><Instagram size={24} /></Link>
            <Link to="#" className="text-white/40 hover:text-white transition-colors"><Twitter size={24} /></Link>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-1">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: Math.floor(i / 2) * 0.15 }}
              className="aspect-square relative group overflow-hidden"
            >
              <img 
                src={img} 
                alt={`Campus life ${i+1}`} 
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-[#0d1a0d]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-8 text-center">
                <div className="flex items-center gap-2 mb-4">
                  <Heart size={20} fill="#4ade80" className="text-[#4ade80]" />
                  <span className="text-lg font-black">{Math.floor(Math.random() * 500) + 100}</span>
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-[#4ade80]">EVERGREEN ACADEMY</p>
                <p className="text-[10px] font-medium text-white/70 line-clamp-3">Capturing milestones and moments of growth in our sustainable urban campus.</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
