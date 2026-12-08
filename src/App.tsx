// src/App.tsx

import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { useMode } from './context/Mode';
import Terminal from './components/sections/Terminal';

// GUI Component Imports
import Header from './components/layout/Header';
import SocialSidebar from './components/layout/SocialSidebar';
import About from './components/sections/About';
import Hero from './components/sections/Hero';
import Experiences from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Education from './components/sections/Education';
import Achievements from './components/sections/Achievements';
import Contact from './components/sections/Contact';
import Chatbot from './components/chat/Chatbot';

// We create a dedicated component for the GUI to keep the main App return clean.
const GuiLayout = () => (
  <>
    <main>
      <Hero />
      <About />
      <Experiences />
      <Projects />
      {/* <GitHub/>
      <CodingProfiles/> */}
      <Skills />
      <Education />
      <Achievements />
      <Contact />
    </main>
    <SocialSidebar />
    <Chatbot />
  </>
);

function App() {
  const { mode } = useMode();

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      {/* Opacity only: a transform here would break the fixed social rail */}
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
        <motion.div
          key={mode}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {mode === 'gui' ? <GuiLayout /> : <Terminal />}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}

export default App;
