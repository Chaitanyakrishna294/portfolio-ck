import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin, Mail, FileText } from 'lucide-react';
import { GlassCard } from '../ui/Card';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardRef.current,
        { y: 50, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1; // map to -1 -> 1
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1); // map to -1 -> 1
    
    window.dispatchEvent(new CustomEvent('contact-hover', {
      detail: { hovered: true, x, y }
    }));
  };

  const handleMouseLeave = () => {
    window.dispatchEvent(new CustomEvent('contact-hover', {
      detail: { hovered: false }
    }));
  };

  const handleEmailClick = (e: React.MouseEvent) => {
    e.preventDefault();
    // Trigger the paper plane send animation
    window.dispatchEvent(new CustomEvent('portfolio-send-message'));

    // Soft delay to let the plane fly up into the sky before redirecting to mail client
    setTimeout(() => {
      window.location.href = "mailto:chaitanyakrishna294@gmail.com";
    }, 850);
  };

  return (
    <section id="contact" ref={sectionRef} className="py-[160px] px-6 relative bg-bg-secondary">
      <div className="max-w-[1280px] mx-auto">
        <GlassCard 
          ref={cardRef} 
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="p-[48px] md:p-[80px] text-center relative overflow-hidden max-w-4xl mx-auto border-white/60 bg-white/40"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-white/20 pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-[40px] md:text-[64px] font-bold mb-[32px] font-display tracking-tight leading-[1.05] text-[#111111]">
              Let's Build Something <br />
              <span className="text-primary">Meaningful.</span>
            </h2>
            
            <p className="text-[20px] text-[#757575] mb-[48px] max-w-[600px] mx-auto font-medium">
              I am currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="flex flex-wrap justify-center gap-[16px] mb-8">
              <button 
                onClick={handleEmailClick}
                className="btn-primary !cursor-pointer flex items-center gap-2 border-none"
              >
                <Mail size={18} />
                Email Me
              </button>
              <Button href="https://www.linkedin.com/in/chevuru-chaitanya-krishna-reddy-bb3281274" variant="secondary" external>
                <Linkedin size={18} />
                LinkedIn
              </Button>
              <Button href="https://github.com/Chaitanyakrishna294" variant="secondary" external>
                <Github size={18} />
                GitHub
              </Button>
              <Button href="https://drive.google.com/file/d/1Yy1xRxdqc4CvGCj_5_Fz9wowvuL3_Sum/view?usp=drive_link" variant="secondary" external>
                <FileText size={18} />
                Resume
              </Button>
            </div>
          </div>
        </GlassCard>

        {/* Cinematic Ending Signature Message */}
        <div className="mt-16 text-center select-none pointer-events-none opacity-80">
          <p className="font-display font-medium text-[16px] md:text-[18px] text-[#757575] leading-relaxed max-w-lg mx-auto">
            "Every journey starts with a single idea.<br />
            Let's build the next one together."
          </p>
        </div>
      </div>
    </section>
  );
}
