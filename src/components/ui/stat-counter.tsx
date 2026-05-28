import { useCountUp } from '@/hooks/useCountUp';
import { useInView } from '@/hooks/useInView';
import { motion, AnimatePresence } from 'motion/react';
import { ReactNode } from 'react';

interface StatCounterProps {
  end: number;
  label: string;
  suffix?: string;
  icon: ReactNode;
  delay?: number;
  key?: string | number;
}

export function StatCounter({ end, label, suffix = '', icon, delay = 0 }: StatCounterProps) {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.3 });
  const count = useCountUp(end, 2000, isInView);
  const isFinished = count === end;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ 
        duration: 0.6, 
        delay: delay,
        ease: "easeOut"
      }}
      className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm"
      id={`stat-${label.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <motion.div 
        initial={{ scale: 0 }}
        animate={isInView ? { scale: [0, 1.2, 1] } : { scale: 0 }}
        transition={{ 
          duration: 0.5, 
          delay: delay + 0.2,
          times: [0, 0.7, 1]
        }}
        className="p-3 md:p-4 bg-[#f5f5f0] rounded-full mb-4 text-[#1a2e1a]"
      >
        {icon}
      </motion.div>
      
      <div className="text-2xl md:text-4xl font-bold text-[#1a2e1a] mb-1 flex items-baseline">
        <span>{count}</span>
        <AnimatePresence>
          {isFinished && suffix && (
            <motion.span
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {suffix}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      
      <div className="text-gray-500 uppercase text-[10px] md:text-xs tracking-widest font-medium text-center">
        {label}
      </div>
    </motion.div>
  );
}
