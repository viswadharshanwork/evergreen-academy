import ScrollExpandMedia from '@/components/ui/scroll-expansion-hero';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export function HeroSection() {
  return (
    <div className='min-h-screen'>
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="/src/assets/images/regenerated_image_1778749206140.jpg"
        bgImageSrc="https://images.unsplash.com/photo-1568792923760-d70635a89fdc?q=80&w=1920&q=80"
        title="EVERGREEN ACADEMY — WHERE EXCELLENCE BEGINS"
        date="EST. 1999"
        scrollToExpand="SCROLL TO EXPAND ↓"
        textBlend
      >
        <div className="flex flex-col md:flex-row gap-4 mt-12 justify-center items-center w-full">
          <Link to="/academics" className="no-underline">
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="px-10 py-4 bg-[#1a2e1a] text-white rounded font-bold tracking-widest hover:bg-[#2d5016] transition-all uppercase text-sm shadow-xl cursor-pointer"
            >
              EXPLORE PROGRAMS
            </motion.button>
          </Link>
          <Link to="/admissions" className="no-underline">
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="px-10 py-4 border-2 border-[#1a2e1a] text-white rounded font-bold tracking-widest hover:bg-white hover:text-[#1a2e1a] transition-all uppercase text-sm shadow-xl cursor-pointer"
            >
              APPLY NOW
            </motion.button>
          </Link>
        </div>
      </ScrollExpandMedia>
    </div>
  );
}
