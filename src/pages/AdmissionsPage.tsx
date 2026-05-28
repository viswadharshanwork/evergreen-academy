import React, { useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { useInView } from '@/hooks/useInView';
import { useCountUp } from '@/hooks/useCountUp';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { FlippingCard } from '@/components/ui/flipping-card';

const TestimonialsColumn = lazy(() => import('@/components/ui/testimonials-columns-1').then(m => ({ default: m.TestimonialsColumn })));
import { 
  GraduationCap, 
  Globe, 
  Users, 
  Check, 
  ChevronDown, 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Download,
  Star
} from 'lucide-react';
import { SEO } from '@/components/ui/seo';

export function AdmissionsPage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-[#f5f5f0] selection:bg-[#1a2e1a] selection:text-white"
    >
      <SEO 
        title="Admissions"
        description="Apply to Evergreen Academy today. Learn about our admission process, requirements, fee structure and key dates. Applications now open for 2024."
        keywords={["school admissions", "apply to school", "enrollment", "school fees", "admission requirements", "2024 admissions"]}
        url="https://www.evergreenacademy.edu/admissions"
      />
      <Navbar />
      <main>
        <AdmissionsHero />
        <WhyChooseUs />
        <AdmissionProcess />
        <Requirements />
        <FeeStructure />
        <KeyDates />
        <AdmissionsOfficers />
        <InquiryForm />
        <ParentTestimonials />
        <FAQSection />
      </main>
      <Footer />
    </motion.div>
  );
}

