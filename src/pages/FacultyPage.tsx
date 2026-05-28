import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { useInView } from '@/hooks/useInView';
import { useCountUp } from '@/hooks/useCountUp';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { FlippingCard } from '@/components/ui/flipping-card';
import { TestimonialSlider } from '@/components/ui/testimonial-slider-1';
import TeamShowcase, { TeamMember } from '@/components/ui/team-showcase';
import { 
  Share2, 
  Mail, 
  Search, 
  CheckCircle2, 
  BookOpen, 
  Globe, 
  GraduationCap 
} from 'lucide-react';
import { SEO } from '@/components/ui/seo';
import { Skeleton } from '@/components/ui/skeleton';

export function FacultyPage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-[#f5f5f0] selection:bg-[#1a2e1a] selection:text-white"
    >
      <SEO 
        title="Faculty & Staff"
        description="Meet the dedicated team behind Evergreen Academy. 150+ faculty members with 85% holding masters degrees and an average of 12 years experience."
        keywords={["school teachers", "faculty members", "teaching staff", "qualified teachers", "school staff"]}
        url="https://www.evergreenacademy.edu/faculty"
      />
      <Navbar />
      <main>
        <FacultyHero />
        <StatsBar />
        <LeadershipSection />
        <DepartmentHeads />
        <TeachersSection />
        <SupportTeam />
        <JoinOurTeam />
        <GrowingTogether />
      </main>
      <Footer />
    </motion.div>
  );
}

function FacultyHero() {
  return (
    <header className="relative h-[45vh] md:h-[60vh] flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <img 
          alt="Teachers in meeting" 
          className="w-full h-full object-cover" 
          src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1920&q=80"
        />
        <div className="absolute inset-0 bg-black/65 mix-blend-multiply"></div>
      </div>
      <div className="relative z-10 container mx-auto px-6 w-full text-center">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Faculty & Staff' }]} />
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl sm:text-5xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none mb-6"
        >
          FACULTY & STAFF
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-2xl text-white/90 max-w-2xl font-light leading-relaxed mx-auto"
        >
          Meet the dedicated team behind Evergreen Academy's commitment to academic excellence and sustainable innovation
        </motion.p>
      </div>
    </header>
  );
}

function StatsBar() {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.2 });
  
  return (
    <section ref={ref} className="bg-white py-20 px-6 border-b border-gray-100">
      <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
        <StatItem label="FACULTY MEMBERS" value={150} suffix="+" delay={0} isVisible={isInView} />
        <StatItem label="MASTERS DEGREES" value={85} suffix="%" delay={150} isVisible={isInView} />
        <StatItem label="AVG EXPERIENCE" value={12} suffix="yr" delay={300} isVisible={isInView} />
        <StatItem label="TEACHING AWARDS" value={50} suffix="+" delay={450} isVisible={isInView} />
      </div>
    </section>
  );
}

function StatItem({ label, value, suffix, delay, isVisible }: { label: string, value: number, suffix: string, delay: number, isVisible: boolean }) {
  const count = useCountUp(value, 2000, isVisible);
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: delay / 1000 }}
      className="text-center"
    >
      <div className="text-5xl font-black text-[#1a2e1a] mb-2">
        {count}{suffix}
      </div>
      <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
        {label}
      </div>
    </motion.div>
  );
}

