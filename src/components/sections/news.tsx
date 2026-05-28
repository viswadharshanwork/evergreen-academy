import { useInView } from '@/hooks/useInView';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NewsSection() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  const news = [
    {
      title: 'Evergreen Students Win National Robotics Championship',
      date: 'Apr 17, 2024',
      image: 'https://images.unsplash.com/photo-1561557944-6eda78622b8a?q=80&w=400&auto=format&fit=crop',
      delay: 100
    },
    {
      title: 'New Campus Wing for Sustainable Studies Opens',
      date: 'Apr 17, 2024',
      image: 'https://images.unsplash.com/photo-1541339907198-e08759df9a13?q=80&w=400&auto=format&fit=crop',
      delay: 250
    },
    {
      title: 'Faculty Research on Climate Change Published',
      date: 'Apr 12, 2024',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=400&auto=format&fit=crop',
      delay: 400
    },
    {
      title: 'Evergreen Alumnus Named in Forbes 30 Under 30',
      date: 'Apr 08, 2024',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
      delay: 550
    },
  ];

  return (
    <section ref={ref} className="py-32 px-6 bg-[#f5f5f0] overflow-hidden">
      <div className="container mx-auto">
        <div className="flex justify-between items-end mb-16">
          <h2 
            className={`text-[#1a2e1a] font-black text-5xl md:text-7xl tracking-tighter uppercase transition-all duration-500 ease-out transform ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-[40px]'
            }`}
          >
            LATEST NEWS
          </h2>
          
          <div className="flex gap-4 mb-4">
            <button 
              className={`w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#1a2e1a] hover:text-white transition-all group opacity-60 hover:opacity-100 hover:scale-110 active:scale-90 transform ${
                isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-[20px]'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <ChevronLeft size={20} className="group-hover:scale-125 transition-transform" />
            </button>
            <button 
              className={`w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#1a2e1a] hover:text-white transition-all group opacity-60 hover:opacity-100 hover:scale-110 active:scale-90 transform ${
                isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[20px]'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <ChevronRight size={20} className="group-hover:scale-125 transition-transform" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {news.map((item) => (
            <Link
              key={item.title}
              to="/news"
              className={`group bg-white p-6 rounded-3xl border border-gray-100 transition-all duration-600 ease-out transform hover:-translate-y-[6px] hover:border-[#4ade80] hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)] flex flex-col gap-6 no-underline text-inherit ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[50px]'
              }`}
              style={{ transitionDelay: `${item.delay}ms` }}
            >
              <div className="flex gap-6 items-start w-full">
                <div className="flex-1">
                  <h3 className="text-[#1a2e1a] font-bold text-xl mb-4 group-hover:text-[#1a2e1a]/80 transition-colors line-clamp-3">
                    {item.title}
                  </h3>
                  <p 
                    className={`text-gray-400 text-sm font-bold uppercase tracking-widest mb-4 transition-opacity duration-300 ${
                      isInView ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{ transitionDelay: `${item.delay + 300}ms` }}
                  >
                    {item.date}
                  </p>
                  <div
                    className={`transition-all duration-300 transform ${
                      isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[5px]'
                    }`}
                    style={{ transitionDelay: `${item.delay + 400}ms` }}
                  >
                    <span className="text-[#1a2e1a] font-black text-xs tracking-widest uppercase flex items-center gap-2 group-hover:text-[#4ade80] group-hover:gap-3 transition-all relative no-underline after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 group-hover:after:w-full after:h-[2px] after:bg-[#4ade80] after:transition-all">
                      READ MORE <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
                <div className="w-32 h-32 rounded-2xl overflow-hidden shrink-0">
                  <img 
                     src={item.image} 
                     alt={item.title} 
                     className="w-full h-full object-cover grayscale transition-all duration-400 group-hover:grayscale-0 group-hover:scale-[1.06]" 
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
