import { useInView } from '@/hooks/useInView';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ProgramsSection() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  const programs = [
    {
      id: '1',
      title: 'STEM PATHWAYS',
      subtitle: 'Future Innovators in Science & Technology',
      image: 'https://images.unsplash.com/photo-1564910443496-5fd2d76b47fa?q=80&w=800&auto=format&fit=crop',
      delay: 100
    },
    {
      id: '2',
      title: 'LIBERAL ARTS',
      subtitle: 'Developing Critical Thinkers & Global Citizens',
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop',
      delay: 250
    },
    {
      id: '3',
      title: 'CREATIVE ARTS',
      subtitle: 'Fostering Artistic Expression & Design',
      image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop',
      delay: 400
    },
    {
      id: '4',
      title: 'GLOBAL LEADERSHIP',
      subtitle: 'Shaping the Leaders of Tomorrow',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=800&auto=format&fit=crop',
      delay: 550
    },
  ];

  return (
    <section ref={ref} className="py-32 px-6 bg-[#f5f5f0] overflow-hidden">
      <div className="container mx-auto">
        <h2 
          className={`text-[#1a2e1a] font-black text-5xl md:text-7xl mb-20 tracking-tighter uppercase transition-all duration-500 ease-out transform ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[40px]'
          }`}
        >
          FEATURED PROGRAMS
        </h2>

        <div className="flex flex-col md:grid md:grid-cols-2 lg:flex lg:flex-row lg:overflow-x-auto lg:snap-x lg:snap-mandatory pb-4 gap-8">
          {programs.map((program) => (
            <Link
              key={program.id}
              to="/academics"
              className={`group bg-[#1a2e1a] rounded-3xl overflow-hidden shadow-2xl flex flex-col h-full cursor-pointer transition-all duration-600 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] active:scale-[0.98] no-underline lg:w-[calc(25%-1.5rem)] lg:min-w-[280px] lg:shrink-0 lg:snap-start ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[60px]'
              }`}
              style={{ transitionDelay: `${program.delay}ms` }}
            >
              <div className="relative h-64 overflow-hidden w-full">
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full h-full object-cover grayscale brightness-75 transition-all duration-400 group-hover:scale-[1.08] group-hover:grayscale-0 group-hover:brightness-100" 
                />
                <div 
                  className={`absolute top-6 left-6 w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white font-black text-2xl border border-white/30 transition-all duration-500 transform group-hover:bg-[#4ade80] group-hover:scale-110 ${
                    isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                  }`}
                  style={{ 
                    transitionDelay: `${program.delay + 300}ms`,
                    animation: isInView ? `bounce 0.5s ease-out forwards ${program.delay + 300}ms` : 'none'
                  }}
                >
                  {program.id}
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-white font-black text-2xl mb-2 tracking-tight transition-colors">
                  {program.title} <span className="opacity-50">—</span>
                </h3>
                <p className="text-gray-400 font-medium text-base mb-8 leading-relaxed">
                  {program.subtitle}
                </p>
                <div 
                  className={`mt-auto transition-all duration-400 transform ${
                    isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[10px]'
                  }`}
                  style={{ transitionDelay: `${program.delay + 400}ms` }}
                >
                  <span className="border border-white/20 text-white px-6 py-2.5 rounded font-bold uppercase text-[10px] tracking-widest flex items-center gap-3 transition-all duration-250 group-hover:bg-white group-hover:text-[#1a2e1a] inline-flex">
                    EXPLORE <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes bounce {
          0% { transform: scale(0); opacity: 0; }
          60% { transform: scale(1.3); opacity: 1; }
          85% { transform: scale(0.9); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}} />
    </section>
  );
}
