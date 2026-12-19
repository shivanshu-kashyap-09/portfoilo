import './App.css'

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Footer from './components/Footer';
import Git from './components/Git';
import Achivements from './components/Achivements';
import Research from './components/Research';
import LeetCode from './components/LeetCode';
import Contact from './components/Contact';

function App() {

  return (
    <>
    <Header />
     <section id="home">
      <Hero />
    </section>
    <section id="about">
      <About />
    </section>
     <section id="skills">
      <Skills />
    </section>
    <section id="education">
      <Education />
    </section>
    <section id="experience">
      <Experience />
    </section>
     <section id="github">
      <Git />
    </section>
     <section id="projects">
      <Projects />
    </section>
     <section id="achivements">
      <Achivements/>
    </section>
    <section id="research">
      <Research />
    </section>
    <section id="leetcode">
      <LeetCode />
    </section>
    <section id="contact">
      <Contact />
    </section>
    <Footer /> 
    </>
  )
}

export default App
