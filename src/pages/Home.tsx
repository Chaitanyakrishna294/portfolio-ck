import Layout from '../components/layout/Layout';
import Hero from '../components/sections/Hero';
import TechMarquee from '../components/sections/TechMarquee';
import About from '../components/sections/About';
import CurrentlyBuilding from '../components/sections/CurrentlyBuilding';
import Projects from '../components/sections/Projects';
import Technologies from '../components/sections/Technologies';
import Contact from '../components/sections/Contact';

export default function Home() {
  return (
    <Layout>
      <Hero />
      <TechMarquee />
      <About />
      <CurrentlyBuilding />
      <Projects />
      <Technologies />
      <Contact />
    </Layout>
  );
}
