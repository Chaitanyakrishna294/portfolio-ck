import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Loader() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if loader has already run in this session
    const hasLoaded = sessionStorage.getItem('portfolio-loaded');
    if (hasLoaded) {
      if (loaderRef.current) {
        loaderRef.current.style.display = 'none';
      }
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem('portfolio-loaded', 'true');
        }
      });

      tl.to(textRef.current, {
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out',
      })
        .to(textRef.current, {
          opacity: 0,
          duration: 0.5,
          delay: 0.8,
          ease: 'power2.in',
        })
        .to(loaderRef.current, {
          yPercent: -100,
          duration: 0.8,
          ease: 'power4.inOut',
        });

    }, loaderRef);

    return () => ctx.revert();
  }, []);

  // Prevent flash by checking storage synchronously before rendering on subsequent mounts
  const isLoaded = typeof window !== 'undefined' && sessionStorage.getItem('portfolio-loaded');
  if (isLoaded) return null;

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[100] bg-surface-dark flex items-center justify-center pointer-events-none"
    >
      <div
        ref={textRef}
        className="text-white font-display font-bold text-3xl opacity-0 tracking-widest"
      >
        CK<span className="text-primary">.</span>
      </div>
    </div>
  );
}
