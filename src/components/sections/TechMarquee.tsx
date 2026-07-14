import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { 
  Atom, 
  Database, 
  GitBranch, 
  PenTool, 
  Cpu, 
  Eye, 
  Flame, 
  Zap, 
  Activity 
} from 'lucide-react';

const techList = [
  'Python', 'TensorFlow', 'PyTorch', 'OpenCV', 'FastAPI',
  'React', 'Supabase', 'Git', 'Figma', 'SQL', 'GSAP'
];

const getTechIcon = (tech: string) => {
  const name = tech.toLowerCase();
  
  if (name === 'python') {
    return (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.87 2c-3.15 0-2.95 1.36-2.95 1.36l.01 1.4h3v.44H8.44S6.26 5.03 6.26 8.35c0 3.32 1.93 3.19 1.93 3.19h1.16v-.88c0 0-.08-2.08 2.05-2.08h2.95s1.85-.05 1.85-1.92v-3C16.2 3.8 15 2 11.87 2zm-1.68 1.4a.65.65 0 1 1 0 1.3.65.65 0 0 1 0-1.3zM12.13 22c3.15 0 2.95-1.36 2.95-1.36l-.01-1.4h-3v-.44h3.49s2.18.17 2.18-3.15c0-3.32-1.93-3.19-1.93-3.19h-1.16v.88c0 0 .08 2.08-2.05 2.08h-2.95s-1.85.05-1.85 1.92v3c0 .88 1.2 2.68 4.33 2.68zm1.68-1.4a.65.65 0 1 1 0-1.3.65.65 0 0 1 0 1.3z"/>
      </svg>
    );
  }
  if (name === 'tensorflow') {
    return <Cpu className="w-5 h-5" />;
  }
  if (name === 'pytorch') {
    return <Flame className="w-5 h-5" />;
  }
  if (name === 'opencv') {
    return <Eye className="w-5 h-5" />;
  }
  if (name === 'fastapi') {
    return <Zap className="w-5 h-5" />;
  }
  if (name === 'react') {
    return <Atom className="w-5 h-5" />;
  }
  if (name === 'supabase') {
    return (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.36 11.23h-8.08l6.32-8.54a.42.42 0 0 0-.34-.67H9.2a.42.42 0 0 0-.34.18L2.64 12.77c-.18.23.02.58.33.58h8.08l-6.32 8.54a.42.42 0 0 0 .34.67h10.06a.42.42 0 0 0 .34-.18l6.22-10.57c.18-.23-.02-.58-.33-.58z"/>
      </svg>
    );
  }
  if (name === 'git') {
    return <GitBranch className="w-5 h-5" />;
  }
  if (name === 'figma') {
    return <PenTool className="w-5 h-5" />;
  }
  if (name === 'sql') {
    return <Database className="w-5 h-5" />;
  }
  if (name === 'gsap') {
    return <Activity className="w-5 h-5" />;
  }
  return null;
};

export default function TechMarquee() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!marqueeRef.current) return;

    const container = marqueeRef.current;
    const content = container.querySelector('.marquee-content') as HTMLDivElement;

    if (!content) return;

    const clone = content.cloneNode(true);
    container.appendChild(clone);

    gsap.to(container.children, {
      xPercent: -100,
      repeat: -1,
      duration: 20,
      ease: "none",
    });

  }, []);

  return (
    <div className="w-full overflow-hidden bg-bg-secondary py-6 border-y border-border-subtle flex">
      <div ref={marqueeRef} className="flex whitespace-nowrap">
        <div className="marquee-content flex items-center space-x-12 px-6">
          {techList.map((tech, i) => (
            <div key={`${tech}-${i}`} className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-6 h-6 text-[#757575]">
                {getTechIcon(tech)}
              </div>
              <span className="text-xl font-display font-medium text-[#757575]">{tech}</span>
              <span className="w-2 h-2 rounded-full bg-border-subtle ml-8" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
