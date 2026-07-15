import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, ArrowRight, Send, Download, DownloadIcon, DownloadCloud, LucideDownload } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

gsap.registerPlugin(ScrollTrigger);

export default function CurrentlyBuilding() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardRef.current,
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          }
        }
      );

      // Sparkle/glow pulsing reaction when the plane completes its orbit
      gsap.fromTo('.progress-bar-glow',
        { boxShadow: '0 0 8px rgba(223, 255, 73, 0.4)' },
        {
          boxShadow: '0 0 28px rgba(223, 255, 73, 1), 0 0 10px rgba(223, 255, 73, 0.7)',
          repeat: 3,
          yoyo: true,
          duration: 0.8,
          ease: 'sine.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 40%',
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const features = [
    { name: 'Telegram Bot Reminders', done: true },
    { name: 'Care Circle Family Alerts', done: true },
    { name: 'Elderly Mode (Big Fonts)', done: true },
    { name: 'Health Vault (Scans/Docs)', done: true },
    { name: 'Pill Inventory Warnings', done: true },
    { name: 'Progress & Adherence Metrics', done: true },
    { name: 'Future AI Voice Calls', done: false },
    { name: 'Future Medication Refills', done: false },
  ];

  return (
    <section id="currently-building" ref={sectionRef} className="py-[160px] px-6 bg-bg-secondary relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl z-[0]" />

      <div className="max-w-[1280px] mx-auto relative z-10">
        <div className="flex items-center gap-4 mb-[40px]">
          <h2 className="text-section-heading">Currently Building</h2>
          <Badge className="bg-primary/10 border-primary/20 text-primary">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            In Development
          </Badge>
        </div>

        <div ref={cardRef} className="bg-surface-dark text-white rounded-card p-[32px] md:p-[64px] shadow-level-3 relative overflow-hidden border border-white/10 z-[30]">
          <div className="absolute top-0 right-0 p-[40px] opacity-5 pointer-events-none">
            <div className="text-[140px] font-display font-black leading-none">RE</div>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-[48px]">
            <div className="flex flex-col justify-center">
              <h3 className="text-[40px] md:text-[56px] font-bold mb-[24px] tracking-tight text-white font-display leading-[1.1]">Re-MIND-eЯ</h3>
              <p className="text-[18px] text-white/85 mb-[16px] leading-[1.7] max-w-[540px]">
                A simple medication manager built to protect the people we love. It helps parents and grandparents take their medicine on time, giving families absolute peace of mind.
              </p>
              <p className="text-[15px] text-white/60 mb-[40px] leading-[1.6] max-w-[500px]">
                Designed with a clear, large-font <span className="text-white font-semibold">Elderly Mode</span>, it sends gentle pings, tracks pill counts, and vaults doctor files securely. If a dose is ever missed, it quietly alerts the family circle so you always know they are okay.
              </p>

              <div className="space-y-[32px]">
                <div>
                  <div className="flex justify-between text-[14px] mb-[12px] font-medium text-white/80">
                    <span>Development Progress</span>
                    <span>60%</span>
                  </div>
                  <div className="w-full h-[8px] bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-accent-lime w-[60%] rounded-full progress-bar-glow" style={{ boxShadow: '0 0 12px rgba(223,255,73,0.4)' }} />
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap gap-4">
                  <Button href="/project/reminder" variant="primary" className="!bg-white !text-surface-dark hover:!bg-white/90" withArrow>
                    View Project Details
                  </Button>
                  <Button
                    href="https://reminder-health.vercel.app"
                    external
                    variant="secondary"
                    className="!bg-transparent border border-white/20 !text-white hover:!bg-white/10 hover:border-white/40"
                    withArrow
                  >
                    Visit Live App
                  </Button>
                  <Button
                    href="https://telegram.me/reminder_health_bot"
                    external
                    variant="secondary"
                    className="!bg-transparent border border-white/20 !text-white hover:!bg-white/10 hover:border-white/40 flex items-center gap-2"
                  >
                    <Send size={18} />
                    Try Telegram Bot
                  </Button>
                  <Button
                    href="https://reminder-health.vercel.app/install"
                    external
                    variant="secondary"
                    className="!bg-transparent border border-white/20 !text-white hover:!bg-white/10 hover:border-white/40 flex items-center gap-2"
                  >
                    <LucideDownload size={18} />
                    Install App
                  </Button>
                </div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[24px] p-[32px] backdrop-blur-sm">
              <h4 className="text-[24px] font-bold mb-[24px] text-white font-display">Feature Checklist</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
                {features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-[12px]">
                    <CheckCircle2
                      size={20}
                      className={`shrink-0 mt-[2px] ${feature.done ? 'text-accent-lime' : 'text-white/20'}`}
                      strokeWidth={feature.done ? 2.5 : 1.5}
                    />
                    <span className={`text-[15px] ${feature.done ? 'text-white/90 font-medium' : 'text-white/50 line-through'}`}>
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
