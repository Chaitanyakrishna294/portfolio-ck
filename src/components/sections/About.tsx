import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MoveUpRight } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text reveal animation
      gsap.fromTo(textRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          }
        }
      );

      // Cards stagger animation
      gsap.fromTo(cardsRef.current?.children || [],
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 85%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { value: '7+', label: 'Projects Built' },
    { value: '5+', label: 'AI Domains Explored' },
    { value: '20+', label: 'Technologies Used' },
    { value: 'Re-MIND-eR', label: 'Current Flagship Project', isFeatured: true },
  ];

  return (
    <section id="about" ref={sectionRef} className="pt-[220px] pb-[160px] px-6 relative bg-bg-primary surface-light">
      <div className="max-w-[1280px] mx-auto">
        <div ref={textRef} className="relative z-[30]">
          <SectionHeading 
            title="CHEVURU CHAITANYA KRISHNA REDDY"
            subtitle="I enjoy building practical software applications while continuously improving my knowledge in Artificial Intelligence, Machine Learning, and Full-Stack Development. Instead of claiming expertise, I emphasize curiosity, consistency, and problem solving."
            centered
            className="mb-[120px]"
          />
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[32px]">
          {stats.map((stat, i) => {
            if (stat.isFeatured) {
              return (
                <a 
                  key={i}
                  href="https://reminder-health.vercel.app" 
                  target="_blank" 
                  rel="noreferrer"
                  className="contents"
                >
                  <Card 
                    className="p-[32px] flex flex-col items-center justify-center text-center relative overflow-hidden group border border-border-subtle cursor-pointer surface-dark !bg-black hover:border-accent-lime/40 transition-colors duration-300"
                  >
                    <div className="absolute top-[24px] right-[24px] text-accent-lime opacity-50 group-hover:opacity-100 transition-opacity">
                      <MoveUpRight size={20} />
                    </div>
                    <h3 className="font-display font-bold mb-[12px] text-[28px] text-accent-lime">
                      {stat.value}
                    </h3>
                    <p className="text-[15px] font-medium text-text-secondary">{stat.label}</p>
                  </Card>
                </a>
              );
            }
            return (
              <Card 
                key={i}
                className="p-[32px] flex flex-col items-center justify-center text-center relative overflow-hidden group border border-border-subtle surface-light bg-bg-secondary"
              >
                <h3 className="font-display font-bold mb-[12px] text-[48px] text-text-primary">
                  {stat.value}
                </h3>
                <p className="text-[15px] font-medium text-text-secondary">{stat.label}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
