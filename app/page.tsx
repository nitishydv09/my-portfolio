import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import ParticlesBackground from "./components/ParticlesBackground";

export default function Home() {
  return (
    <main className="relative">
      <ParticlesBackground />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <ContactForm />
      <Footer />
    </main>
  );
}

