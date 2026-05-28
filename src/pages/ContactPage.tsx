import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  GraduationCap, 
  BookOpen, 
  Coins, 
  HeartPulse, 
  ShieldAlert, 
  Wrench, 
  ChevronDown, 
  Check, 
  Loader2,
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin, 
  Youtube,
  ArrowRight,
  Bus,
  SquareDot
} from 'lucide-react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { useInView } from '@/hooks/useInView';
import { SEO } from '@/components/ui/seo';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 1,
    question: "HOW CAN I APPLY FOR ADMISSION?",
    answer: "Visit our Admissions page and complete the online application form. Our admissions team will contact you within 48 hours of submission."
  },
  {
    id: 2,
    question: "WHAT ARE THE SCHOOL VISITING HOURS?",
    answer: "Visitors are welcome Monday through Friday between 9:00 AM and 4:00 PM. Please register at the main entrance and bring a valid photo ID."
  },
  {
    id: 3,
    question: "CAN I BOOK A CAMPUS TOUR?",
    answer: "Yes! Campus tours are available every Tuesday and Thursday at 10 AM and 2 PM. Contact our admissions office to book your spot."
  },
  {
    id: 4,
    question: "WHERE CAN I FIND THE EXAM SCHEDULE?",
    answer: "Exam schedules are posted on the Academics page. They are also emailed to all registered parents and students two weeks before exam period begins."
  }
];