function AdmissionsHero() {
  return (
    <header className="relative h-[45vh] md:h-[60vh] flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <img 
          alt="Happy students at Evergreen Academy" 
          className="w-full h-full object-cover" 
          src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1920&q=80"
        />
        <div className="absolute inset-0 bg-black/65 mix-blend-multiply"></div>
      </div>
      <div className="relative z-10 container mx-auto px-6 w-full text-center">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Admissions' }]} />
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl sm:text-5xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none mb-10"
        >
          ADMISSIONS
        </motion.h1>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link 
            to="/admissions#form"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-white text-[#1a2e1a] px-10 py-4 rounded font-black uppercase text-xs tracking-widest hover:bg-[#4ade80] hover:text-white transition-all duration-300 no-underline text-center inline-block"
          >
            APPLY TODAY
          </Link>
          <Link 
            to="/academics"
            className="border-2 border-white text-white px-10 py-4 rounded font-black uppercase text-xs tracking-widest hover:bg-white hover:text-[#1a2e1a] transition-all duration-300 flex items-center justify-center gap-2 no-underline text-center inline-flex"
          >
            DOWNLOAD PROSPECTUS <Download size={16} />
          </Link>
        </div>
      </div>
    </header>
  );
}

function WhyChooseUs() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 });

  const cards = [
    {
      title: "ACADEMIC EXCELLENCE",
      frontDesc: "Ranked #1 in region with 98% university placement rate",
      icon: "🏆",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=250&fit=crop",
      backDesc: "Our rigorous curriculum is designed to challenge students and prepare them for success in the worlds most prestigious universities. We offer advanced placement courses and dedicated university counseling.",
      btnText: "LEARN MORE",
      delay: 100
    },
    {
      title: "GLOBAL PERSPECTIVE",
      frontDesc: "International curriculum with 15+ language programs worldwide",
      icon: "🌍",
      image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=400&h=250&fit=crop",
      backDesc: "We foster intercultural understanding and international awareness, preparing students to become responsible global citizens through exchange programs, international partnerships and diverse cultural experiences.",
      btnText: "DISCOVER MORE",
      delay: 250
    },
    {
      title: "NURTURING COMMUNITY",
      frontDesc: "Small class sizes with 15:1 student to teacher ratio",
      icon: "👨‍👩‍👧‍👦",
      image: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=400&h=250&fit=crop",
      backDesc: "A supportive environment where every students unique talents are recognized and cultivated. Our dedicated faculty provides personalized attention ensuring every student reaches their full potential academically and socially.",
      btnText: "MEET OUR TEAM",
      delay: 400
    }
  ];

  return (
    <section ref={ref} className="py-32 px-6 container mx-auto">
      <div className="text-center mb-24 overflow-hidden">
        <h2 
          className={`text-5xl font-black text-[#1a2e1a] uppercase tracking-tighter transition-all duration-700 transform ${
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          WHY CHOOSE EVERGREEN?
        </h2>
        <div className={`h-1.5 bg-[#1a2e1a] w-20 mx-auto mt-4 transition-all duration-700 delay-300 origin-center ${isInView ? 'scale-x-100' : 'scale-x-0'}`} />
      </div>
      
      <div className="flex flex-wrap justify-center gap-6">
        {cards.map((card) => (
          <div 
            key={card.title}
            className={`transition-all duration-700 ease-out transform ${
              isInView ? 'translate-y-0 opacity-100' : 'translate-y-[50px] opacity-0'
            }`}
            style={{ transitionDelay: `${card.delay}ms` }}
          >
            <FlippingCard
              width={320}
              height={380}
              frontContent={
                <div className="h-full flex flex-col p-0 border-2 border-gray-200 border-t-[3px] border-t-[#1a2e1a] rounded-xl relative bg-white">
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
                    <div className="w-12 h-12 bg-[#f0f5f0] border-2 border-[#1a2e1a]/10 rounded-full flex items-center justify-center text-2xl shadow-sm">
                      {card.icon}
                    </div>
                  </div>
                  <div className="h-48 w-full overflow-hidden">
                    <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-8 flex flex-col flex-1">
                    <h3 className="text-sm font-black tracking-[0.2em] mb-4 uppercase text-[#1a2e1a]">{card.title}</h3>
                    <p className="text-gray-500 font-medium leading-relaxed text-sm">
                      {card.frontDesc}
                    </p>
                    <div className="mt-auto pt-4 flex justify-between items-center text-[10px] font-bold text-[#1a2e1a] uppercase tracking-widest opacity-60">
                      <span>HOVER TO LEARN MORE</span>
                      <span>→</span>
                    </div>
                  </div>
                </div>
              }
              backContent={
                <div className="h-full flex flex-col p-10 bg-[#1a2e1a] text-white rounded-xl">
                  <p className="text-white/80 font-medium leading-relaxed text-sm mb-10 flex-1 italic">
                    {card.backDesc}
                  </p>
                  <button className="bg-white text-[#1a2e1a] px-6 py-3 rounded uppercase text-[10px] font-black tracking-widest hover:bg-green-50 transition-colors w-fit">
                    {card.btnText}
                  </button>
                </div>
              }
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function AdmissionProcess() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  const steps = [
    { num: '01', title: 'SUBMIT APPLICATION', desc: 'Complete the online form with necessary details', delay: 0 },
    { num: '02', title: 'DOCUMENT VERIFICATION', desc: 'Our admissions team reviews your academic history', delay: 400 },
    { num: '03', title: 'ENTRANCE ASSESSMENT', desc: 'A holistic evaluation of skills and knowledge', delay: 800 },
    { num: '04', title: 'ENROLLMENT', desc: 'Secure your place with fee payment', delay: 1200 },
  ];

  return (
    <section ref={ref} className="py-32 bg-[#0d1a0d] text-white px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-5xl font-black uppercase tracking-tighter mb-4">ADMISSION PROCESS</h2>
          <p className="text-[#4ade80] font-bold uppercase tracking-widest text-sm">Follow these steps to join our academic community</p>
        </div>
        
        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-12 left-0 h-0.5 bg-white/10 hidden lg:block" style={{ width: '100%' }}>
            <div 
              className="h-full bg-[#4ade80] transition-all duration-[1500ms] ease-linear"
              style={{ width: isInView ? '100%' : '0%' }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((s, i) => (
              <div 
                key={s.num}
                className={`flex flex-col sm:flex-row lg:flex-col items-center sm:items-start lg:items-start text-center sm:text-left lg:text-left gap-6 lg:gap-0 transition-all duration-700 transform ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${s.delay}ms` }}
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ type: 'spring', damping: 10, stiffness: 100, delay: s.delay / 1000 }}
                  className="w-24 h-24 rounded-2xl border-2 border-[#4ade80] flex items-center justify-center bg-[#0d1a0d] mb-0 lg:mb-8 shrink-0"
                >
                  <span className="text-3xl font-black text-white">{s.num}</span>
                </motion.div>
                <div>
                  <h3 className="text-sm font-bold tracking-[0.2em] mb-4 uppercase mt-2 lg:mt-0">{s.title}</h3>
                  <p className="text-white/60 font-medium leading-relaxed max-w-xs">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Requirements() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  const docs = [
    'Completed Application Form',
    'Copy of Birth Certificate',
    'Previous School Records',
    '4 Passport Photographs',
    'Transfer Certificate (Original)',
  ];

  const eligibility = [
    'Age: 5 to 18 as of March 31',
    'Secondary: Satisfactory score in previous school',
    'International: Proficiency in English language',
    'Residency: Proof of local address or visa',
  ];

  return (
    <section ref={ref} className="py-32 px-6 container mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
        <div 
          className={`transition-all duration-700 ease-out transform ${
            isInView ? 'translate-x-0 opacity-100' : '-translate-x-[60px] opacity-0'
          }`}
        >
          <h3 className="text-3xl font-black text-[#1a2e1a] uppercase mb-12 tracking-tighter border-b-2 border-gray-100 pb-4">DOCUMENTS NEEDED</h3>
          <ul className="space-y-4 md:space-y-0">
            {docs.map((doc, i) => (
              <li 
                key={doc} 
                className={`flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100/50 md:bg-transparent md:border-b md:border-gray-100 md:rounded-none md:shadow-none md:p-4 md:px-0 transition-all duration-500 transform ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-[#4ade80] shrink-0"
                >
                  <Check size={20} className="stroke-[3px]" />
                </motion.div>
                <span className="text-gray-600 font-medium">{doc}</span>
              </li>
            ))}
          </ul>
        </div>
        <div 
          className={`transition-all duration-700 ease-out transform ${
            isInView ? 'translate-x-0 opacity-100' : 'translate-x-[60px] opacity-0'
          }`}
        >
          <h3 className="text-3xl font-black text-[#1a2e1a] uppercase mb-12 tracking-tighter border-b-2 border-gray-100 pb-4">ELIGIBILITY</h3>
          <ul className="space-y-4 md:space-y-0">
            {eligibility.map((el, i) => (
              <li 
                key={el}
                className={`flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100/50 md:bg-transparent md:border-b md:border-gray-100 md:rounded-none md:shadow-none md:p-4 md:px-0 transition-all duration-500 transform ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-[#4ade80] shrink-0"
                >
                  <Check size={20} className="stroke-[3px]" />
                </motion.div>
                <span className="text-gray-600 font-medium">{el}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function FeeStructure() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-32 px-6 container mx-auto">
      <div className="text-center mb-24">
        <h2 className="text-5xl font-black text-[#1a2e1a] uppercase tracking-tighter mb-4">ANNUAL FEE STRUCTURE</h2>
        <p className="text-gray-500 font-medium tracking-tight">Transparent pricing for academic excellence</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
        {/* Primary */}
        <div 
          className={`bg-white p-12 rounded-3xl border border-gray-100 transition-all duration-700 transform ${
            isInView ? 'translate-x-0 opacity-100' : '-translate-x-[40px] opacity-0'
          } hover:-translate-y-2 hover:shadow-xl group`}
          style={{ transitionDelay: '100ms' }}
        >
          <h4 className="text-sm font-bold tracking-[0.2em] mb-4 uppercase text-gray-400">PRIMARY</h4>
          <div className="flex items-baseline gap-1 mb-8">
            <span className="text-5xl font-black text-[#1a2e1a]">$12,000</span>
            <span className="text-gray-400 font-medium text-xs">/year</span>
          </div>
          <ul className="space-y-4 mb-10">
            {['Advanced STEM Curriculum', 'Global Exchange Program', 'Career Counseling', 'Entrepreneurial Clubs'].map(f => (
              <li key={f} className="flex items-center gap-3 text-sm text-gray-500 font-medium">
                <Check size={14} className="text-[#4ade80] stroke-[3px]" /> {f}
              </li>
            ))}
          </ul>
          <Link to="/contact" className="block text-center no-underline w-full py-4 rounded border-2 border-[#1a2e1a] text-[#1a2e1a] font-black uppercase text-[10px] tracking-widest hover:bg-[#1a2e1a] hover:text-white transition-all">INQUIRY</Link>
        </div>

        {/* Secondary - Featured */}
        <div 
          className={`bg-[#1a2e1a] p-16 rounded-[40px] text-white transition-all duration-700 transform relative overflow-hidden ${
            isInView ? 'translate-y-0 opacity-100 scale-105' : 'translate-y-[40px] opacity-0 scale-95'
          } hover:scale-110 shadow-2xl z-10`}
          style={{ transitionDelay: '250ms' }}
        >
          <div className="absolute top-0 right-0 bg-[#4ade80] text-[#1a2e1a] px-6 py-2 font-black text-[10px] tracking-widest uppercase">BEST POPULAR</div>
          <h4 className="text-sm font-bold tracking-[0.2em] mb-4 uppercase text-[#4ade80]">SECONDARY</h4>
          <div className="flex items-baseline gap-1 mb-10">
            <span className="text-7xl font-black text-white">$18,500</span>
            <span className="text-white/40 font-medium text-xs">/year</span>
          </div>
          <ul className="space-y-6 mb-12">
            {['Advanced STEM Curriculum', 'Global Exchange Program', 'Career Counseling', 'Entrepreneurial Clubs'].map(f => (
              <li key={f} className="flex items-center gap-4 text-base text-white/80 font-medium">
                <Check size={18} className="text-[#4ade80] stroke-[3px]" /> {f}
              </li>
            ))}
          </ul>
          <Link 
            to="/admissions#form" 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="block text-center no-underline w-full py-5 rounded bg-white text-[#1a2e1a] font-black uppercase text-[10px] tracking-widest hover:bg-[#4ade80] hover:text-white transition-all"
          >
            ENROLL NOW
          </Link>
        </div>

        {/* International */}
        <div 
          className={`bg-white p-12 rounded-3xl border border-gray-100 transition-all duration-700 transform ${
            isInView ? 'translate-x-0 opacity-100' : 'translate-x-[40px] opacity-0'
          } hover:-translate-y-2 hover:shadow-xl group`}
          style={{ transitionDelay: '400ms' }}
        >
          <h4 className="text-sm font-bold tracking-[0.2em] mb-4 uppercase text-gray-400">INTERNATIONAL</h4>
          <div className="flex items-baseline gap-1 mb-8">
            <span className="text-5xl font-black text-[#1a2e1a]">$24,000</span>
            <span className="text-gray-400 font-medium text-xs">/year</span>
          </div>
          <ul className="space-y-4 mb-10">
            {['All Secondary features', 'Boarding & Meals', 'Visa Assistance'].map(f => (
              <li key={f} className="flex items-center gap-3 text-sm text-gray-500 font-medium">
                <Check size={14} className="text-[#4ade80] stroke-[3px]" /> {f}
              </li>
            ))}
          </ul>
          <Link to="/contact" className="block text-center no-underline w-full py-4 rounded border-2 border-[#1a2e1a] text-[#1a2e1a] font-black uppercase text-[10px] tracking-widest hover:bg-[#1a2e1a] hover:text-white transition-all">INQUIRY</Link>
        </div>
      </div>
    </section>
  );
}

function KeyDates() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  const dates = [
    { date: '15', month: 'Feb', title: 'APPLICATION DEADLINE' },
    { date: '15', month: 'Mar', title: 'ASSESSMENT WEEK' },
    { date: '15', month: 'Apr', title: 'DECISION NOTIFICATIONS' },
    { date: '01', month: 'May', title: 'ENROLLMENT DEADLINE' },
  ];

  return (
    <section ref={ref} className="py-32 bg-[#1a2e1a] text-white px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div>
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-4">KEY DATES</h2>
            <p className="text-white/60 font-medium tracking-tight">Mark your calendar for the 2024 academic cycle</p>
          </div>
          <Link to="/academics#academic-calendar" className="text-[#4ade80] font-black uppercase text-[10px] tracking-[0.3em] hover:text-white transition-colors no-underline border-b border-[#4ade80] pb-2">FULL ACADEMIC CALENDAR →</Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {dates.map((d, i) => (
            <DateCard key={d.title} data={d} index={i} isVisible={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface DateCardProps {
  key?: React.Key;
  data: {
    date: string;
    month: string;
    title: string;
  };
  index: number;
  isVisible: boolean;
}

function DateCard({ data, index, isVisible }: DateCardProps) {
  const count = useCountUp(parseInt(data.date), 1500, isVisible);

  return (
    <div 
      className={`p-10 rounded-3xl border-2 border-white/10 transition-all duration-500 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      } hover:border-[#4ade80] hover:-translate-y-1 group`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="flex items-baseline gap-2 mb-4">
        <span className="text-5xl font-black text-white">{count < 10 ? `0${count}` : count}</span>
        <span className="text-xl font-bold text-[#4ade80] uppercase tracking-widest">{data.month}</span>
      </div>
      <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 group-hover:text-[#4ade80] transition-colors">{data.title}</h3>
    </div>
  );
}

function InquiryForm() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  return (
    <section ref={ref} id="form" className="py-32 px-6 container mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
        <motion.div 
          initial={{ x: -60, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-black text-[#1a2e1a] uppercase mb-12 tracking-tighter">INQUIRY FORM</h2>
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">STUDENT'S FULL NAME</label>
                <input type="text" className="w-full bg-white border-2 border-gray-100 rounded-xl px-6 py-4 focus:border-[#4ade80] focus:ring-4 focus:ring-[#4ade80]/10 transition-all outline-none" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">DATE OF BIRTH</label>
                <input type="date" className="w-full bg-white border-2 border-gray-100 rounded-xl px-6 py-4 focus:border-[#4ade80] focus:ring-4 focus:ring-[#4ade80]/10 transition-all outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">APPLYING FOR GRADE</label>
                <select className="w-full bg-white border-2 border-gray-100 rounded-xl px-6 py-4 focus:border-[#4ade80] focus:ring-4 focus:ring-[#4ade80]/10 transition-all outline-none">
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i+1} value={i+1}>Grade {i+1}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">PARENT/GUARDIAN NAME</label>
                <input type="text" className="w-full bg-white border-2 border-gray-100 rounded-xl px-6 py-4 focus:border-[#4ade80] focus:ring-4 focus:ring-[#4ade80]/10 transition-all outline-none" placeholder="Jane Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">EMAIL ADDRESS</label>
                <input type="email" className="w-full bg-white border-2 border-gray-100 rounded-xl px-6 py-4 focus:border-[#4ade80] focus:ring-4 focus:ring-[#4ade80]/10 transition-all outline-none" placeholder="jane@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">PHONE NUMBER</label>
                <input type="tel" className="w-full bg-white border-2 border-gray-100 rounded-xl px-6 py-4 focus:border-[#4ade80] focus:ring-4 focus:ring-[#4ade80]/10 transition-all outline-none" placeholder="+1(555) 000-0000" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">ADDITIONAL COMMENTS</label>
              <textarea rows={4} className="w-full bg-white border-2 border-gray-100 rounded-xl px-6 py-4 focus:border-[#4ade80] focus:ring-4 focus:ring-[#4ade80]/10 transition-all outline-none" placeholder="Tell us more about your interests..." />
            </div>
            <button className="w-full bg-[#1a2e1a] text-white py-5 rounded-xl font-black uppercase text-xs tracking-widest hover:bg-[#4ade80] active:scale-[0.98] transition-all shadow-xl hover:shadow-2xl hover:shadow-[#4ade80]/20">SUBMIT INQUIRY</button>
          </form>
        </motion.div>

        <motion.div 
          initial={{ x: 60, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="bg-[#f5f5f0] p-12 rounded-[40px] border border-gray-100 relative group"
        >
          <h3 className="text-3xl font-black text-[#1a2e1a] uppercase mb-12 tracking-tighter">CONTACT INFO</h3>
          <div className="space-y-10">
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#4ade80] shadow-sm">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#1a2e1a]/40 mb-1">Email</p>
                <p className="text-lg font-bold text-[#1a2e1a]">admissions@evergreen.edu</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#4ade80] shadow-sm">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#1a2e1a]/40 mb-1">Phone</p>
                <p className="text-lg font-bold text-[#1a2e1a]">+1(555) 000-EVERGREEN</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#4ade80] shadow-sm">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#1a2e1a]/40 mb-1">Address</p>
                <p className="text-lg font-bold text-[#1a2e1a] leading-tight">123 Academy Lane,<br/>City, State 00000</p>
              </div>
            </div>
            <div className="flex gap-6 pt-10 border-t border-gray-200">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#4ade80] shadow-sm">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#1a2e1a]/40 mb-4">Office Hours</p>
                <div className="space-y-1">
                  <div className="flex justify-between w-64 text-sm font-bold text-[#1a2e1a]/60">
                    <span>Mon - Fri</span>
                    <span>8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between w-64 text-sm font-bold text-[#1a2e1a]/60">
                    <span>Saturday</span>
                    <span>9:00 AM - 1:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ParentTestimonials() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.1 });

  const testimonials = [
    {
      text: "Choosing Evergreen for our daughter was the best decision. The personal attention and world class facilities have truly helped her flourish academically and personally.",
      image: "https://randomuser.me/api/portraits/women/1.jpg",
      name: "Sarah Thompson",
      role: "Parent of Grade 8 Student",
    },
    {
      text: "The STEM curriculum is exceptional. Our son is constantly challenged and inspired by his teachers. The sense of community here is unlike any other school.",
      image: "https://randomuser.me/api/portraits/men/2.jpg",
      name: "David Chen",
      role: "Parent of Grade 10 Student",
    },
    {
      text: "The focus on multicultural perspective is what set Evergreen apart for us. We want our children to grow up aware and responsible for the future.",
      image: "https://randomuser.me/api/portraits/women/3.jpg",
      name: "Amara Okafor",
      role: "Parent of Grade 6 Student",
    },
    {
      text: "The teachers genuinely care about every student. My son struggled in math but with dedicated support he now leads his class. Truly remarkable school.",
      image: "https://randomuser.me/api/portraits/men/4.jpg",
      name: "James Martinez",
      role: "Parent of Grade 9 Student",
    },
    {
      text: "Evergreen has given my daughter confidence and purpose. The extracurricular programs and leadership opportunities are second to none.",
      image: "https://randomuser.me/api/portraits/women/5.jpg",
      name: "Priya Sharma",
      role: "Parent of Grade 11 Student",
    },
    {
      text: "We moved from abroad and were nervous about transition. Evergreen made it seamless. The international program is outstanding and our kids love it.",
      image: "https://randomuser.me/api/portraits/men/6.jpg",
      name: "Michael Brown",
      role: "Parent of Grade 7 Student",
    },
    {
      text: "The school communicates brilliantly with parents. We always know how our child is progressing. The parent portal is incredibly helpful.",
      image: "https://randomuser.me/api/portraits/women/7.jpg",
      name: "Lisa Wang",
      role: "Parent of Grade 5 Student",
    },
    {
      text: "My daughter got accepted to her dream university. The college counseling at Evergreen was instrumental in helping her achieve this milestone.",
      image: "https://randomuser.me/api/portraits/men/8.jpg",
      name: "Robert Johnson",
      role: "Parent of Grade 12 Student",
    },
    {
      text: "The arts program here is incredible. My son discovered his passion for music and drama. Evergreen nurtures every talent equally.",
      image: "https://randomuser.me/api/portraits/women/9.jpg",
      name: "Fatima Al-Hassan",
      role: "Parent of Grade 8 Student",
    },
  ];

  const firstColumn = testimonials.slice(0, 3);
  const secondColumn = testimonials.slice(3, 6);
  const thirdColumn = testimonials.slice(6, 9);

  return (
    <section ref={ref} className="py-32 bg-[#f5f5f0] px-6 relative overflow-hidden">
      <div className="container mx-auto z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-black text-[#1a2e1a] uppercase tracking-tighter mb-4">
            PARENT TESTIMONIALS
          </h2>
          <p className="text-gray-500 font-medium tracking-tight">
            Hear from our Evergreen Academy parent community
          </p>
          <div className="h-1.5 bg-[#4ade80] w-20 mx-auto mt-6" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,#f5f5f0,black_25%,black_75%,#f5f5f0)] max-h-[740px] overflow-hidden"
        >
          <Suspense fallback={<div className="h-[400px] w-full animate-pulse bg-gray-200/50 rounded-xl" />}>
            <TestimonialsColumn testimonials={firstColumn} duration={18} />
          </Suspense>
          <Suspense fallback={<div className="h-[400px] w-full animate-pulse bg-gray-200/50 rounded-xl hidden md:block" />}>
            <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={14} />
          </Suspense>
          <Suspense fallback={<div className="h-[400px] w-full animate-pulse bg-gray-200/50 rounded-xl hidden lg:block" />}>
            <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={20} />
          </Suspense>
        </motion.div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  const faqs = [
    {
      q: 'WHEN IS THE BEST TIME TO APPLY?',
      a: 'Applications open in September for the following academic year. We recommend applying before January 15th for the best chance of placement.'
    },
    {
      q: 'ARE SCHOLARSHIPS AVAILABLE?',
      a: 'Yes we offer merit based and need based scholarships. Contact our admissions office for details on eligibility and application.'
    },
    {
      q: 'WHAT IS THE TEACHER-STUDENT RATIO?',
      a: 'We maintain a 15:1 student to teacher ratio ensuring personalized attention for every student in all grade levels.'
    },
    {
      q: 'DO YOU OFFER BOARDING FACILITIES?',
      a: 'Yes our International program includes full boarding facilities with meals supervision and recreational activities.'
    }
  ];

  return (
    <section ref={ref} className="py-32 bg-[#0d1a0d] text-white px-6 overflow-hidden">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-5xl font-black uppercase text-center tracking-tighter mb-20">FREQUENTLY ASKED QUESTIONS</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem key={faq.q} faq={faq} index={i} isVisible={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface AccordionItemProps {
  key?: React.Key;
  faq: {
    q: string;
    a: string;
  };
  index: number;
  isVisible: boolean;
}

function AccordionItem({ faq, index, isVisible }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className={`border-2 border-white/5 rounded-3xl overflow-hidden transition-all duration-700 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-8 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
      >
        <span className="text-sm font-black tracking-widest uppercase">{faq.q}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          className="text-[#4ade80]"
        >
          <ChevronDown size={24} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            <div className="px-8 pb-8 text-white/60 font-medium leading-relaxed italic border-t-2 border-white/5 pt-6">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AdmissionsOfficers() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  const officers = [
    {
      name: 'Mrs. Clara Sterling',
      role: 'Senior Admissions Officer',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
      email: 'c.sterling@evergreen.edu',
      phone: '+1 (555) 019-2834',
    },
    {
      name: 'Mr. David Vance',
      role: 'International Admissions Director',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop',
      email: 'd.vance@evergreen.edu',
      phone: '+1 (555) 019-5829',
    }
  ];

  return (
    <section ref={ref} className="py-32 px-6 container mx-auto overflow-hidden">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-black text-[#1a2e1a] uppercase tracking-tighter mb-4">Admissions Officers</h2>
        <p className="text-gray-500 font-medium tracking-tight">Connect with our dedicated counselors to guide you through your enrollment</p>
        <div className="h-1.5 bg-[#4ade80] w-20 mx-auto mt-6" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        {officers.map((officer, i) => (
          <div 
            key={officer.name}
            className={`bg-white p-8 rounded-3xl border border-gray-100 flex flex-col sm:flex-row gap-6 items-center transition-all duration-700 transform ${
              isInView ? 'translate-y-0 opacity-100' : 'translate-y-[40px] opacity-0'
            }`}
            style={{ transitionDelay: `${i * 200}ms` }}
          >
            <img 
              src={officer.image} 
              alt={officer.name} 
              className="w-24 h-24 rounded-full object-cover shrink-0 grayscale hover:grayscale-0 transition-all duration-300"
            />
            <div className="text-center sm:text-left">
              <h3 className="text-xl font-bold text-[#1a2e1a] mb-1">{officer.name}</h3>
              <p className="text-xs font-bold text-[#4ade80] uppercase tracking-widest mb-4">{officer.role}</p>
              <div className="space-y-1 text-sm text-gray-500 font-medium">
                <p className="flex items-center justify-center sm:justify-start gap-2 hover:text-[#1a2e1a]">
                  <Mail size={14} /> {officer.email}
                </p>
                <p className="flex items-center justify-center sm:justify-start gap-2">
                  <Phone size={14} /> {officer.phone}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <button 
          onClick={() => document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-[#1a2e1a] text-white px-10 py-4 rounded-xl font-black uppercase text-xs tracking-widest hover:bg-[#4ade80] transition-all inline-block mx-auto"
        >
          Contact Admissions Team
        </button>
      </div>
    </section>
  );
}
