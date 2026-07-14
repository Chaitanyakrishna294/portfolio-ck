import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch-only devices — no custom cursor needed
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(isTouch);
  }, []);

  useEffect(() => {
    if (isTouchDevice) return;

    const cursor = cursorRef.current;
    const follower = followerRef.current;
    
    if (!cursor || !follower) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let followerX = 0;
    let followerY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigating');
        document.body.style.cursor = 'auto';
      }
    };

    const handleMouseDown = () => {
      document.body.classList.remove('keyboard-navigating');
      document.body.style.cursor = 'none';
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handleMouseDown);

    const tick = () => {
      // Cursor moves instantly
      cursorX += (mouseX - cursorX) * 1;
      cursorY += (mouseY - cursorY) * 1;
      
      // Follower has a slight delay
      followerX += (mouseX - followerX) * 0.15;
      followerY += (mouseY - followerY) * 0.15;

      gsap.set(cursor, { x: cursorX, y: cursorY });
      gsap.set(follower, { x: followerX, y: followerY });

      requestAnimationFrame(tick);
    };
    
    const raf = requestAnimationFrame(tick);

    // Interactive elements hover state
    const interactables = document.querySelectorAll('a, button, input, textarea');
    
    const onEnter = () => {
      gsap.to(follower, { scale: 1.5, opacity: 1, backgroundColor: '#ffffff', duration: 0.3 });
      gsap.to(cursor, { scale: 0, duration: 0.3 });
    };
    
    const onLeave = () => {
      gsap.to(follower, { scale: 1, opacity: 1, backgroundColor: 'transparent', duration: 0.3 });
      gsap.to(cursor, { scale: 1, duration: 0.3 });
    };

    interactables.forEach(el => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    // Hide default cursor on desktop
    document.body.style.cursor = 'none';

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handleMouseDown);
      cancelAnimationFrame(raf);
      document.body.style.cursor = 'auto';
      interactables.forEach(el => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, [isTouchDevice]);

  // Don't render cursor elements on touch devices
  if (isTouchDevice) return null;

  return (
    <>
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-2 h-2 bg-white mix-blend-difference rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 [.keyboard-navigating_&]:opacity-0 transition-opacity"
      />
      <div 
        ref={followerRef} 
        className="fixed top-0 left-0 w-8 h-8 border border-white mix-blend-difference rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-colors [.keyboard-navigating_&]:opacity-0"
      />
    </>
  );
}
