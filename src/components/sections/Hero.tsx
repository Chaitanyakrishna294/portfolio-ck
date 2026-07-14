import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, Brain, Database, Calendar, Terminal, TrendingUp, Download, Github, Linkedin, Mail, FileText } from 'lucide-react';
import { Button } from '../ui/Button';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  
  // 6 Cloud System Refs (for animation and parallax control)
  const cloudLeftFarRef = useRef<HTMLImageElement>(null);
  const cloudLeftNearRef = useRef<HTMLImageElement>(null);
  const cloudRightFarRef = useRef<HTMLImageElement>(null);
  const cloudRightNearRef = useRef<HTMLImageElement>(null);
  const cloudCenterMistRef = useRef<HTMLImageElement>(null);
  const cloudTopRef = useRef<HTMLImageElement>(null);
  
  const lightRaysRef = useRef<HTMLImageElement>(null);
  const fogRef = useRef<HTMLDivElement>(null);

  const badgeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  const bgZoomRef = useRef<HTMLDivElement>(null);
  const contentWrapperRef = useRef<HTMLDivElement>(null);
  
  // 6 Floating Technology Cards Refs
  const cardMLRef = useRef<HTMLDivElement>(null);
  const cardAPIRef = useRef<HTMLDivElement>(null);
  const cardAIRef = useRef<HTMLDivElement>(null);
  const cardCalRef = useRef<HTMLDivElement>(null);
  const cardCodeRef = useRef<HTMLDivElement>(null);
  const cardDashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Entrance animations
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (!containerRef.current) return;
          gsap.to(titleRef.current, {
            y: -80,
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            }
          });
          
          gsap.to(bgZoomRef.current, {
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            }
          });
        }
      });

      // 0.0s Background fade in
      tl.to(containerRef.current, { opacity: 1, duration: 1.2, ease: 'power2.out' }, 0);
      
      // 0.6s Badge slide and reveal
      tl.fromTo(badgeRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
        0.6
      )
      // 0.8s Heading (The heart of the takeoff)
      .fromTo(titleRef.current,
        { y: 45, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out' },
        0.8
      )
      // 1.1s Subtitle Max whitespace reveal
      .fromTo(subtitleRef.current,
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power4.out' },
        1.1
      )
      // 1.3s CTA buttons staggered entrance
      .fromTo(buttonsRef.current?.children || [],
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.18, ease: 'power3.out' },
        1.3
      )
      // 1.6s Social coordinates entrance
      .fromTo(socialRef.current?.children || [],
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' },
        1.6
      )
      // 1.9s Floating Ecosystem cards fade & soft scale zoom
      .fromTo([
        cardMLRef.current, 
        cardAPIRef.current, 
        cardAIRef.current, 
        cardCalRef.current, 
        cardCodeRef.current, 
        cardDashRef.current
      ],
        { scale: 0.55, opacity: 0, y: 60, rotation: 0 },
        { 
          scale: (i) => i === 0 ? 0.9 : i === 1 ? 0.95 : i === 2 ? 1.05 : i === 3 ? 0.8 : i === 4 ? 0.75 : 1.0, 
          opacity: (i) => i === 0 ? 0.85 : i === 1 ? 0.9 : i === 2 ? 0.95 : i === 3 ? 0.7 : i === 4 ? 0.65 : 0.95, 
          y: 0, 
          rotation: (i) => i === 0 ? -6 : i === 1 ? 3 : i === 2 ? 2 : i === 3 ? -4 : i === 4 ? 8 : -2, 
          duration: 1.2, 
          stagger: 0.08, 
          ease: 'back.out(1.2)' 
        },
        1.9
      );

      // Cloud slow horizontal drifting timelines (Natural random cycles)
      gsap.to(cloudLeftFarRef.current, {
        x: '25px',
        duration: 38,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
      
      gsap.to(cloudLeftNearRef.current, {
        x: '30px',
        duration: 26,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      gsap.to(cloudRightFarRef.current, {
        x: '-25px',
        duration: 34,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      gsap.to(cloudRightNearRef.current, {
        x: '-35px',
        duration: 28,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      gsap.to(cloudCenterMistRef.current, {
        x: '18px',
        duration: 30,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      gsap.to(cloudTopRef.current, {
        x: '-20px',
        duration: 45,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      // Atmospheric Fog breathing
      gsap.to(fogRef.current, {
        opacity: 0.35,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      // God Light Rays breathing
      gsap.to(lightRaysRef.current, {
        opacity: 0.26,
        rotation: 0.8,
        duration: 14,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      // Cards slow independent floating loops
      gsap.to(cardMLRef.current, {
        y: '-10px',
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
      gsap.to(cardAPIRef.current, {
        y: '8px',
        duration: 5.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.3
      });
      gsap.to(cardAIRef.current, {
        y: '-12px',
        duration: 5.0,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.1
      });
      gsap.to(cardCalRef.current, {
        y: '6px',
        duration: 5.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.5
      });
      gsap.to(cardCodeRef.current, {
        y: '-7px',
        duration: 4.0,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.2
      });
      gsap.to(cardDashRef.current, {
        y: '10px',
        duration: 5.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.4
      });

      // Mouse Parallax Coordinator (Dynamic 3D depth shifting)
      const handleMouseMove = (e: MouseEvent) => {
        if (!containerRef.current) return;
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        const xPos = (clientX / innerWidth - 0.5) * 2;
        const yPos = (clientY / innerHeight - 0.5) * 2;

        gsap.to(skyRef.current, {
          backgroundPosition: `${50 + xPos * 1.5}% ${50 + yPos * 1.5}%`,
          duration: 2.0,
          ease: 'power2.out'
        });

        // 3D Parallax updates on clouds using precise depth offsets
        gsap.to(cloudTopRef.current, { x: xPos * 4, y: yPos * 4, duration: 1.8, ease: 'power2.out' });
        gsap.to(cloudLeftFarRef.current, { x: xPos * 6, y: yPos * 6, duration: 1.8, ease: 'power2.out' });
        gsap.to(cloudRightFarRef.current, { x: xPos * 8, y: yPos * 8, duration: 1.8, ease: 'power2.out' });
        gsap.to(cloudCenterMistRef.current, { x: xPos * 11, y: yPos * 11, duration: 1.8, ease: 'power2.out' });
        gsap.to(cloudLeftNearRef.current, { x: xPos * 16, y: yPos * 16, duration: 1.8, ease: 'power2.out' });
        gsap.to(cloudRightNearRef.current, { x: xPos * 18, y: yPos * 18, duration: 1.8, ease: 'power2.out' });
        gsap.to(lightRaysRef.current, { x: -xPos * 5, y: -yPos * 5, duration: 1.8, ease: 'power2.out' });

        // Typography Content
        gsap.to(contentWrapperRef.current, { x: xPos * 8, y: yPos * 8, duration: 1.8, ease: 'power2.out' });

        // 3D Parallax updates on cards using custom depth offsets
        gsap.to(cardCodeRef.current, { x: xPos * 10, y: yPos * 10, duration: 1.8, ease: 'power2.out' });
        gsap.to(cardCalRef.current, { x: xPos * 12, y: yPos * 12, duration: 1.8, ease: 'power2.out' });
        gsap.to(cardMLRef.current, { x: xPos * 16, y: yPos * 16, duration: 1.8, ease: 'power2.out' });
        gsap.to(cardAPIRef.current, { x: xPos * 20, y: yPos * 20, duration: 1.8, ease: 'power2.out' });
        gsap.to(cardDashRef.current, { x: xPos * 24, y: yPos * 24, duration: 1.8, ease: 'power2.out' });
        gsap.to(cardAIRef.current, { x: xPos * 30, y: yPos * 30, duration: 1.8, ease: 'power2.out' });
      };

      window.addEventListener('mousemove', handleMouseMove);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-[100vh] lg:min-h-[110vh] flex flex-col justify-center overflow-hidden opacity-0 surface-hero"
    >
      {/* Background System */}
      <div ref={bgZoomRef} className="absolute inset-0 z-[-10] w-full h-full origin-top">
        {/* Layer 1: Pure White Canvas */}
        <div className="absolute inset-0 bg-[#FFFFFF] z-[0]" />
        
        {/* Layer 2: Soft Blue Mesh Gradient (Optimistic, Bright, Fades to white at bottom) */}
        <div 
          ref={skyRef}
          className="absolute inset-0 bg-gradient-to-b from-[#7EC4FF] via-[#CDE7FF] to-[#FFFFFF] z-[1]"
          style={{ backgroundSize: '100% 120%', backgroundPosition: 'center' }}
        />

        {/* Horizon Grid perspective */}
        <div className="absolute inset-0 z-[3] opacity-15 pointer-events-none bg-[linear-gradient(to_bottom,rgba(157,215,255,0)_60%,rgba(157,215,255,0.25)_100%)]">
          <div className="w-full h-full bg-[linear-gradient(0deg,transparent_24%,rgba(22,151,246,0.12)_25%,rgba(22,151,246,0.12)_26%,transparent_27%,transparent_50%,rgba(22,151,246,0.06)_51%,rgba(22,151,246,0.06)_52%,transparent_53%)] bg-[size:100px_100px]" />
        </div>

        {/* Layer 4: FAR CLOUD SYSTEM (High altitude, small, slow) */}
        {/* Upper Left Far Cloud */}
        <img 
          ref={cloudTopRef} 
          src="/images/hero/hero-cloud-far.png" 
          alt="" 
          className="absolute top-[4%] left-[10%] w-[380px] h-auto mix-blend-screen pointer-events-none opacity-20 blur-[0.5px] z-[4]" 
          aria-hidden="true" 
        />
        {/* Far Right Cloud */}
        <img 
          ref={cloudRightFarRef} 
          src="/images/hero/hero-cloud-right.png" 
          alt="" 
          className="absolute top-[12%] right-[5%] w-[480px] h-auto mix-blend-screen pointer-events-none opacity-25 blur-[1px] z-[4]" 
          aria-hidden="true" 
        />
        {/* Tiny Center Cluster */}
        <img 
          src="/images/hero/hero-cloud-far.png" 
          alt="" 
          className="absolute top-[8%] left-[45%] w-[220px] h-auto mix-blend-screen pointer-events-none opacity-15 rotate-12 z-[4]" 
          aria-hidden="true" 
        />

        {/* Layer 5: MID CLOUD SYSTEM (Large volume, overlapping) */}
        {/* Large Left Cloud */}
        <img 
          ref={cloudLeftFarRef} 
          src="/images/hero/hero-cloud-left.png" 
          alt="" 
          className="absolute bottom-[20%] left-[-15%] w-[720px] h-auto mix-blend-screen pointer-events-none opacity-60 z-[5]" 
          aria-hidden="true" 
        />
        {/* Large Right Cloud */}
        <img 
          ref={cloudRightNearRef} 
          src="/images/hero/hero-cloud-right.png" 
          alt="" 
          className="absolute bottom-[10%] right-[-18%] w-[760px] h-auto mix-blend-screen pointer-events-none opacity-50 z-[5]" 
          aria-hidden="true" 
        />
        {/* Small Floating Mid Cloud */}
        <img 
          src="/images/hero/hero-cloud-near.png" 
          alt="" 
          className="absolute bottom-[40%] right-[25%] w-[300px] h-auto mix-blend-screen pointer-events-none opacity-20 blur-[0.8px] z-[5]" 
          aria-hidden="true" 
        />

        {/* Layer 6: NEAR CLOUD SYSTEM (Atmospheric foreground overlay - in front of plane canvas z-[20]) */}
        {/* Near Left Overlap */}
        <img 
          ref={cloudLeftNearRef} 
          src="/images/hero/hero-cloud-near.png" 
          alt="" 
          className="absolute bottom-[-10%] left-[-5%] w-[680px] h-auto mix-blend-screen pointer-events-none opacity-50 blur-[1px] z-[22]" 
          aria-hidden="true" 
        />
        {/* Center Mist */}
        <img 
          ref={cloudCenterMistRef} 
          src="/images/hero/hero-cloud-near.png" 
          alt="" 
          className="absolute bottom-[-22%] left-[10%] w-[950px] h-auto mix-blend-screen pointer-events-none opacity-35 blur-[2px] z-[22]" 
          aria-hidden="true" 
        />

        {/* Layer 7: ATMOSPHERIC LIGHTING (Aligned to top-right light source) */}
        <div 
          ref={fogRef}
          className="absolute inset-0 bg-gradient-to-t from-white/30 via-white/10 to-transparent pointer-events-none opacity-25 z-[7]" 
          aria-hidden="true"
        />
        <img 
          ref={lightRaysRef}
          src="/images/hero/hero-light-rays.png" 
          alt="" 
          className="absolute top-0 right-0 w-[1100px] h-auto mix-blend-screen pointer-events-none opacity-22 origin-top-right scale-110 z-[8]" 
          aria-hidden="true" 
        />
        
        {/* Large Top-Right Radial Blue Glow */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full pointer-events-none z-[9]" />
        
        {/* Soft Radial white bloom behind typography for legibility */}
        <div className="absolute top-[45%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[850px] h-[500px] bg-white/25 blur-[120px] rounded-full pointer-events-none z-[9]" />
        
        <div className="absolute inset-0 bg-[#CDE7FF]/8 backdrop-blur-[0.5px] pointer-events-none z-[10]" />
      </div>

      {/* Layer 8: FLOATING TECHNOLOGY ECOSYSTEM (Suspended at different perspectives/depths) */}
      
      {/* ML Card (Left Top, Mid depth) */}
      <div 
        ref={cardMLRef} 
        className="absolute top-[18%] left-[4%] lg:left-[10%] hidden md:flex z-[12] surface-glass-dark glass p-4 flex-row items-center gap-3 rounded-2xl pointer-events-auto border border-border-subtle bg-bg-primary/10 text-text-primary backdrop-blur-md transition-all duration-300 hover:scale-100 hover:rotate-0 hover:bg-bg-primary/20"
      >
        <div className="w-10 h-10 rounded-xl bg-bg-primary/10 border border-border-subtle flex items-center justify-center text-text-primary shadow-inner">
          <Brain size={20} />
        </div>
        <div className="flex flex-col text-left">
          <span className="text-[10px] text-text-secondary font-semibold uppercase tracking-wider leading-none mb-1">ML Pipeline</span>
          <span className="text-[14px] text-text-primary font-bold leading-none">PyTorch / ML</span>
        </div>
      </div>

      {/* API Card (Right Top, Close-mid depth - in front of plane canvas z-[20]) */}
      <div 
        ref={cardAPIRef} 
        className="absolute top-[14%] right-[4%] lg:right-[8%] hidden md:flex z-[24] surface-glass-dark glass p-4 flex-row items-center gap-3 rounded-2xl pointer-events-auto border border-border-subtle bg-bg-primary/10 text-text-primary backdrop-blur-md transition-all duration-300 hover:scale-100 hover:rotate-0 hover:bg-bg-primary/20"
      >
        <div className="w-10 h-10 rounded-xl bg-bg-primary/10 border border-border-subtle flex items-center justify-center text-text-primary shadow-inner">
          <Database size={20} />
        </div>
        <div className="flex flex-col text-left">
          <span className="text-[10px] text-text-secondary font-semibold uppercase tracking-wider leading-none mb-1">API Services</span>
          <span className="text-[14px] text-text-primary font-bold leading-none">FastAPI / SQL</span>
        </div>
      </div>

      {/* AI Voice Agent (Left Bottom, Closest depth - in front of plane canvas z-[20]) */}
      <div 
        ref={cardAIRef} 
        className="absolute bottom-[20%] left-[2%] lg:left-[7%] hidden md:flex z-[24] surface-glass-dark glass p-4 flex-row items-center gap-3 rounded-2xl pointer-events-auto border border-border-subtle bg-bg-primary/15 text-text-primary backdrop-blur-lg transition-all duration-300 hover:scale-110 hover:rotate-0 hover:bg-bg-primary/25"
      >
        <div className="w-10 h-10 rounded-xl bg-bg-primary/15 border border-border-subtle flex items-center justify-center text-text-primary shadow-inner">
          <Cpu size={20} />
        </div>
        <div className="flex flex-col text-left">
          <span className="text-[10px] text-text-secondary font-semibold uppercase tracking-wider leading-none mb-1">AI Voice Agent</span>
          <span className="text-[14px] text-text-primary font-bold leading-none">Gemini LLMs</span>
        </div>
      </div>

      {/* Calendar Card (Right Mid, Farthest depth - moves least) */}
      <div 
        ref={cardCalRef} 
        className="absolute top-[38%] right-[2%] lg:right-[6%] hidden md:flex z-[11] surface-glass-dark glass p-4 flex-row items-center gap-3 rounded-2xl opacity-70 blur-[0.5px] pointer-events-auto border border-border-subtle bg-bg-primary/5 text-text-primary backdrop-blur-sm transition-all duration-300 hover:scale-95 hover:rotate-0 hover:opacity-100 hover:blur-0"
      >
        <div className="w-9 h-9 rounded-lg bg-bg-primary/5 border border-border-subtle flex items-center justify-center text-text-primary shadow-inner">
          <Calendar size={18} />
        </div>
        <div className="flex flex-col text-left">
          <span className="text-[9px] text-text-secondary font-semibold uppercase tracking-wider leading-none mb-1">Medication Scheduler</span>
          <span className="text-[12px] text-text-primary font-bold leading-none">Reminder Timeline</span>
        </div>
      </div>

      {/* Python Code Snippet (Left Mid, Deepest depth - moves least) */}
      <div 
        ref={cardCodeRef} 
        className="absolute top-[34%] left-[2%] lg:left-[5%] hidden md:flex z-[11] surface-glass-dark glass p-4 flex-row items-center gap-3 rounded-2xl opacity-65 blur-[1px] pointer-events-auto border border-border-subtle bg-bg-primary/5 text-text-primary backdrop-blur-sm transition-all duration-300 hover:scale-90 hover:rotate-0 hover:opacity-100 hover:blur-0"
      >
        <div className="w-8 h-8 rounded-lg bg-bg-primary/5 border border-border-subtle flex items-center justify-center text-text-primary">
          <Terminal size={16} />
        </div>
        <div className="flex flex-col text-left">
          <span className="text-[9px] text-text-secondary font-semibold uppercase tracking-wider leading-none mb-1">python_node.py</span>
          <span className="text-[11px] text-text-primary font-mono leading-none">import torch</span>
        </div>
      </div>

      {/* Analytics Dashboard (Right Bottom, Close depth - in front of plane canvas z-[20]) */}
      <div 
        ref={cardDashRef} 
        className="absolute bottom-[16%] right-[3%] lg:right-[8%] hidden md:flex z-[24] surface-glass-dark glass p-4 flex-row items-center gap-3 rounded-2xl pointer-events-auto border border-border-subtle bg-bg-primary/10 text-text-primary backdrop-blur-md transition-all duration-300 hover:scale-105 hover:rotate-0 hover:bg-bg-primary/20"
      >
        <div className="w-10 h-10 rounded-xl bg-bg-primary/10 border border-border-subtle flex items-center justify-center text-text-primary shadow-inner">
          <TrendingUp size={20} />
        </div>
        <div className="flex flex-col text-left">
          <span className="text-[10px] text-text-secondary font-semibold uppercase tracking-wider leading-none mb-1">Re-MIND-eЯ Dashboard</span>
          <span className="text-[14px] text-text-primary font-bold leading-none">Uptime: 99.8%</span>
        </div>
      </div>

      <div className="max-w-[1280px] w-full mx-auto px-6 md:px-[32px] flex flex-col items-center justify-center text-center z-10 pt-[180px] pb-12">
        
        {/* Layer 9: Hero Content */}
        <div 
          ref={contentWrapperRef}
          className="w-full max-w-4xl flex flex-col items-center text-center relative z-20"
        >
          
          <div 
            ref={badgeRef}
            className="flex items-center justify-center gap-2 mb-[36px] px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-text-primary shadow-level-1 hover:-translate-y-0.5 transition-transform cursor-default text-label font-medium"
          >
            <span className="w-2 h-2 rounded-full bg-accent-lime animate-pulse" />
            Available for opportunities
          </div>
          
          <h1 ref={titleRef} className="text-hero text-text-primary mb-[36px] tracking-tight font-display leading-[0.95] text-center mx-auto">
            Building software<br />
            that solves<br />
            real-world problems.
          </h1>
          
          <p ref={subtitleRef} className="text-text-secondary text-body max-w-[620px] mx-auto mb-[48px]">
            Computer Science graduate building practical software and AI-powered applications while continuously learning modern technologies.
          </p>
          
          <div ref={buttonsRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-[48px] w-full">
            <Button href="#projects" variant="primary" className="bg-[#121212] text-white hover:bg-black border-none" withArrow>
              View Projects
            </Button>
            <Button href="https://drive.google.com/file/d/1Yy1xRxdqc4CvGCj_5_Fz9wowvuL3_Sum/view?usp=drive_link" variant="primary" className="bg-[#E5F93D] text-black hover:bg-[#d4e82c] border-none font-bold" external>
              <Download size={18} />
              Download Resume
            </Button>
          </div>

          <div ref={socialRef} className="flex flex-row flex-wrap justify-center gap-8 items-center w-full mb-[24px]">
            <a href="https://github.com/Chaitanyakrishna294" target="_blank" rel="noreferrer" className="text-text-secondary hover:text-text-primary transition-colors flex items-center gap-2 font-medium text-sm group">
              <Github size={20} />
              <span className="relative overflow-hidden">
                GitHub
                <span className="absolute bottom-0 left-0 w-full h-px bg-text-primary translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
              </span>
            </a>
            <a href="https://www.linkedin.com/in/chevuru-chaitanya-krishna-reddy-bb3281274" target="_blank" rel="noreferrer" className="text-text-secondary hover:text-text-primary transition-colors flex items-center gap-2 font-medium text-sm group">
              <Linkedin size={20} />
              <span className="relative overflow-hidden">
                LinkedIn
                <span className="absolute bottom-0 left-0 w-full h-px bg-text-primary translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
              </span>
            </a>
            <a href="mailto:chaitanyakrishna294@gmail.com" className="text-text-secondary hover:text-text-primary transition-colors flex items-center gap-2 font-medium text-sm group">
              <Mail size={20} />
              <span className="relative overflow-hidden">
                Email
                <span className="absolute bottom-0 left-0 w-full h-px bg-text-primary translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
              </span>
            </a>
            <a href="https://drive.google.com/file/d/1Yy1xRxdqc4CvGCj_5_Fz9wowvuL3_Sum/view?usp=drive_link" target="_blank" rel="noreferrer" className="text-text-secondary hover:text-text-primary transition-colors flex items-center gap-2 font-medium text-sm group lg:hidden">
              <FileText size={20} />
              <span className="relative overflow-hidden">
                Resume
                <span className="absolute bottom-0 left-0 w-full h-px bg-text-primary translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
              </span>
            </a>
          </div>

          {/* Rating / Quality Statement */}
          <div className="mt-8 flex flex-col items-center gap-1.5 pointer-events-none opacity-80 select-none">
            <div className="flex items-center gap-1 text-[#E5F93D] text-[14px]">
              {"★".repeat(5)}
            </div>
            <span className="text-[12px] font-medium text-text-secondary uppercase tracking-widest leading-none">
              Building for high performance & scalable intelligence
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
