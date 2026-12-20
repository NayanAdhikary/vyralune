import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import SelectedWork from '../components/SelectedWork';
import Services from '../components/Services';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import GlobalCapability from '../components/GlobalCapability';
import FAQ from '../components/FAQ';
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import '../index.css';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <SelectedWork />
        <Services />
        <Process />
        <Testimonials />
        <GlobalCapability />
        <FAQ />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
