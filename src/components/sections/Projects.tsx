import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 'voice-agent',
    title: 'AI Voice Agent',
    category: 'Prototype',
    description: 'A conversational voice assistant prototype designed to interact with patients regarding medication schedules using speech recognition and AI-based response analysis.',
    tags: ['Speech', 'FastAPI', 'Voice', 'LLM', 'AI'],
    featured: true,
    image: null,
    githubUrl: 'https://github.com/Chaitanyakrishna294/ai-voice-agent',
  },
  {
    id: 'apple-disease',
    title: 'Apple Disease Detection',
    category: 'Computer Vision',
    description: 'Image classification project for identifying apple diseases using convolutional neural networks and deep learning.',
    tags: ['Python', 'CNN', 'PyTorch', 'OpenCV'],
    featured: false,
    image: '/images/apple-disease-detection.png',
    githubUrl: 'https://github.com/Chaitanyakrishna294/YOLO_APPLE',
  },
  {
    id: 'sst-reconstruction',
    title: 'SST Reconstruction',
    category: 'Deep Learning',
    description: 'Reconstructed sea surface temperature data using advanced deep learning techniques to handle missing satellite data.',
    tags: ['TensorFlow', 'Python', 'Data Science'],
    featured: false,
    image: '/images/sst-reconstruction.png',
    githubUrl: 'https://github.com/Chaitanyakrishna294/SST_reconstruction',
  },
  {
    id: 'genai-review',
    title: 'GenAI Review Analyzer',
    category: 'Generative AI',
    description: 'Analyzed customer reviews to identify complaint trends and extract actionable insights using large language models.',
    tags: ['LLM', 'NLP', 'LangChain', 'Python'],
    featured: false,
    image: '/images/genai-feedback-intelligence.png',
    githubUrl: 'https://github.com/Chaitanyakrishna294/Myntra_Genai',
  }
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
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
            start: 'top 80%',
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-[160px] px-6 relative bg-bg-primary surface-light">
      <div className="max-w-[1280px] mx-auto">
        <SectionHeading 
          title="Featured Projects" 
          subtitle="A selection of my recent work in Artificial Intelligence and Software Engineering."
        />

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[32px]">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className={`group flex flex-col card-base overflow-hidden p-0 hover:shadow-level-2 transition-all duration-350 hover:-translate-y-2 z-[30] ${project.featured ? 'md:col-span-2 lg:col-span-3' : ''}`}
            >
              <div className={`p-[32px] flex flex-col bg-bg-primary ${project.featured ? 'lg:p-[48px]' : ''}`}>
                <div className="flex items-center justify-between mb-[16px]">
                  <span className="text-label text-primary">{project.category}</span>
                  {project.featured && (
                    <span className="flex items-center gap-[6px] text-label text-text-primary bg-bg-secondary px-3 py-1.5 rounded-tag">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-lime" />
                      Prototype
                    </span>
                  )}
                </div>
                
                <h3 className="font-display font-bold text-[28px] mb-[16px] text-text-primary group-hover:text-primary transition-colors duration-350">{project.title}</h3>
                <p className="text-body text-text-secondary mb-[32px] flex-grow">{project.description}</p>
                
                <div className="flex flex-wrap gap-[8px] mb-[32px]">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-[12px] py-[6px] bg-bg-secondary text-text-primary text-[13px] font-medium rounded-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-[16px] mt-auto">
                  <Link 
                    to={`/project/${project.id}`} 
                    className="flex-1 btn-secondary group/btn !h-[50px] !rounded-[12px]"
                  >
                    Details
                    <ArrowUpRight size={18} className="ml-2 group-hover/btn:rotate-45 transition-transform duration-350" />
                  </Link>
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center justify-center btn-secondary !h-[50px] px-[20px] !rounded-[12px]"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Explore More on GitHub Callout */}
        <div className="mt-[80px] pt-[80px] border-t border-border-subtle text-center">
          <h4 className="font-display font-bold text-[24px] md:text-[32px] text-text-primary mb-[12px] leading-tight">
            More ideas. More experiments. More code.
          </h4>
          <p className="text-text-secondary text-[16px] max-w-[480px] mx-auto mb-[32px] font-light leading-relaxed">
            Explore more projects and prototypes on GitHub.
          </p>
          <a 
            href="https://github.com/Chaitanyakrishna294" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center justify-center btn-primary !h-[54px] px-[32px] !rounded-full bg-[#121212] text-white hover:bg-black border-none font-medium group transition-all duration-350 cursor-pointer"
          >
            Explore GitHub
            <span className="ml-2 transform group-hover:translate-x-1 transition-transform duration-350">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
