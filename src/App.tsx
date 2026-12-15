import { portfolioData } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        brandMonogram={portfolioData.brandMonogram}
        brandName={portfolioData.hero.name}
        links={portfolioData.navLinks}
      />

      <main id="main-content">
        <Hero data={portfolioData.hero} />
        <About data={portfolioData.about} />
        <Experience items={portfolioData.experience} />
        <Projects items={portfolioData.projects} />
        <Achievements items={portfolioData.achievements} />
        <Education items={portfolioData.education} />
        <Skills groups={portfolioData.skills} />
        <Contact data={portfolioData.contact} />
      </main>

      <Footer text={portfolioData.footerText} />
    </div>
  );
}

export default App;
