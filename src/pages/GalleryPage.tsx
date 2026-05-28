import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { motion, AnimatePresence, useAnimate, stagger } from 'motion/react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { useInView } from '@/hooks/useInView';
import { useCountUp } from '@/hooks/useCountUp';
import { Link, useLocation } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/breadcrumb';

const Floating = lazy(() => import("@/components/ui/parallax-floating"));
const FloatingElement = lazy(() => import("@/components/ui/parallax-floating").then(m => ({ default: m.FloatingElement })));
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Eye, 
  Heart, 
  Camera, 
  Play, 
  ArrowRight,
  Upload,
  Check,
  ChevronDown
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { SEO } from '@/components/ui/seo';
import { useIsMobile } from '@/hooks/useIsMobile';
import { Skeleton } from '@/components/ui/skeleton';

interface Photo {
  id: string;
  url: string;
  category: string;
  title: string;
}

interface Video {
  id: string;
  thumbnail: string;
  duration: string;
  title: string;
  description: string;
}

const ALL_PHOTOS: Photo[] = [
  { id: '1', url: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&q=80', category: 'CAMPUS LIFE', title: 'Library Study Area' },
  { id: '2', url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80', category: 'ACADEMICS', title: 'Student Collaboration' },
  { id: '3', url: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&q=80', category: 'SPORTS', title: 'Athletic Track' },
  { id: '4', url: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=800&q=80', category: 'CAMPUS LIFE', title: 'Evergreen Courtyard' },
  { id: '5', url: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800&q=80', category: 'ARTS', title: 'Visual Arts Studio' },
  { id: '6', url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80', category: 'ACADEMICS', title: 'Main Lecture Hall' },
  { id: '7', url: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&q=80', category: 'CAMPUS LIFE', title: 'Graduation Ceremony' },
  { id: '8', url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80', category: 'EVENTS', title: 'Innovation Fair' },
  { id: '9', url: 'https://images.unsplash.com/photo-1551958219-acbc595d81d7?w=800&q=80', category: 'SPORTS', title: 'Relay Race Finals' },
  // More photos for load more
  { id: '10', url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80', category: 'ACADEMICS', title: 'Science Laboratory' },
  { id: '11', url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80', category: 'ARTS', title: 'Music Rehearsal' },
  { id: '12', url: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=800&q=80', category: 'EVENTS', title: 'Alumni Dinner' },
  { id: '13', url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80', category: 'CAMPUS LIFE', title: 'Student Lounge' },
  { id: '14', url: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80', category: 'ACADEMICS', title: 'Library Archives' },
  { id: '15', url: 'https://images.unsplash.com/photo-1560439514-4e9645039924?w=800&q=80', category: 'SPORTS', title: 'Basketball Match' },
];

const FEATURED_MOMENTS = [
  { id: 'f1', url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1000&q=80', title: 'Academy Library', size: 'large' },
  { id: 'f2', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1000&q=80', title: 'Campus Meeting Room', size: 'wide' },
  { id: 'f3', url: 'https://images.unsplash.com/photo-1562774053-701939374585?w=1000&q=80', title: 'School Building', size: 'medium' },
  { id: 'f4', url: 'https://images.unsplash.com/photo-1581093458791-9d15e7e75b61?w=1000&q=80', title: 'Science Lab', size: 'small' },
  { id: 'f5', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1000&q=80', title: 'Music Performance', size: 'small' },
];

const VIDEO_HIGHLIGHTS: Video[] = [
  { id: 'v1', thumbnail: '/src/assets/images/regenerated_image_1779206586134.jpg', duration: '03:45', title: 'HERITAGE DAY 2024', description: 'Celebrating our 25 year legacy with the local community and alumni.' },
  { id: 'v2', thumbnail: '/src/assets/images/regenerated_image_1779206615155.jpg', duration: '05:20', title: 'INNOVATION LAB TOUR', description: 'Step inside our state of the art facilities during a sustainable tech showcase.' },
  { id: 'v3', thumbnail: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&q=80', duration: '04:10', title: 'SPORTS CHAMPIONSHIP', description: 'The highlights and heart pounding finishes of our annual athletic season.' },
];

const galleryImages = [
  {
    url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&q=80",
    title: "School Building",
  },
  {
    url: "https://images.unsplash.com/photo-1562774053-701939374585?w=400&q=80",
    title: "Campus View",
  },
  {
    url: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80",
    title: "Library",
  },
  {
    url: "https://images.unsplash.com/photo-1581093458791-9d15e7e75b61?w=400&q=80",
    title: "Science Lab",
  },
  {
    url: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=400&q=80",
    title: "Students",
  },
  {
    url: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=400&q=80",
    title: "Sports",
  },
  {
    url: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=400&q=80",
    title: "Art Studio",
  },
  {
    url: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&q=80",
    title: "Classroom",
  },
];

export function GalleryPage() {
  const isMobile = useIsMobile();
  const [activeTab, setActiveTab] = useState('ALL');
  const [visiblePhotos, setVisiblePhotos] = useState(9);
  const [likedPhotos, setLikedPhotos] = useState<Set<string>>(new Set());
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 450);
    return () => clearTimeout(t);
  }, [activeTab, visiblePhotos]);

  const filteredPhotos = activeTab === 'ALL' 
    ? ALL_PHOTOS 
    : ALL_PHOTOS.filter(p => p.category === activeTab);

  const toggleLike = (id: string) => {
    setLikedPhotos(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleLoadMore = () => {
    setVisiblePhotos(prev => prev + 6);
  };

  const [scope, animate] = useAnimate();

  useEffect(() => {
    animate("img.floating-img", { opacity: [0, 1] }, { duration: 0.5, delay: stagger(0.15) });
  }, []);

  return (
    <div className="bg-[#f5f5f0] min-h-screen">
      <SEO 
        title="Gallery"
        description="Explore life at Evergreen Academy through our photo and video gallery. From campus life and academics to sports events and arts performances. 2500+ photos and 50+ videos."
        keywords={["school gallery", "school photos", "campus life", "school events photos", "school videos"]}
        url="https://www.evergreenacademy.edu/gallery"
      />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0d1a0d]" ref={scope}>
        {/* Floating Images Wrapper */}
        <Suspense fallback={null}>
          <Floating sensitivity={-1} className="overflow-hidden">
            <FloatingElement depth={0.5} className="top-[8%] left-[8%]">
              <motion.img
                initial={{ opacity: 0 }}
                src={galleryImages[0].url}
                className="floating-img w-24 h-24 md:w-32 md:h-32 object-cover rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:scale-105 hover:ring-1 hover:ring-[#2d5016] transition-all duration-200 cursor-pointer"
              />
            </FloatingElement>
            {!isMobile && (
              <FloatingElement depth={1} className="top-[5%] left-[30%]">
                <motion.img
                  initial={{ opacity: 0 }}
                  src={galleryImages[1].url}
                  className="floating-img w-20 h-28 md:w-28 md:h-36 object-cover rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:scale-105 hover:ring-1 hover:ring-[#2d5016] transition-all duration-200 cursor-pointer"
                />
              </FloatingElement>
            )}
            <FloatingElement depth={2} className="top-[2%] left-[58%]">
              <motion.img
                initial={{ opacity: 0 }}
                src={galleryImages[2].url}
                className="floating-img w-28 h-36 md:w-36 md:h-48 object-cover rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:scale-105 hover:ring-1 hover:ring-[#2d5016] transition-all duration-200 cursor-pointer"
              />
            </FloatingElement>
            {!isMobile && (
              <FloatingElement depth={1} className="top-[5%] left-[80%]">
                <motion.img
                  initial={{ opacity: 0 }}
                  src={galleryImages[3].url}
                  className="floating-img w-24 h-24 md:w-28 md:h-28 object-cover rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:scale-105 hover:ring-1 hover:ring-[#2d5016] transition-all duration-200 cursor-pointer"
                />
              </FloatingElement>
            )}

            {!isMobile && (
              <FloatingElement depth={1.5} className="top-[45%] left-[2%]">
                <motion.img
                  initial={{ opacity: 0 }}
                  src={galleryImages[4].url}
                  className="floating-img w-28 h-28 md:w-36 md:h-36 object-cover rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:scale-105 hover:ring-1 hover:ring-[#2d5016] transition-all duration-200 cursor-pointer"
                />
              </FloatingElement>
            )}
            <FloatingElement depth={2} className="top-[45%] left-[85%]">
              <motion.img
                initial={{ opacity: 0 }}
                src={galleryImages[5].url}
                className="floating-img w-24 h-32 md:w-32 md:h-40 object-cover rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:scale-105 hover:ring-1 hover:ring-[#2d5016] transition-all duration-200 cursor-pointer"
              />
            </FloatingElement>

            {!isMobile && (
              <FloatingElement depth={3} className="top-[72%] left-[12%]">
                <motion.img
                  initial={{ opacity: 0 }}
                  src={galleryImages[6].url}
                  className="floating-img w-36 h-28 md:w-48 md:h-36 object-cover rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:scale-105 hover:ring-1 hover:ring-[#2d5016] transition-all duration-200 cursor-pointer"
                />
              </FloatingElement>
            )}
            <FloatingElement depth={1} className="top-[75%] left-[65%]">
              <motion.img
                initial={{ opacity: 0 }}
                src={galleryImages[7].url}
                className="floating-img w-24 h-24 md:w-32 md:h-32 object-cover rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:scale-105 hover:ring-1 hover:ring-[#2d5016] transition-all duration-200 cursor-pointer"
              />
            </FloatingElement>
          </Floating>
        </Suspense>

        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(circle,transparent_0%,rgba(0,0,0,0.4)_100%)]" />

        {/* Center Content */}
        <motion.div 
          className="relative z-50 text-center flex flex-col items-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.88, delay: 1.5 }}
        >
          <div className="flex justify-center mb-6">
            <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Gallery' }]} />
          </div>
          
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none mb-6">
            GALLERY
          </h1>
          
          <p className="text-xl md:text-2xl text-white/70 max-w-2xl font-light leading-relaxed mb-12">
            Explore life at Evergreen Academy through our lens
          </p>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-white/60"
          >
            <ChevronDown size={32} />
          </motion.div>
        </motion.div>
      </section>

      {/* Filter Tabs */}
      <section className="py-20 bg-white px-6">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4"
          >
            {['ALL', 'CAMPUS LIFE', 'ACADEMICS', 'SPORTS', 'EVENTS', 'ARTS'].map((tab) => (
              <button
                key={tab}
                onClick={() => {
                   setActiveTab(tab);
                   setVisiblePhotos(9);
                }}
                className={cn(
                  "px-8 py-3 rounded-full font-black uppercase text-[10px] tracking-widest transition-all duration-300 border-2",
                  activeTab === tab 
                    ? "bg-[#1a2e1a] text-white border-[#1a2e1a]" 
                    : "bg-transparent text-[#1a2e1a] border-gray-100 hover:border-[#1a2e1a]"
                )}
              >
                {tab}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Moments */}
      <FeaturedMomentsSection onImageClick={(id) => {
        const index = ALL_PHOTOS.findIndex(p => p.id === id);
        if (index !== -1) setLightboxIndex(index);
      }} />

      {/* Stats Bar */}
      <StatsBar />

      {/* Photo Grid */}
      <section className="py-32 px-6 container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            Array.from({ length: Math.min(visiblePhotos, filteredPhotos.length) || 6 }).map((_, i) => (
              <div key={i} className="bg-white p-6 rounded-[32px] border border-gray-100 flex flex-col space-y-4">
                <Skeleton className="h-64 w-full rounded-2xl" />
                <div className="flex justify-between items-center">
                  <div className="space-y-2 flex-1 mr-4">
                    <Skeleton className="h-5 w-2/3" />
                    <Skeleton className="h-4 w-1/3" />
                  </div>
                  <Skeleton className="h-8 w-8 rounded-full animate-pulse bg-gray-200" />
                </div>
              </div>
            ))
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredPhotos.slice(0, visiblePhotos).map((photo, i) => (
                <PhotoCard 
                  key={photo.id} 
                  photo={photo} 
                  index={i} 
                  isLiked={likedPhotos.has(photo.id)}
                  onToggleLike={() => toggleLike(photo.id)}
                  onClick={() => {
                    const idx = ALL_PHOTOS.findIndex(p => p.id === photo.id);
                    setLightboxIndex(idx);
                  }}
                />
              ))}
            </AnimatePresence>
          )}
        </div>
        
        {visiblePhotos < filteredPhotos.length && (
          <div className="text-center mt-24">
            <button 
              onClick={handleLoadMore}
              className="px-12 py-4 rounded border-2 border-[#1a2e1a] text-[#1a2e1a] font-black uppercase text-[10px] tracking-widest hover:bg-[#1a2e1a] hover:text-white transition-all"
            >
              LOAD MORE PHOTOS
            </button>
          </div>
        )}
      </section>

      {/* Video Highlights */}
      <VideoHighlightsSection />

      {/* Virtual Tour Banner */}
      <VirtualTour />

      {/* Submit Photo Form */}
      <SubmitPhotoSection />

      <Footer />

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox 
            photos={ALL_PHOTOS} 
            index={lightboxIndex} 
            onClose={() => setLightboxIndex(null)}
            setIndex={setLightboxIndex}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function FeaturedMomentsSection({ onImageClick }: { onImageClick: (id: string) => void }) {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-32 px-6 container mx-auto">
      <div className="mb-20 border-l-8 border-[#4ade80] pl-8">
        <h2 className="text-5xl font-black text-[#1a2e1a] uppercase tracking-tighter mb-4">FEATURED MOMENTS</h2>
        <p className="text-gray-500 font-medium tracking-tight">The best of our academy captured in high definition stills</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-[800px]">
        {/* Left Column */}
        <div className="flex flex-col gap-8">
          <div className="flex-1">
            <FeaturedCard photo={FEATURED_MOMENTS[0]} isInView={isInView} delay={0} />
          </div>
          <div className="h-[300px]">
            <FeaturedCard photo={FEATURED_MOMENTS[1]} isInView={isInView} delay={0.2} />
          </div>
        </div>
        
        {/* Right Column */}
        <div className="flex flex-col gap-8">
          <div className="h-[400px]">
            <FeaturedCard photo={FEATURED_MOMENTS[2]} isInView={isInView} delay={0.1} />
          </div>
          <div className="flex-1 grid grid-cols-2 gap-8">
            <FeaturedCard photo={FEATURED_MOMENTS[3]} isInView={isInView} delay={0.3} />
            <FeaturedCard photo={FEATURED_MOMENTS[4]} isInView={isInView} delay={0.4} />
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ photo, isInView, delay }: { photo: any, isInView: boolean, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="relative w-full h-full rounded-[32px] overflow-hidden group cursor-pointer"
    >
      <img src={photo.url} alt={photo.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center">
        <Eye size={40} className="text-[#4ade80]" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <p className="text-xs font-black text-[#4ade80] uppercase tracking-widest mb-2">FEATURED</p>
        <h3 className="text-xl font-bold text-white uppercase tracking-tight">{photo.title}</h3>
      </div>
    </motion.div>
  );
}

function StatsBar() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });
  const photosCount = useCountUp(isInView ? 2500 : 0, 2000);
  const videosCount = useCountUp(isInView ? 50 : 0, 2000);
  const yearsCount = useCountUp(isInView ? 25 : 0, 2000);
  const viewsCount = useCountUp(isInView ? 100 : 0, 2000);

  const stats = [
    { icon: <Camera size={24} />, value: photosCount, label: 'PHOTOS', suffix: '+' },
    { icon: <Play size={24} />, value: videosCount, label: 'VIDEOS', suffix: '+' },
    { icon: <Camera size={24} />, value: yearsCount, label: 'YEARS OF MEMORIES', suffix: '' },
    { icon: <Eye size={24} />, value: viewsCount, label: 'MONTHLY VIEWS', suffix: 'K+' },
  ];

  return (
    <section ref={ref} className="py-20 bg-[#0d1a0d] border-y border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <div className="text-[#4ade80] flex justify-center mb-4">{s.icon}</div>
            <div className="text-4xl font-black text-white tracking-widest mb-2">
              {s.value}{s.suffix}
            </div>
            <p className="text-xs font-bold text-white/50 tracking-[0.2em] uppercase">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function PhotoCard({ photo, index, isLiked, onToggleLike, onClick }: any) {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.15 }}
      className="group relative rounded-[32px] overflow-hidden aspect-square cursor-pointer shadow-sm border border-gray-100 hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
      onClick={onClick}
    >
      <img src={photo.url} alt={photo.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-8 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <span className="bg-[#4ade80] text-[#1a2e1a] px-3 py-1 rounded-full text-[8px] font-black tracking-widest uppercase">
            {photo.category}
          </span>
          <motion.button 
            whileTap={{ scale: 1.5 }}
            onClick={(e) => {
              e.stopPropagation();
              onToggleLike();
            }}
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center transition-colors",
              isLiked ? "bg-red-500 text-white" : "bg-white/20 text-white hover:bg-white/40"
            )}
          >
            <Heart size={14} fill={isLiked ? "currentColor" : "none"} />
          </motion.button>
        </div>
        
        <div className="flex justify-center">
            <Eye size={32} className="text-white/40 group-hover:text-[#4ade80] transition-colors" />
        </div>
        
        <h3 className="text-lg font-black text-white uppercase tracking-tight">{photo.title}</h3>
      </div>
    </motion.div>
  );
}

function VideoHighlightsSection() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 });

  return (
    <section ref={ref} id="videos" className="py-32 bg-[#0d1a0d] border-y border-white/5 px-6">
      <div className="container mx-auto">
        <div className="mb-20 border-l-8 border-[#4ade80] pl-8">
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter mb-4">VIDEO HIGHLIGHTS</h2>
          <p className="text-white/40 font-medium tracking-tight">Dynamic stories from the heart of our campus</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VIDEO_HIGHLIGHTS.map((video, i) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              className="group bg-[#1a2e1a] rounded-[32px] overflow-hidden border border-white/5 hover:border-[#4ade80]/50 transition-all cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden">
                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-50" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div 
                    whileHover={{ scale: 1.15 }}
                    className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30"
                  >
                    <Play size={24} fill="currentColor" />
                  </motion.div>
                </div>
                <div className="absolute bottom-4 right-4 bg-black/60 px-2 py-1 rounded text-[10px] font-bold text-white tracking-widest">
                  {video.duration}
                </div>
              </div>
              <div className="p-10">
                <h3 className="text-xl font-black text-white uppercase tracking-tight mb-4">{video.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{video.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VirtualTour() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-32 px-6 container mx-auto">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        className="relative rounded-[40px] overflow-hidden h-[500px] flex items-center group"
      >
        <img 
          src="https://images.unsplash.com/photo-1562774053-701939374585?w=1920&q=80" 
          alt="School Aerial" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[10000ms] group-hover:scale-125"
        />
        <div className="absolute inset-0 bg-black/60" />
        
        <div className="relative z-10 px-12 md:px-24">
          <motion.h2 
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl font-black text-white uppercase tracking-tighter mb-8"
          >
            EXPLORE OUR CAMPUS
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-white/80 max-w-xl text-lg mb-12 font-light leading-relaxed"
          >
            Take a 360 degree virtual tour of Evergreen Academy. Discover our state of the art facilities, historic halls and the breathtaking surroundings
          </motion.p>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            <Link 
              to="/gallery#videos"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('videos')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center gap-4 bg-white text-[#1a2e1a] px-10 py-4 rounded-xl font-black uppercase text-xs tracking-widest group/btn no-underline w-fit cursor-pointer"
            >
              START VIRTUAL TOUR <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-2" />
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function SubmitPhotoSection() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 });
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
    }, 2000);
  };

  return (
    <section ref={ref} className="py-32 px-6 container mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Left Side */}
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           animate={isInView ? { opacity: 1, x: 0 } : {}}
           transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-black text-[#1a2e1a] uppercase tracking-tighter mb-6">SUBMIT YOUR PHOTO</h2>
          <p className="text-gray-500 font-medium leading-relaxed mb-12">
            Are you a student or parent with a great shot of academy life? Share your perspective with the community.
          </p>
          
          <div className="border-4 border-dashed border-gray-100 rounded-[40px] p-20 flex flex-col items-center justify-center text-center cursor-pointer group hover:bg-[#f0f5f0] hover:border-[#4ade80] transition-all relative overflow-hidden">
            <Camera size={48} className="text-gray-200 group-hover:text-[#4ade80] transition-colors mb-6" />
            <p className="text-[10px] font-black text-[#1a2e1a] uppercase tracking-[0.2em] mb-2">CLICK TO UPLOAD OR DRAG & DROP</p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">JPG, PNG up to 10mb</p>
            
            <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
          </div>
        </motion.div>

        {/* Right Side - Form */}
        <motion.div
           initial={{ opacity: 0, x: 50 }}
           animate={isInView ? { opacity: 1, x: 0 } : {}}
           transition={{ duration: 0.6 }}
           className="bg-white p-12 lg:p-20 rounded-[40px] shadow-sm border border-gray-50 flex flex-col justify-center"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-[#1a2e1a] uppercase tracking-[0.3em]">YOUR NAME</label>
              <input type="text" placeholder="John Doe" className="w-full bg-gray-50 border-2 border-transparent rounded-xl px-8 py-4 focus:bg-white focus:border-[#4ade80] transition-all outline-none text-xs font-bold" required />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-[#1a2e1a] uppercase tracking-[0.3em]">PHOTO CAPTION</label>
              <input type="text" placeholder="Summer Sports Meet" className="w-full bg-gray-50 border-2 border-transparent rounded-xl px-8 py-4 focus:bg-white focus:border-[#4ade80] transition-all outline-none text-xs font-bold" required />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-[#1a2e1a] uppercase tracking-[0.3em]">CATEGORY</label>
              <select className="w-full bg-gray-50 border-2 border-transparent rounded-xl px-8 py-4 focus:bg-white focus:border-[#4ade80] transition-all outline-none text-xs font-bold appearance-none">
                <option>Campus Life</option>
                <option>Academics</option>
                <option>Sports</option>
                <option>Events</option>
                <option>Arts</option>
              </select>
            </div>
            
            <button 
              type="submit"
              disabled={isLoading || isSuccess}
              className={cn(
                "w-full py-5 rounded-xl font-black uppercase text-xs tracking-[0.3em] transition-all flex items-center justify-center gap-3",
                isSuccess 
                  ? "bg-[#4ade80] text-white" 
                  : "bg-[#1a2e1a] text-white hover:bg-[#4ade80]"
              )}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : isSuccess ? (
                <>PHOTO SUBMITTED! <Check size={18} /></>
              ) : "SUBMIT PHOTO"}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function Lightbox({ photos, index, onClose, setIndex }: any) {
  const photo = photos[index];

  const handleNext = useCallback((e?: any) => {
    e?.stopPropagation();
    setIndex((prev: number) => (prev + 1) % photos.length);
  }, [photos.length, setIndex]);

  const handlePrev = useCallback((e?: any) => {
    e?.stopPropagation();
    setIndex((prev: number) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length, setIndex]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, handleNext, handlePrev]);

  const handleDragEnd = (event: any, info: any) => {
    const threshold = 50;
    if (info.offset.x < -threshold) {
      handleNext();
    } else if (info.offset.x > threshold) {
      handlePrev();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12 cursor-pointer touch-none"
    >
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 z-10 text-white/70 hover:text-white transition-colors p-2 bg-white/10 rounded-full"
      >
        <X size={24} />
      </button>
      
      <button 
        onClick={handlePrev}
        className="hidden md:flex absolute left-8 w-16 h-16 rounded-full bg-white/5 items-center justify-center text-white hover:bg-white/10 transition-all border border-white/10"
      >
        <ChevronLeft size={32} />
      </button>
      
      <button 
        onClick={handleNext}
        className="hidden md:flex absolute right-8 w-16 h-16 rounded-full bg-white/5 items-center justify-center text-[#4ade80] hover:bg-white/10 transition-all border border-white/10"
      >
        <ChevronRight size={32} />
      </button>

      <motion.div 
        key={photo.id}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        onClick={(e) => e.stopPropagation()}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        onDragEnd={handleDragEnd}
        className="relative max-w-full max-h-full flex flex-col items-center gap-6 cursor-default select-none"
      >
        <img 
          src={photo.url} 
          alt={photo.title} 
          className="max-w-[95vw] max-h-[70vh] md:max-h-[75vh] object-contain rounded-2xl shadow-2xl pointer-events-none" 
        />
        <div className="text-center px-4 max-w-md">
          <span className="text-[10px] font-black text-[#4ade80] uppercase tracking-[0.3em] mb-2 inline-block">
            {photo.category}
          </span>
          <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tighter mb-1">{photo.title}</h3>
          <p className="text-xs text-white/40 block md:hidden mt-2 font-bold uppercase tracking-widest">Swipe left or right to browse</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
