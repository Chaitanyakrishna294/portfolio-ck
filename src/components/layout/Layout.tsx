import { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import ThreeBackground from './ThreeBackground';
import JourneyPlane from './JourneyPlane';
import Loader from './Loader';

export default function Layout({ children }: { children: React.ReactNode }) {
  // Fix for smooth scroll jumping
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col">
      <Loader />
      <ThreeBackground />
      <JourneyPlane />

      <Navbar />
      <main className="flex-grow z-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}
