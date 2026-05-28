import { useInView } from '@/hooks/useInView';

export function WelcomeSection() {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.3 });

  return (
    <section ref={ref} className="py-32 px-6 bg-[#f5f5f0] overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div 
            className={`w-full lg:w-1/3 transition-all duration-700 ease-out transform ${
              isInView ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 -translate-x-[60px] scale-[0.95]'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="relative group">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop" 
                alt="Principal" 
                className="rounded-2xl shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-300 w-full h-[250px] lg:h-auto object-cover group-hover:scale-[1.03] group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)]"
              />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#1a2e1a] rounded-full hidden md:flex items-center justify-center text-white font-bold text-xs p-4 text-center">
                SINCE 1999
              </div>
            </div>
          </div>

          <div className="w-full lg:w-2/3">
            <h2 
              className={`text-[#1a2e1a] font-black text-6xl md:text-8xl mb-8 tracking-tighter uppercase leading-none transition-all duration-500 ease-out transform ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[40px]'
              }`}
            >
              WELCOME
            </h2>
            <div className="max-w-2xl">
              <p 
                className={`text-[#111] text-xl md:text-2xl font-semibold mb-8 leading-relaxed transition-all duration-700 ease-out transform ${
                  isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[60px]'
                }`}
                style={{ transitionDelay: '200ms' }}
              >
                Welcome to Evergreen International Academy, where we nurture intellectual curiosity and character.
              </p>
              <p 
                className={`text-gray-600 text-lg mb-12 leading-relaxed transition-all duration-700 ease-out transform ${
                  isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[60px]'
                }`}
                style={{ transitionDelay: '300ms' }}
              >
                Our mission is to foster a vibrant learning community that empowers students to become compassionate, critical thinkers prepared to navigate the complexities of a global world.
              </p>
              <div 
                className={`flex flex-col border-l-[3px] border-[#1a2e1a] pl-3 transition-all duration-400 ease-out transform ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[10px]'
                }`}
                style={{ transitionDelay: '800ms' }}
              >
                <span className="text-[#1a2e1a] font-black text-xl italic">— Principal, Dr. A. Moreau</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
