import React, { useState, useEffect } from 'react';
import { FaMicroscope, FaBook, FaTheaterMasks, FaLaptopCode, FaFutbol, FaPaintBrush } from 'react-icons/fa';
import { useInView } from '@/hooks/useInView';

const InteractiveSelector = () => {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.1 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [animatedOptions, setAnimatedOptions] = useState<number[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkSize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);
  
  const options = [
    {
      title: "Science Labs",
      description: "Advanced biology, chemistry & physics labs",
      image: "https://images.unsplash.com/photo-1581093458791-9d15e7e75b61?w=800&q=80",
      icon: <FaMicroscope size={24} color="white" />
    },
    {
      title: "Library & Media Center",
      description: "Extensive digital & physical resources",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
      icon: <FaBook size={24} color="white" />
    },
    {
      title: "Performing Arts Center",
      description: "Auditorium, music & drama studios",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
      icon: <FaTheaterMasks size={24} color="white" />
    },
    {
      title: "Technology Hub",
      description: "High performance computer labs",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
      icon: <FaLaptopCode size={24} color="white" />
    },
    {
      title: "Sports Complex",
      description: "Indoor & outdoor fields, gym & pool",
      image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&q=80",
      icon: <FaFutbol size={24} color="white" />
    },
    {
      title: "Art Studios",
      description: "Painting, sculpting & digital art",
      image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800&q=80",
      icon: <FaPaintBrush size={24} color="white" />
    }
  ];

  const handleOptionClick = (index: number) => {
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  useEffect(() => {
    if (isInView) {
      const timers: NodeJS.Timeout[] = [];
      
      options.forEach((_, i) => {
        const timer = setTimeout(() => {
          setAnimatedOptions(prev => [...prev, i]);
        }, 180 * i);
        timers.push(timer);
      });
      
      return () => {
        timers.forEach(timer => clearTimeout(timer));
      };
    }
  }, [isInView]);

  return (
    <div 
      ref={ref}
      className={`relative flex flex-col items-center justify-center py-20 bg-[#0d1a0d] font-sans text-white transition-all duration-700 ease-out transform ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    > 
      {/* Header Section */}
      <div className="w-full max-w-2xl px-6 mb-12 text-center">
        <div className="relative inline-block mb-4">
          <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter drop-shadow-lg animate-fadeInTop delay-300">
            Our Facilities
          </h1>
          <div className="h-1.5 bg-[#4ade80] w-full mt-2" />
        </div>
        <p className="text-lg md:text-xl text-white/70 font-medium max-w-xl mx-auto animate-fadeInTop delay-600">
          World class facilities designed to inspire learning and creativity
        </p>
      </div>

      {/* Options Container */}
      <div className="options flex w-full max-w-[1100px] h-[500px] mx-0 items-stretch overflow-x-auto md:overflow-hidden relative snap-x snap-mandatory px-4 md:px-0 scrollbar-none">
        {options.map((option, index) => (
          <div
            key={index}
            className={`
              option relative flex flex-col justify-end overflow-hidden transition-all duration-700 ease-in-out snap-start shrink-0 md:shrink
              ${activeIndex === index ? 'active' : ''}
            `}
            style={{
              backgroundImage: `url('${option.image}')`,
              backgroundSize: activeIndex === index ? 'auto 100%' : 'auto 120%',
              backgroundPosition: 'center',
              backfaceVisibility: 'hidden',
              opacity: animatedOptions.includes(index) ? 1 : 0,
              transform: animatedOptions.includes(index) ? 'translateX(0)' : 'translateX(-60px)',
              minWidth: isMobile ? '120px' : '60px',
              minHeight: '100px',
              margin: 0,
              borderRadius: 0,
              borderWidth: '2px',
              borderStyle: 'solid',
              borderColor: activeIndex === index ? '#2d5016' : '#1a2e1a',
              cursor: 'pointer',
              backgroundColor: '#1a2e1a',
              boxShadow: activeIndex === index 
                ? '0 20px 60px rgba(0,0,0,0.50)' 
                : '0 10px 30px rgba(0,0,0,0.30)',
              flex: isMobile ? (activeIndex === index ? '0 0 240px' : '0 0 120px') : (activeIndex === index ? '7 1 0%' : '1 1 0%'),
              zIndex: activeIndex === index ? 10 : 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              position: 'relative',
              overflow: 'hidden',
              willChange: 'flex-grow, box-shadow, background-size, background-position'
            }}
            onClick={() => handleOptionClick(index)}
          >
            {/* Shadow effect */}
            <div 
              className="shadow absolute left-0 right-0 pointer-events-none transition-all duration-700 ease-in-out"
              style={{
                bottom: activeIndex === index ? '0' : '-40px',
                height: '120px',
                boxShadow: activeIndex === index 
                  ? 'inset 0 -120px 120px -120px #000, inset 0 -120px 120px -80px #000' 
                  : 'inset 0 -120px 0px -120px #000, inset 0 -120px 0px -80px #000'
              }}
            ></div>
            
            {/* Label with icon and info */}
            <div className="label absolute left-0 right-0 bottom-8 flex items-center justify-start h-12 z-2 pointer-events-none px-6 gap-4 w-full">
              <div className="icon min-w-[50px] max-w-[50px] h-[50px] flex items-center justify-center rounded-full bg-[rgba(26,46,26,0.85)] backdrop-blur-[10px] shadow-[0_1px_4px_rgba(0,0,0,0.18)] border-2 border-[#2d5016] flex-shrink-0 flex-grow-0 transition-all duration-200">
                {option.icon}
              </div>
              <div className="info text-white whitespace-pre relative">
                <div 
                  className="main font-black text-xl uppercase transition-all duration-700 ease-in-out tracking-tight"
                  style={{
                    opacity: activeIndex === index ? 1 : 0,
                    transform: activeIndex === index ? 'translateX(0)' : 'translateX(25px)'
                  }}
                >
                  {option.title}
                </div>
                <div 
                  className="sub text-sm font-medium text-white/70 transition-all duration-700 ease-in-out"
                  style={{
                    opacity: activeIndex === index ? 1 : 0,
                    transform: activeIndex === index ? 'translateX(0)' : 'translateX(25px)'
                  }}
                >
                  {option.description}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Custom animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeInFromTop {
          0% {
            opacity: 0;
            transform: translateY(-20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInTop {
          opacity: 0;
          transform: translateY(-20px);
          animation: fadeInFromTop 0.8s ease-in-out forwards;
        }
        
        .delay-300 {
          animation-delay: 0.3s;
        }
        
        .delay-600 {
          animation-delay: 0.6s;
        }
      `}} />
    </div>
  );
};

export default InteractiveSelector;