export function ContactPage() {
  // Page entry animation
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    window.scrollTo(0, 0);
  }, []);

  // Form handling
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [formErrors, setFormErrors] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [touched, setTouched] = useState({
    name: false,
    email: false,
    message: false
  });

  const [shakingField, setShakingField] = useState<string | null>(null);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  // Input validation
  const validateField = (field: 'name' | 'email' | 'message', value: string) => {
    if (field === 'name') {
      if (!value.trim()) return 'Name is required';
      if (value.trim().length < 2) return 'Name must be at least 2 characters';
      return '';
    }
    if (field === 'email') {
      if (!value.trim()) return 'Email is required';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) return 'Please enter a valid email address';
      return '';
    }
    if (field === 'message') {
      if (!value.trim()) return 'Message is required';
      if (value.trim().length < 10) return 'Message must be at least 10 characters';
      return '';
    }
    return '';
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));

    if (name === 'name' || name === 'email' || name === 'message') {
      const error = validateField(name, value);
      setFormErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    if (name === 'name' || name === 'email' || name === 'message') {
      const error = validateField(name, value);
      setFormErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all as touched
    setTouched({ name: true, email: true, message: true });

    // Validate all
    const nameErr = validateField('name', formState.name);
    const emailErr = validateField('email', formState.email);
    const messageErr = validateField('message', formState.message);

    setFormErrors({
      name: nameErr,
      email: emailErr,
      message: messageErr
    });

    if (nameErr || emailErr || messageErr) {
      if (nameErr) {
        setShakingField('name');
      } else if (emailErr) {
        setShakingField('email');
      } else if (messageErr) {
        setShakingField('message');
      }

      setTimeout(() => {
        setShakingField(null);
      }, 500);
      return;
    }

    // Success validation -> Loading state
    setSubmitStatus('loading');
    setTimeout(() => {
      setSubmitStatus('success');
      setFormState({
        name: '',
        email: '',
        phone: '',
        subject: 'General Inquiry',
        message: ''
      });
      setTouched({ name: false, email: false, message: false });
      
      // Auto-reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    }, 2000);
  };

  // Accordion state
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);

  // InView refs for stagger animations
  const [sec2Ref, sec2InView] = useInView<HTMLElement>({ threshold: 0.1 });
  const [sec3Ref, sec3InView] = useInView<HTMLElement>({ threshold: 0.15 });
  const [sec4Ref, sec4InView] = useInView<HTMLElement>({ threshold: 0.1 });
  const [sec5Ref, sec5InView] = useInView<HTMLElement>({ threshold: 0.1 });
  const [sec6Ref, sec6InView] = useInView<HTMLElement>({ threshold: 0.1 });

  return (
    <div className="bg-[#f5f5f0] min-h-screen text-[#1a1c19] overflow-x-hidden font-sans">
      <SEO 
        title="Contact Us"
        description="Get in touch with Evergreen Academy. Visit us at 123 Academy Lane, call us at +1 (555) 000-1234 or email info@evergreen.edu. Office hours Monday to Friday 8AM to 5PM."
        keywords={["contact school", "school address", "school phone number", "school email", "school location"]}
        url="https://www.evergreenacademy.edu/contact"
      />
      <Navbar />

      {/* Main container with Page Fade-In Transition (400ms duration) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        
        {/* SECTION 1 — HERO BANNER */}
        <section className="relative h-[480px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              alt="Evergreen Academy Entrance" 
              className="w-full h-full object-cover" 
              src="https://images.unsplash.com/photo-1562774053-701939374585?w=1920&q=80" 
            />
            <div className="absolute inset-0 bg-black/70" />
          </div>
          
          <div className="relative z-10 text-center px-6 max-w-container-max mx-auto flex flex-col items-center">
            {/* Breadcrumb: fadeIn delay 300ms */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={mounted ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex justify-center mb-6"
            >
              <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]} />
            </motion.div>

            {/* Large heading: fadeInUp 500ms */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5 }}
              className="text-5xl md:text-7xl font-sans font-black text-white uppercase tracking-tighter leading-none mb-6"
            >
              CONTACT US
            </motion.h1>

            {/* Subtext: fadeInUp delay 200ms */}
            <motion.p 
              initial={{ opacity: 0, y: 25 }}
              animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-white/70 max-w-2xl font-light leading-relaxed"
            >
              We would love to hear from you. Reach out to us anytime for admissions, general inquiries or campus visits.
            </motion.p>
          </div>
        </section>


        {/* SECTION 2 — CONTACT INFO CARDS */}
        <section ref={sec2Ref} className="py-20 px-6 max-w-container-max mx-auto -mt-20 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1: Address */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={sec2InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white border-t-4 border-[#1a2e1a] rounded-xl p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] flex flex-col items-center text-center transition-shadow duration-300 group"
            >
              <motion.div 
                custom={0.1}
                variants={{
                  hidden: { scale: 0 },
                  visible: (d) => ({
                    scale: 1,
                    transition: { type: "spring", stiffness: 260, damping: 15, delay: d }
                  })
                }}
                initial="hidden"
                animate={sec2InView ? "visible" : "hidden"}
                className="w-14 h-14 rounded-full bg-[#c1eca1]/40 hover:bg-[#c1eca1]/60 flex items-center justify-center mb-6 text-[#1a2e1a] group-hover:bg-[#c1eca1]/60 transition-colors duration-300"
              >
                <MapPin className="w-6 h-6" />
              </motion.div>
              <h3 className="font-sans font-extrabold text-[#1a2e1a] text-lg uppercase tracking-wide mb-3">ADDRESS</h3>
              <p className="font-sans text-sm text-[#434841] leading-relaxed">
                123 Academic Way, Green Valley, CA 90210
              </p>
            </motion.div>

            {/* Card 2: Phone */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={sec2InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              whileHover={{ y: -4 }}
              className="bg-white border-t-4 border-[#1a2e1a] rounded-xl p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] flex flex-col items-center text-center transition-shadow duration-300 group"
            >
              <motion.div 
                custom={0.25}
                variants={{
                  hidden: { scale: 0 },
                  visible: (d) => ({
                    scale: 1,
                    transition: { type: "spring", stiffness: 260, damping: 15, delay: d }
                  })
                }}
                initial="hidden"
                animate={sec2InView ? "visible" : "hidden"}
                className="w-14 h-14 rounded-full bg-[#c1eca1]/40 hover:bg-[#c1eca1]/60 flex items-center justify-center mb-6 text-[#1a2e1a] group-hover:bg-[#c1eca1]/60 transition-colors duration-300"
              >
                <Phone className="w-6 h-6" />
              </motion.div>
              <h3 className="font-sans font-extrabold text-[#1a2e1a] text-lg uppercase tracking-wide mb-3">PHONE</h3>
              <p className="font-sans text-sm text-[#434841] leading-relaxed">
                +1 (555) 012-3456 <br />
                +1 (555) 012-3457
              </p>
            </motion.div>

            {/* Card 3: Email */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={sec2InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ y: -4 }}
              className="bg-white border-t-4 border-[#1a2e1a] rounded-xl p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] flex flex-col items-center text-center transition-shadow duration-300 group"
            >
              <motion.div 
                custom={0.4}
                variants={{
                  hidden: { scale: 0 },
                  visible: (d) => ({
                    scale: 1,
                    transition: { type: "spring", stiffness: 260, damping: 15, delay: d }
                  })
                }}
                initial="hidden"
                animate={sec2InView ? "visible" : "hidden"}
                className="w-14 h-14 rounded-full bg-[#c1eca1]/40 hover:bg-[#c1eca1]/60 flex items-center justify-center mb-6 text-[#1a2e1a] group-hover:bg-[#c1eca1]/60 transition-colors duration-300"
              >
                <Mail className="w-6 h-6" />
              </motion.div>
              <h3 className="font-sans font-extrabold text-[#1a2e1a] text-lg uppercase tracking-wide mb-3">EMAIL</h3>
              <p className="font-sans text-sm text-[#434841] leading-relaxed break-all">
                info@evergreen.edu <br />
                admissions@evergreen.edu
              </p>
            </motion.div>

            {/* Card 4: Office Hours */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={sec2InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              whileHover={{ y: -4 }}
              className="bg-white border-t-4 border-[#1a2e1a] rounded-xl p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] flex flex-col items-center text-center transition-shadow duration-300 group"
            >
              <motion.div 
                custom={0.55}
                variants={{
                  hidden: { scale: 0 },
                  visible: (d) => ({
                    scale: 1,
                    transition: { type: "spring", stiffness: 260, damping: 15, delay: d }
                  })
                }}
                initial="hidden"
                animate={sec2InView ? "visible" : "hidden"}
                className="w-14 h-14 rounded-full bg-[#c1eca1]/40 hover:bg-[#c1eca1]/60 flex items-center justify-center mb-6 text-[#1a2e1a] group-hover:bg-[#c1eca1]/60 transition-colors duration-300"
              >
                <Clock className="w-6 h-6" />
              </motion.div>
              <h3 className="font-sans font-extrabold text-[#1a2e1a] text-lg uppercase tracking-wide mb-3">OFFICE HOURS</h3>
              <p className="font-sans text-sm text-[#434841] leading-relaxed">
                Mon - Fri: 8:00 AM - 5:00 PM <br />
                Sat: 9:00 AM - 1:00 PM
              </p>
            </motion.div>

          </div>
        </section>


        {/* SECTION 3 — FORM + MAP */}
        <section ref={sec3Ref} className="py-12 pb-24 px-6 max-w-container-max mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* LEFT (55%) — SEND US A MESSAGE */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={sec3InView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="lg:col-span-7 space-y-8"
            >
              <div>
                <h2 className="font-sans text-3xl font-black text-[#1a2e1a] uppercase mb-3 flex items-center gap-4">
                  SEND US A MESSAGE
                  <span className="h-[2px] flex-grow bg-[#c3c8bf]" />
                </h2>
                <p className="text-[#434841] text-base font-light">
                  Our team typically responds within 24 business hours. Please provide your details below.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Row 1: NAME & EMAIL */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <motion.div 
                    animate={shakingField === 'name' ? { x: [-10, 10, -10, 10, 0] } : {}}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col gap-2"
                  >
                    <label className="font-sans text-xs font-bold uppercase tracking-wider text-[#1a2e1a]">
                      Full Name
                    </label>
                    <input 
                      type="text" 
                      name="name"
                      placeholder="John Doe"
                      value={formState.name}
                      onBlur={handleBlur}
                      onChange={handleInputChange}
                      className={`w-full bg-white text-[#1a1c19] border rounded-md p-3 outline-none duration-200 ${
                        touched.name && formErrors.name 
                          ? 'border-red-500 focus:ring-1 focus:ring-red-500/30' 
                          : touched.name && !formErrors.name 
                          ? 'border-[#2d5016] focus:ring-1 focus:ring-[#2d5016]/30'
                          : 'border-[#c3c8bf] focus:border-[#1a2e1a] focus:ring-1 focus:ring-[#1a2e1a]/30'
                      }`}
                    />
                    {touched.name && formErrors.name && (
                      <p className="text-red-600 text-xs mt-1 font-semibold">{formErrors.name}</p>
                    )}
                  </motion.div>

                  {/* Email field */}
                  <motion.div 
                    animate={shakingField === 'email' ? { x: [-10, 10, -10, 10, 0] } : {}}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col gap-2"
                  >
                    <label className="font-sans text-xs font-bold uppercase tracking-wider text-[#1a2e1a]">
                      Email Address
                    </label>
                    <input 
                      type="email" 
                      name="email"
                      placeholder="john@example.com"
                      value={formState.email}
                      onBlur={handleBlur}
                      onChange={handleInputChange}
                      className={`w-full bg-white text-[#1a1c19] border rounded-md p-3 outline-none duration-200 ${
                        touched.email && formErrors.email
                          ? 'border-red-500 focus:ring-1 focus:ring-red-500/30'
                          : touched.email && !formErrors.email
                          ? 'border-[#2d5016] focus:ring-1 focus:ring-[#2d5016]/30'
                          : 'border-[#c3c8bf] focus:border-[#1a2e1a] focus:ring-1 focus:ring-[#1a2e1a]/30'
                      }`}
                    />
                    {touched.email && formErrors.email && (
                      <p className="text-red-600 text-xs mt-1 font-semibold">{formErrors.email}</p>
                    )}
                  </motion.div>
                </div>

                {/* Row 2: TELEPHONE & SUBJECT */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Phone field */}
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs font-bold uppercase tracking-wider text-[#1a2e1a]">
                      Phone Number
                    </label>
                    <input 
                      type="tel" 
                      name="phone"
                      placeholder="+1 (555) 000-0000"
                      value={formState.phone}
                      onChange={handleInputChange}
                      className="w-full bg-white text-[#1a1c19] border border-[#c3c8bf] rounded-md p-3 focus:border-[#1a2e1a] focus:ring-1 focus:ring-[#1a2e1a]/30 outline-none duration-200"
                    />
                  </div>

                  {/* Subject field */}
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs font-bold uppercase tracking-wider text-[#1a2e1a]">
                      Subject
                    </label>
                    <select 
                      name="subject"
                      value={formState.subject}
                      onChange={handleInputChange}
                      className="w-full bg-white text-[#1a1c19] border border-[#c3c8bf] rounded-md p-3 focus:border-[#1a2e1a] focus:ring-1 focus:ring-[#1a2e1a]/30 outline-none duration-200 cursor-pointer"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Admissions">Admissions</option>
                      <option value="Academics">Academics</option>
                      <option value="Finance">Finance</option>
                      <option value="Health Center">Health Center</option>
                      <option value="Facilities">Facilities</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Row 3: MESSAGE (Full Width) */}
                <motion.div 
                  animate={shakingField === 'message' ? { x: [-10, 10, -10, 10, 0] } : {}}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col gap-2"
                >
                  <label className="font-sans text-xs font-bold uppercase tracking-wider text-[#1a2e1a]">
                    Message
                  </label>
                  <textarea 
                    name="message"
                    rows={4}
                    placeholder="How can we help you?"
                    value={formState.message}
                    onBlur={handleBlur}
                    onChange={handleInputChange}
                    className={`w-full bg-white text-[#1a1c19] border rounded-md p-3 outline-none duration-200 resize-none ${
                      touched.message && formErrors.message
                        ? 'border-red-500 focus:ring-1 focus:ring-red-500/30'
                        : touched.message && !formErrors.message
                        ? 'border-[#2d5016] focus:ring-1 focus:ring-[#2d5016]/30'
                        : 'border-[#c3c8bf] focus:border-[#1a2e1a] focus:ring-1 focus:ring-[#1a2e1a]/30'
                    }`}
                  />
                  {touched.message && formErrors.message && (
                    <p className="text-red-600 text-xs mt-1 font-semibold">{formErrors.message}</p>
                  )}
                </motion.div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={submitStatus === 'loading'}
                  className="w-full bg-[#1a2e1a] hover:bg-[#2d5016] text-white py-4 rounded-md font-sans text-sm font-bold uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2 shadow-sm disabled:opacity-80 active:scale-[0.99] cursor-pointer"
                >
                  {submitStatus === 'loading' && (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  )}
                  {submitStatus === 'success' && (
                    <Check className="w-5 h-5 text-[#c1eca1]" />
                  )}
                  {submitStatus === 'idle' && 'SEND MESSAGE'}
                  {submitStatus === 'loading' && 'SENDING MESSAGE...'}
                  {submitStatus === 'success' && 'MESSAGE SENT! ✓'}
                </button>
              </form>
            </motion.div>

            {/* RIGHT (45%) — FIND US */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={sec3InView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="lg:col-span-5 flex flex-col h-full space-y-8"
            >
              <div>
                <h2 className="font-sans text-3xl font-black text-[#1a2e1a] uppercase mb-3 flex items-center gap-4">
                  FIND US
                  <span className="h-[2px] flex-grow bg-[#c3c8bf]" />
                </h2>
                <p className="text-[#434841] text-base font-light">
                  Our campus is conveniently located near the central transit hub.
                </p>
              </div>

              {/* Map Placeholder */}
              <div className="relative rounded-xl overflow-hidden shadow-md max-w-full h-[300px] border border-[#c3c8bf] group">
                <motion.img 
                  alt="Campus Map Location" 
                  src="https://images.unsplash.com/photo-1562774053-701939374585?w=600&q=80"
                  className="w-full h-full object-cover transition-transform duration-500"
                  whileHover={{ scale: 1.02 }}
                />
                
                {/* Green Marker Overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="relative flex items-center justify-center">
                    <span className="absolute inline-flex h-12 w-12 rounded-full bg-[#2d5016]/30 animate-ping" />
                    <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#1a2e1a] shadow-lg border-2 border-white">
                      <MapPin className="text-white w-5 h-5 animate-bounce" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Below map details */}
              <div className="space-y-6">
                <a 
                  href="https://maps.google.com/?q=123+Academic+Way,+Green+Valley,+CA+90210"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full border-2 border-[#1a2e1a] hover:bg-[#1a2e1a] hover:text-white py-3.5 rounded-md font-sans text-xs font-bold uppercase tracking-widest text-[#1a2e1a] transition-all duration-200 no-underline cursor-pointer active:scale-[0.99]"
                >
                  <MapPin className="w-4 h-4" />
                  GET DIRECTIONS
                </a>

                {/* Transport Row (3 Items styled cleanly) */}
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#c3c8bf] text-center">
                  <div className="flex flex-col items-center p-2 rounded-lg bg-white/40 hover:bg-white/80 transition-colors">
                    <span className="text-2xl mb-1 filter drop-shadow">🚌</span>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#1a2e1a] mb-1">OUR LINES</span>
                    <span className="text-[11px] font-semibold text-[#434841]">5, 12, 18</span>
                  </div>
                  <div className="flex flex-col items-center p-2 rounded-lg bg-white/40 hover:bg-white/80 transition-colors">
                    <span className="text-2xl mb-1 filter drop-shadow">🅿️</span>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#1a2e1a] mb-1">VISITOR LOT</span>
                    <span className="text-[11px] font-semibold text-[#434841]">LOT B</span>
                  </div>
                  <div className="flex flex-col items-center p-2 rounded-lg bg-white/40 hover:bg-white/80 transition-colors">
                    <span className="text-2xl mb-1 filter drop-shadow">🚶</span>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#1a2e1a] mb-1">ACCESSIBLE</span>
                    <span className="text-[11px] font-semibold text-[#434841]">MAIN GATE</span>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>
        </section>


        {/* SECTION 4 — DEPARTMENTAL CONTACTS */}
        <section ref={sec4Ref} className="bg-[#0d1a0d] text-white py-24 px-6 md:px-12">
          <div className="max-w-container-max mx-auto">
            <h2 className="font-sans text-3xl font-black uppercase mb-16 flex items-center gap-4 text-[#d0e9cb]">
              DEPARTMENTAL CONTACTS
              <span className="h-[2px] flex-grow bg-white/10" />
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Card 1: ADMISSIONS */}
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={sec4InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ scale: 1.01 }}
                className="bg-[#112211] p-8 rounded-xl border border-white/5 hover:border-[#4ade80] hover:bg-[#152e15] group transition-all duration-300 flex flex-col justify-between h-[230px]"
              >
                <div>
                  <GraduationCap className="text-[#a8d38a] w-10 h-10 mb-5 group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="font-sans font-extrabold text-xl mb-3 tracking-wide uppercase">ADMISSIONS</h4>
                </div>
                <div className="space-y-1.5 text-xs text-white/75">
                  <p className="flex items-center gap-2.5">
                    <Mail className="w-3.5 h-3.5 opacity-60" /> 
                    <a href="mailto:admissions@evergreen.edu" className="text-white/75 hover:text-[#4ade80] transition-colors hover:underline">admissions@evergreen.edu</a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="w-3.5 h-3.5 opacity-60" /> 
                    <a href="tel:+15550123456" className="text-white/75 hover:text-[#4ade80] transition-colors hover:underline">ext. 101</a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock className="w-3.5 h-3.5 opacity-60" /> 08:00 - 16:00
                  </p>
                </div>
              </motion.div>

              {/* Card 2: ACADEMICS */}
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={sec4InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                whileHover={{ scale: 1.01 }}
                className="bg-[#112211] p-8 rounded-xl border border-white/5 hover:border-[#4ade80] hover:bg-[#152e15] group transition-all duration-300 flex flex-col justify-between h-[230px]"
              >
                <div>
                  <BookOpen className="text-[#a8d38a] w-10 h-10 mb-5 group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="font-sans font-extrabold text-xl mb-3 tracking-wide uppercase">ACADEMICS</h4>
                </div>
                <div className="space-y-1.5 text-xs text-white/75">
                  <p className="flex items-center gap-2.5">
                    <Mail className="w-3.5 h-3.5 opacity-60" /> 
                    <a href="mailto:registrar@evergreen.edu" className="text-white/75 hover:text-[#4ade80] transition-colors hover:underline">registrar@evergreen.edu</a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="w-3.5 h-3.5 opacity-60" /> 
                    <a href="tel:+15550123456" className="text-white/75 hover:text-[#4ade80] transition-colors hover:underline">ext. 202</a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock className="w-3.5 h-3.5 opacity-60" /> 08:00 - 17:00
                  </p>
                </div>
              </motion.div>

              {/* Card 3: FINANCE */}
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={sec4InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                whileHover={{ scale: 1.01 }}
                className="bg-[#112211] p-8 rounded-xl border border-white/5 hover:border-[#4ade80] hover:bg-[#152e15] group transition-all duration-300 flex flex-col justify-between h-[230px]"
              >
                <div>
                  <Coins className="text-[#a8d38a] w-10 h-10 mb-5 group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="font-sans font-extrabold text-xl mb-3 tracking-wide uppercase">FINANCE</h4>
                </div>
                <div className="space-y-1.5 text-xs text-white/75">
                  <p className="flex items-center gap-2.5">
                    <Mail className="w-3.5 h-3.5 opacity-60" /> 
                    <a href="mailto:billing@evergreen.edu" className="text-white/75 hover:text-[#4ade80] transition-colors hover:underline">billing@evergreen.edu</a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="w-3.5 h-3.5 opacity-60" /> 
                    <a href="tel:+15550123456" className="text-white/75 hover:text-[#4ade80] transition-colors hover:underline">ext. 303</a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock className="w-3.5 h-3.5 opacity-60" /> 10:00 - 16:00
                  </p>
                </div>
              </motion.div>

              {/* Card 4: HEALTH CENTER */}
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={sec4InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ scale: 1.01 }}
                className="bg-[#112211] p-8 rounded-xl border border-white/5 hover:border-[#4ade80] hover:bg-[#152e15] group transition-all duration-300 flex flex-col justify-between h-[230px]"
              >
                <div>
                  <HeartPulse className="text-[#a8d38a] w-10 h-10 mb-5 group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="font-sans font-extrabold text-xl mb-3 tracking-wide uppercase">HEALTH CENTER</h4>
                </div>
                <div className="space-y-1.5 text-xs text-white/75">
                  <p className="flex items-center gap-2.5">
                    <Mail className="w-3.5 h-3.5 opacity-60" /> 
                    <a href="mailto:health@evergreen.edu" className="text-white/75 hover:text-[#4ade80] transition-colors hover:underline">health@evergreen.edu</a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="w-3.5 h-3.5 opacity-60" /> 
                    <a href="tel:+15550123456" className="text-white/75 hover:text-[#4ade80] transition-colors hover:underline">ext. 404</a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock className="w-3.5 h-3.5 opacity-60" /> 24/7 Service
                  </p>
                </div>
              </motion.div>

              {/* Card 5: SECURITY */}
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={sec4InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.5, delay: 0.45 }}
                whileHover={{ scale: 1.01 }}
                className="bg-[#112211] p-8 rounded-xl border border-white/5 hover:border-[#4ade80] hover:bg-[#152e15] group transition-all duration-300 flex flex-col justify-between h-[230px]"
              >
                <div>
                  <ShieldAlert className="text-[#a8d38a] w-10 h-10 mb-5 group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="font-sans font-extrabold text-xl mb-3 tracking-wide uppercase">SECURITY</h4>
                </div>
                <div className="space-y-1.5 text-xs text-white/75">
                  <p className="flex items-center gap-2.5">
                    <Mail className="w-3.5 h-3.5 opacity-60" /> 
                    <a href="mailto:safety@evergreen.edu" className="text-white/75 hover:text-[#4ade80] transition-colors hover:underline">safety@evergreen.edu</a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="w-3.5 h-3.5 opacity-60" /> 
                    <a href="tel:+15550123456" className="text-white/75 hover:text-[#4ade80] transition-colors hover:underline">ext. 505</a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock className="w-3.5 h-3.5 opacity-60" /> 24/7 Hotline
                  </p>
                </div>
              </motion.div>

              {/* Card 6: FACILITIES */}
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={sec4InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                whileHover={{ scale: 1.01 }}
                className="bg-[#112211] p-8 rounded-xl border border-white/5 hover:border-[#4ade80] hover:bg-[#152e15] group transition-all duration-300 flex flex-col justify-between h-[230px]"
              >
                <div>
                  <Wrench className="text-[#a8d38a] w-10 h-10 mb-5 group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="font-sans font-extrabold text-xl mb-3 tracking-wide uppercase">FACILITIES</h4>
                </div>
                <div className="space-y-1.5 text-xs text-white/75">
                  <p className="flex items-center gap-2.5">
                    <Mail className="w-3.5 h-3.5 opacity-60" /> 
                    <a href="mailto:campus@evergreen.edu" className="text-white/75 hover:text-[#4ade80] transition-colors hover:underline">campus@evergreen.edu</a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="w-3.5 h-3.5 opacity-60" /> 
                    <a href="tel:+15550123456" className="text-white/75 hover:text-[#4ade80] transition-colors hover:underline">ext. 606</a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock className="w-3.5 h-3.5 opacity-60" /> 08:00 - 18:00
                  </p>
                </div>
              </motion.div>

            </div>
          </div>
        </section>


        {/* SECTION 5 — QUICK ANSWERS FAQ */}
        <section ref={sec5Ref} className="py-24 px-6 bg-white/50 border-y border-[#c3c8bf]/30">
          <div className="max-w-3xl mx-auto space-y-16">
            
            {/* Header: Centered */}
            <div className="text-center space-y-3">
              <h2 className="font-sans text-3xl font-black text-[#1a2e1a] uppercase">
                QUICK ANSWERS
              </h2>
              <p className="text-[#434841] text-base font-light font-sans max-w-lg mx-auto">
                Commonly asked questions about visiting and contacting Evergreen Academy
              </p>
            </div>

            {/* Staggered Accordion Items */}
            <div className="space-y-4">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openAccordion === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={sec5Ref ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.5, delay: index * 0.12 }}
                    className="border border-[#c3c8bf] bg-white rounded-lg overflow-hidden shadow-sm"
                  >
                    {/* Collapsible Heading */}
                    <button
                      className="w-full flex items-center justify-between p-6 text-left hover:bg-[#f5f5f0]/40 transition-colors duration-150 cursor-pointer outline-none"
                      onClick={() => setOpenAccordion(isOpen ? null : item.id)}
                    >
                      <span className="font-sans font-bold text-sm text-[#1a2e1a] tracking-wider uppercase">
                        {item.question}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-[#1a2e1a]"
                      >
                        <ChevronDown className="w-5 h-5" />
                      </motion.span>
                    </button>

                    {/* Collapsible Content */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <div className="p-6 pt-0 border-t border-[#c3c8bf]/50 text-sm leading-relaxed text-[#434841] font-sans font-light bg-white">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>

          </div>
        </section>


        {/* SECTION 6 — CONNECT WITH US */}
        <section ref={sec6Ref} className="bg-[#0d1a0d] text-white py-24 px-6 text-center">
          <div className="max-w-container-max mx-auto space-y-16">
            
            {/* Header: Centered with green underline accent */}
            <div className="space-y-4">
              <h2 className="font-sans text-3xl font-black uppercase text-white tracking-tight">
                CONNECT WITH US
              </h2>
              <div className="w-24 h-1 bg-[#d0e9cb] mx-auto rounded-full" />
            </div>

            {/* 5 Social Media Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">

              {/* FACEBOOK */}
              <motion.a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                animate={sec6InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.5, delay: 0 }}
                whileHover={{ scale: 1.03 }}
                className="relative bg-[#112211] p-8 rounded-xl border border-white/5 transition-all duration-300 group overflow-hidden cursor-pointer flex flex-col items-center justify-center min-h-[220px] no-underline"
              >
                {/* Background color expansion on hover */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
                  style={{ backgroundColor: '#1877F2' }}
                />
                
                <div className="relative z-10 flex flex-col items-center">
                  {/* Dynamic Bounce Icon */}
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={sec6InView ? { scale: 1 } : { scale: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 10, delay: 0.3 }}
                    className="p-3 rounded-full bg-white/5 mb-4 group-hover:bg-white/20 transition-all duration-300"
                  >
                    <Facebook className="w-8 h-8 group-hover:text-white transition-colors duration-300" />
                  </motion.div>
                  <span className="font-sans font-extrabold text-[#d0e9cb] text-base group-hover:text-white uppercase mb-1 tracking-wide">
                    FACEBOOK
                  </span>
                  <span className="text-[12px] text-white/50 group-hover:text-white/80 transition-colors mb-4">
                    @EvergreenEdu
                  </span>
                  <span className="font-sans font-black text-sm text-white uppercase tracking-wider">
                    12k Followers
                  </span>
                </div>
              </motion.a>

              {/* INSTAGRAM */}
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                animate={sec6InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.5, delay: 0.12 }}
                whileHover={{ scale: 1.03 }}
                className="relative bg-[#112211] p-8 rounded-xl border border-white/5 transition-all duration-300 group overflow-hidden cursor-pointer flex flex-col items-center justify-center min-h-[220px] no-underline"
              >
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
                  style={{ backgroundColor: '#E4405F' }}
                />
                
                <div className="relative z-10 flex flex-col items-center">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={sec6InView ? { scale: 1 } : { scale: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 10, delay: 0.42 }}
                    className="p-3 rounded-full bg-white/5 mb-4 group-hover:bg-white/20 transition-all duration-300"
                  >
                    <Instagram className="w-8 h-8 group-hover:text-white transition-colors duration-300" />
                  </motion.div>
                  <span className="font-sans font-extrabold text-[#d0e9cb] text-base group-hover:text-white uppercase mb-1 tracking-wide">
                    INSTAGRAM
                  </span>
                  <span className="text-[12px] text-white/50 group-hover:text-white/80 transition-colors mb-4">
                    @Evergreen_Life
                  </span>
                  <span className="font-sans font-black text-sm text-white uppercase tracking-wider">
                    18k Followers
                  </span>
                </div>
              </motion.a>

              {/* TWITTER */}
              <motion.a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                animate={sec6InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.5, delay: 0.24 }}
                whileHover={{ scale: 1.03 }}
                className="relative bg-[#112211] p-8 rounded-xl border border-white/5 transition-all duration-300 group overflow-hidden cursor-pointer flex flex-col items-center justify-center min-h-[220px] no-underline"
              >
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
                  style={{ backgroundColor: '#1DA1F2' }}
                />
                
                <div className="relative z-10 flex flex-col items-center">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={sec6InView ? { scale: 1 } : { scale: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 10, delay: 0.54 }}
                    className="p-3 rounded-full bg-white/5 mb-4 group-hover:bg-white/20 transition-all duration-300"
                  >
                    <Twitter className="w-8 h-8 group-hover:text-white transition-colors duration-300" />
                  </motion.div>
                  <span className="font-sans font-extrabold text-[#d0e9cb] text-base group-hover:text-white uppercase mb-1 tracking-wide">
                    TWITTER
                  </span>
                  <span className="text-[12px] text-white/50 group-hover:text-white/80 transition-colors mb-4">
                    @Evergreen_Acad
                  </span>
                  <span className="font-sans font-black text-sm text-white uppercase tracking-wider">
                    8.5k Followers
                  </span>
                </div>
              </motion.a>

              {/* LINKEDIN */}
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                animate={sec6InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.5, delay: 0.36 }}
                whileHover={{ scale: 1.03 }}
                className="relative bg-[#112211] p-8 rounded-xl border border-white/5 transition-all duration-300 group overflow-hidden cursor-pointer flex flex-col items-center justify-center min-h-[220px] no-underline"
              >
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
                  style={{ backgroundColor: '#0A66C2' }}
                />
                
                <div className="relative z-10 flex flex-col items-center">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={sec6InView ? { scale: 1 } : { scale: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 10, delay: 0.66 }}
                    className="p-3 rounded-full bg-white/5 mb-4 group-hover:bg-white/20 transition-all duration-300"
                  >
                    <Linkedin className="w-8 h-8 group-hover:text-white transition-colors duration-300" />
                  </motion.div>
                  <span className="font-sans font-extrabold text-[#d0e9cb] text-base group-hover:text-white uppercase mb-1 tracking-wide">
                    LINKEDIN
                  </span>
                  <span className="text-[12px] text-white/50 group-hover:text-white/80 transition-colors mb-4">
                    Evergreen Academy
                  </span>
                  <span className="font-sans font-black text-sm text-white uppercase tracking-wider">
                    5.2k Followers
                  </span>
                </div>
              </motion.a>

              {/* YOUTUBE */}
              <motion.a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                animate={sec6InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.5, delay: 0.48 }}
                whileHover={{ scale: 1.03 }}
                className="relative bg-[#112211] p-8 rounded-xl border border-white/5 transition-all duration-300 group overflow-hidden cursor-pointer flex flex-col items-center justify-center min-h-[220px] no-underline"
              >
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
                  style={{ backgroundColor: '#FF0000' }}
                />
                
                <div className="relative z-10 flex flex-col items-center">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={sec6InView ? { scale: 1 } : { scale: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 10, delay: 0.78 }}
                    className="p-3 rounded-full bg-white/5 mb-4 group-hover:bg-white/20 transition-all duration-300"
                  >
                    <Youtube className="w-8 h-8 group-hover:text-white transition-colors duration-300" />
                  </motion.div>
                  <span className="font-sans font-extrabold text-[#d0e9cb] text-base group-hover:text-white uppercase mb-1 tracking-wide">
                    YOUTUBE
                  </span>
                  <span className="text-[12px] text-white/50 group-hover:text-white/80 transition-colors mb-4">
                    Evergreen TV
                  </span>
                  <span className="font-sans font-black text-sm text-white uppercase tracking-wider">
                    25k Subscribers
                  </span>
                </div>
              </motion.a>

            </div>
          </div>
        </section>

      </motion.div>

      <Footer />
    </div>
  );
}
