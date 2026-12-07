import React from 'react'
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import HeroSection from './components/section/HeroSection';
import SkillsSection from './components/section/SkillsSection';
import ProjectsSection from './components/section/ProjectsSection';



const App = () => {
  return (
   <ThemeProvider>
    <div className="pb-[100vh]" >
      <Navbar />
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
    </div>
   </ThemeProvider>
  )
}

export default App;

