import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';

gsap.registerPlugin(ScrollTrigger);

const techCategories = [
  {
    name: 'Programming',
    skills: ['Python', 'SQL', 'C++ (Learning)', 'JavaScript (Learning)']
  },
  {
    name: 'Artificial Intelligence',
    skills: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Generative AI (Learning)']
  },
  {
    name: 'Web Development',
    skills: ['React', 'Supabase', 'FastAPI', 'Next.js (Learning)']
  },
  {
    name: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Figma']
  }
];

export default function Technologies() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.tech-category',
        { y: 40, opacity: 0, rotation: -2 },
        {
          y: 0,
          opacity: 1,
          rotation: 0,
          duration: 1.1,
          stagger: 0.12,
          ease: 'elastic.out(1.1, 0.6)',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="technologies" ref={sectionRef} className="py-[160px] px-6 bg-bg-primary relative surface-light">
      <div className="max-w-[1280px] mx-auto">
        <SectionHeading
          title="Skills & Technologies"
          subtitle="A comprehensive map of the languages, frameworks, libraries, and tools I use to build smart software."
        />

        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[32px]">
          {techCategories.map((category, i) => (
            <Card
              key={category.name}
              className={`tech-category hover:-translate-y-2 transition-transform duration-300 relative ${i % 2 === 0 ? 'z-[10]' : 'z-[30]'}`}
            >
              <h3 className="text-[20px] font-bold mb-[24px] text-text-primary">{category.name}</h3>
              <ul className="space-y-[16px]">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-[12px] text-text-secondary group">
                    <span className="w-1.5 h-1.5 rounded-full bg-border-subtle group-hover:bg-primary transition-colors duration-300" />
                    <span className="group-hover:text-text-primary transition-colors duration-300 font-medium">{skill}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