function LeadershipSection() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  const leaders = [
    {
      name: "DR. ELIAS THORNE",
      title: "Executive Principal",
      bio: "With over 20 years in educational leadership Dr. Thorne focuses on professional innovation and academic integrity",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      anim: '-translate-x-[40px]',
      delay: 100
    },
    {
      name: "PROF. SARAH JENKINS",
      title: "Academic Director",
      bio: "A first class innovator in system development with a focus on educational technologies and global perspectives",
      photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
      anim: 'translate-y-[40px]',
      delay: 250
    },
    {
      name: "MR. JULIAN VANCE",
      title: "Director of Operations",
      bio: "Mr. Vance ensures the seamless integration of systems operations with our environmental sustainability goals",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
      anim: 'translate-x-[40px]',
      delay: 400
    }
  ];

  return (
    <section ref={ref} className="py-32 bg-[#0d1a0d] px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter mb-4">OUR LEADERSHIP</h2>
          <div className="h-1.5 bg-[#4ade80] w-20 mx-auto" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {leaders.map((leader) => (
            <div 
              key={leader.name}
              className={`group bg-[#1a2e1a] rounded-[32px] overflow-hidden transition-all duration-700 ease-out transform ${
                isInView ? 'translate-x-0 translate-y-0 opacity-100' : `${leader.anim} opacity-0`
              } hover:-translate-y-2`}
              style={{ transitionDelay: `${leader.delay}ms` }}
            >
              <div className="relative h-[300px] overflow-hidden">
                <img 
                  src={leader.photo} 
                  alt={leader.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-10">
                <h3 className="text-xl font-black text-white uppercase tracking-tight mb-1 group-hover:text-[#4ade80] transition-colors">{leader.name}</h3>
                <p className="text-[#4ade80] font-bold uppercase tracking-widest text-[10px] mb-6">{leader.title}</p>
                <p className="text-white/60 font-medium leading-relaxed text-sm mb-8">
                  {leader.bio}
                </p>
                <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <a href="#" className="text-white hover:text-[#4ade80] transition-colors"><Share2 size={18} /></a>
                  <a href="#" className="text-white hover:text-[#4ade80] transition-colors"><Mail size={18} /></a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DepartmentHeads() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 });

  const departmentHeads = [
    {
      id: 1,
      name: "DR. MARIA SANTOS",
      affiliation: "Head of Sciences Department",
      quote: "Science is not just a subject, it is a way of thinking. We train our students to question, explore and discover the world around them.",
      imageSrc: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=600&fit=crop&q=80",
      thumbnailSrc: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=120&fit=crop&q=80",
    },
    {
      id: 2,
      name: "MR. JAMES WRIGHT",
      affiliation: "Head of Humanities Department",
      quote: "Understanding history and literature gives students the tools to understand themselves and shape a better future for our global community.",
      imageSrc: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=600&fit=crop&q=80",
      thumbnailSrc: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=120&fit=crop&q=80",
    },
    {
      id: 3,
      name: "MS. AISHA PATEL",
      affiliation: "Head of Creative Arts Department",
      quote: "Creativity is intelligence having fun. Our arts program nurtures every students unique voice and gives them a platform to express it boldly.",
      imageSrc: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=600&fit=crop&q=80",
      thumbnailSrc: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=120&fit=crop&q=80",
    },
    {
      id: 4,
      name: "MR. KEVIN LEE",
      affiliation: "Head of Technology Department",
      quote: "Technology is transforming every industry. We prepare our students not just to use technology but to build and innovate with it for tomorrow.",
      imageSrc: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=600&fit=crop&q=80",
      thumbnailSrc: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=120&fit=crop&q=80",
    },
  ];

  return (
    <section ref={ref} className="py-32 bg-[#f5f5f0] px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-black text-[#1a2e1a] uppercase tracking-tighter mb-4">DEPARTMENT HEADS</h2>
          <div className="h-1.5 bg-[#4ade80] w-20 mx-auto" />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <TestimonialSlider reviews={departmentHeads} />
        </motion.div>
      </div>
    </section>
  );
}

function TeachersSection() {
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(3);
  const [selectedTeacher, setSelectedTeacher] = useState<any | null>(null);
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 450);
    return () => clearTimeout(t);
  }, [filter, search, visibleCount]);

  const teachers = [
    {
      name: "DR. ELENA ROSSI",
      subject: "Biology & Ecology",
      dept: "SCIENCES",
      exp: "14 Years",
      quote: "Science is best learned in a classroom that feels like nature",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80"
    },
    {
      name: "MR. THOMAS KARL",
      subject: "French & Literature",
      dept: "HUMANITIES",
      exp: "9 Years",
      quote: "Teaching is making the language of literature a human level",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80"
    },
    {
      name: "MS. CLARA THAOS",
      subject: "Digital Arts",
      dept: "ARTS",
      exp: "6 Years",
      quote: "Technology education should be through a human level",
      photo: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&q=80"
    },
    {
      name: "DR. AMARA OKONKS",
      subject: "Mathematics",
      dept: "SCIENCES",
      exp: "11 Years",
      quote: "Maths is the language to see and discover life",
      photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&q=80"
    },
    // Mock extra teachers for loading more
    {
      name: "DR. SVEN LARSON",
      subject: "Physics & Astronomy",
      dept: "SCIENCES",
      exp: "16 Years",
      quote: "The stars are our ultimate textbook",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80"
    },
    {
      name: "MS. JESSICA WONG",
      subject: "World Music",
      dept: "ARTS",
      exp: "8 Years",
      quote: "Melody is the universal bridge between cultures",
      photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80"
    },
    {
      name: "MR. ROBERT SMITH",
      subject: "Physical Education",
      dept: "SPORTS",
      exp: "12 Years",
      quote: "A healthy body is the foundation for a sharp mind",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80"
    },
    {
      name: "MS. SARAH BROWN",
      subject: "Computer Science",
      dept: "TECHNOLOGY",
      exp: "10 Years",
      quote: "Code is the modern calligraphy of innovation",
      photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80"
    }
  ];

  const filteredTeachers = useMemo(() => {
    return teachers.filter(t => {
      const matchFilter = filter === 'ALL' || t.dept === filter;
      const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) || 
                          t.subject.toLowerCase().includes(search.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [filter, search]);

  const displayedTeachers = filteredTeachers.slice(0, visibleCount);

  return (
    <section ref={ref} className="py-32 px-6 container mx-auto">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-12">
        <div>
          <h2 className="text-5xl font-black text-[#1a2e1a] uppercase tracking-tighter mb-4">OUR TEACHERS</h2>
          <p className="text-gray-500 font-medium max-w-xl">Offer our diverse team of world class educators by department to find the experts guiding our students</p>
        </div>
        <div className="relative w-full lg:w-96">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
          <input 
            type="text" 
            placeholder="Search by name or subject"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border-2 border-gray-100 rounded-full pl-16 pr-8 py-4 focus:border-[#4ade80] focus:ring-4 focus:ring-[#4ade80]/10 transition-all outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-4 mb-20">
        {['ALL', 'SCIENCES', 'HUMANITIES', 'ARTS', 'TECHNOLOGY', 'SPORTS'].map(t => (
          <button 
            key={t}
            onClick={() => setFilter(t)}
            className={`px-8 py-3 rounded-full font-bold uppercase text-[10px] tracking-widest transition-all ${
              filter === t 
                ? 'bg-[#1a2e1a] text-white shadow-xl shadow-[#1a2e1a]/20' 
                : 'border-2 border-gray-100 text-gray-400 hover:border-[#1a2e1a] hover:text-[#1a2e1a]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {isLoading ? (
          Array.from({ length: visibleCount }).map((_, i) => (
            <div key={i} className="bg-white p-8 rounded-[32px] border border-gray-50 flex flex-col space-y-6">
              <Skeleton className="h-64 w-full rounded-2xl" />
              <div className="space-y-3">
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-4 w-1/3" />
              </div>
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-4 rounded-full" />
                <Skeleton className="h-4 w-32" />
              </div>
              <div className="border-l-2 border-gray-100 pl-4 space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            </div>
          ))
        ) : (
          <AnimatePresence mode="popLayout">
            {displayedTeachers.map((teacher, i) => (
              <motion.div
                layout
                key={teacher.name}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.1 }}
                onClick={() => setSelectedTeacher(teacher)}
                className="bg-white p-8 rounded-[32px] border border-gray-50 flex flex-col group hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-6">
                  <img src={teacher.photo} alt={teacher.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <h3 className="text-sm font-black tracking-[0.2em] mb-1 uppercase text-[#1a2e1a]">{teacher.name}</h3>
                <p className="text-[#4ade80] font-bold uppercase text-[10px] tracking-widest mb-4">{teacher.subject}</p>
                <div className="flex items-center gap-2 mb-6">
                  <CheckCircle2 size={14} className="text-[#4ade80]" />
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{teacher.exp} EXPERIENCE</span>
                </div>
                <p className="text-gray-500 text-sm font-medium leading-relaxed italic border-l-2 border-gray-100 pl-4">
                  "{teacher.quote}"
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>

      {/* Centered Modal Backdrop Close on tap */}
      <AnimatePresence>
        {selectedTeacher && (
          <div 
            onClick={() => setSelectedTeacher(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white p-8 md:p-12 rounded-[40px] max-w-lg w-full relative border border-gray-105 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedTeacher(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-all font-black"
              >
                ✕
              </button>
              <div className="flex flex-col items-center text-center">
                <img 
                  src={selectedTeacher.photo} 
                  alt={selectedTeacher.name} 
                  className="w-32 h-32 rounded-full object-cover mb-6 border-4 border-[#4ade80]" 
                />
                <h3 className="text-2xl font-black text-[#1a2e1a] mb-1 uppercase tracking-tight">{selectedTeacher.name}</h3>
                <p className="text-[#4ade80] font-black uppercase text-xs tracking-widest mb-6">{selectedTeacher.subject}</p>
                <div className="flex items-center gap-2 mb-6 bg-slate-50 px-4 py-2 rounded-full">
                  <CheckCircle2 size={16} className="text-[#4ade80]" />
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{selectedTeacher.exp} EXPERIENCE</span>
                </div>
                <p className="text-gray-600 text-sm md:text-base font-medium leading-relaxed italic border-l-4 border-[#4ade80] pl-6 py-2 text-left w-full my-4 bg-gray-50/50 rounded-r-2xl pr-4">
                  "{selectedTeacher.quote}"
                </p>
                <div className="w-full h-px bg-gray-100 my-6" />
                <p className="text-xs text-gray-400 font-medium">
                  Evergreen Academy Academic Department counselor. To book a parent-teacher association meet with {selectedTeacher.name}, please contact the support cell.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {visibleCount < filteredTeachers.length && (
        <div className="text-center mt-24">
          <button 
            onClick={() => setVisibleCount(prev => prev + 4)}
            className="px-12 py-4 rounded border-2 border-[#1a2e1a] text-[#1a2e1a] font-black uppercase text-[10px] tracking-[0.3em] hover:bg-[#1a2e1a] hover:text-white transition-all flex items-center justify-center gap-3 mx-auto"
          >
            LOAD MORE EDUCATORS
          </button>
        </div>
      )}
    </section>
  );
}

function SupportTeam() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 });

  const supportTeam: TeamMember[] = [
    {
      id: "1",
      name: "Nurse Linda Green",
      role: "SCHOOL NURSE",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&q=80",
      social: { linkedin: "#" },
    },
    {
      id: "2",
      name: "Mr. Ahmed Chen",
      role: "HEAD LIBRARIAN",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80",
      social: { linkedin: "#", twitter: "#" },
    },
    {
      id: "3",
      name: "Sam Richards",
      role: "IT SUPPORT LEAD",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&q=80",
      social: { linkedin: "#", twitter: "#" },
    },
    {
      id: "4",
      name: "Chef Marcus Ware",
      role: "CAFETERIA MANAGER",
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=300&q=80",
      social: { instagram: "#" },
    },
    {
      id: "5",
      name: "Officer Jane Doe",
      role: "HEAD OF SECURITY",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80",
      social: { linkedin: "#" },
    },
    {
      id: "6",
      name: "Mr. Robert Frost",
      role: "FACILITIES MANAGER",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
      social: { linkedin: "#", twitter: "#" },
    },
  ];

  return (
    <section ref={ref} className="py-32 bg-[#0d1a0d] text-white px-6 overflow-hidden">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl font-black uppercase tracking-tighter mb-4">SUPPORT TEAM</h2>
          <div className="h-1.5 bg-[#4ade80] w-20 mx-auto" />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <TeamShowcase members={supportTeam} isInView={isInView} />
        </motion.div>
      </div>
    </section>
  );
}

function JoinOurTeam() {
  const jobs = [
    { title: "MATHEMATICS TEACHER", school: "Evergreen & C.L.D.N", desc: "Seeking a visionary math educator with experience in IB programs and STEM integration" },
    { title: "SCIENCE LAB ASSISTANT", school: "Advanced Lab In Sciences", desc: "Assisting in laboratory setup and safety protocols for our advanced research facilities" },
    { title: "IT COORDINATOR", school: "Digital Campus C.L.", desc: "Managing campus wide digital infrastructure and supporting educational tech solutions" }
  ];

  return (
    <section className="py-32 px-6 container mx-auto">
      <div className="text-center mb-24">
        <h2 className="text-5xl font-black text-[#1a2e1a] uppercase tracking-tighter mb-4">JOIN OUR TEAM</h2>
        <p className="text-gray-500 font-medium">We are always looking for passionate educators to join our ecosystem</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {jobs.map((job, i) => (
          <motion.div 
            key={job.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="bg-white p-12 rounded-[40px] border border-gray-50 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all flex flex-col"
          >
            <h3 className="text-sm font-black tracking-[0.2em] mb-1 uppercase text-[#1a2e1a]">{job.title}</h3>
            <p className="text-[10px] font-bold text-[#4ade80] uppercase tracking-widest mb-6">{job.school}</p>
            <p className="text-gray-500 font-medium leading-relaxed mb-10 flex-1">
              {job.desc}
            </p>
            <Link to="/contact" className="w-full bg-[#1a2e1a] text-white py-4 rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-[#4ade80] transition-colors text-center no-underline inline-block">APPLY NOW</Link>
          </motion.div>
        ))}
      </div>
      
      <div className="text-center">
        <Link to="/contact" className="text-[#1a2e1a] font-black uppercase text-[10px] tracking-[0.3em] hover:text-[#4ade80] transition-colors no-underline border-b border-[#1a2e1a] pb-2">VIEW ALL POSITIONS →</Link>
      </div>
    </section>
  );
}

function GrowingTogether() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 });

  const highlights = [
    { icon: "📚", title: "CONTINUOUS TRAINING", desc: "Weekly seminars on contemporary pedagogical approaches and development of our people" },
    { icon: "🌍", title: "INTERNATIONAL WORKSHOPS", desc: "Annual participation in global educational conferences and institutes for learning excellence" },
    { icon: "🎓", title: "SCHOLARSHIP PROGRAMS", desc: "The school actively supports educators pursuing higher education and specialization" }
  ];

  return (
    <section ref={ref} className="py-32 bg-[#1a2e1a] text-white px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-4">GROWING TOGETHER</h2>
            <p className="text-white/60 font-medium tracking-tight">At Evergreen we invest in our people. Continuous professional development is at the heart of our excellence</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {highlights.map((h, i) => (
            <div 
              key={h.title}
              className={`p-10 rounded-3xl border-2 border-white/10 transition-all duration-700 transform ${
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              } hover:border-[#4ade80] group flex flex-col`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <motion.div 
                animate={isInView ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 + 0.5 }}
                className="text-4xl mb-8"
              >
                {h.icon}
              </motion.div>
              <h3 className="text-lg font-black uppercase mb-4 group-hover:text-[#4ade80] transition-colors">{h.title}</h3>
              <p className="text-white/40 font-medium leading-relaxed italic">{h.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
