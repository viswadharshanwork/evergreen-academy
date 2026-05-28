import { StatCounter } from '@/components/ui/stat-counter';
import { Calendar, Users, GraduationCap, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

export function StatsSection() {
  const stats = [
    { end: 25, label: 'YEARS', icon: <Calendar size={24} />, suffix: '' },
    { end: 1200, label: 'STUDENTS', icon: <Users size={24} />, suffix: '+' },
    { end: 150, label: 'FACULTY', icon: <GraduationCap size={24} />, suffix: '' },
    { end: 50, label: 'AWARDS', icon: <Trophy size={24} />, suffix: '+' },
  ];

  return (
    <section className="bg-f5f5f0 py-20 px-6 border-b border-gray-200">
      <div className="container mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => {
          const { end, label, suffix, icon } = stat;
          return (
            <StatCounter
              key={label}
              end={end}
              label={label}
              icon={icon}
              suffix={suffix}
              delay={i * 0.15}
            />
          );
        })}
      </div>
    </section>
  );
}
