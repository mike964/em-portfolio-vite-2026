import MainSection from './components/sections/MainSection'
import ProjectsSection from './components/sections/ProjectsSection'
import SkillsSection from './components/sections/SkillsSection'
import AboutSection from './components/sections/AboutSection'
import Nav3 from './components/Nav3'
import ContactSection from './components/sections/ContactSection'
import Footer from './components/Footer'
import { useEffect, useState } from 'react'

function App() {  
  const [darkModeOn, setDarkModeOn] =  useState(false)

  // useEffect(() => {
  //   const savedMode = localStorage.getItem('darkModeOn')
  //   if (savedMode) {
  //     setDarkModeOn(JSON.parse(savedMode))
  //   }
  // }, [])

  useEffect(() => {
    localStorage.setItem('darkModeOn', JSON.stringify(darkModeOn))
    document.documentElement.setAttribute('data-bs-theme', darkModeOn ? 'dark' : 'light')
  }, [darkModeOn])

  return (
    <div id='abcc ' className='App '>
      <Nav3 darkModeOn={darkModeOn} setDarkModeOn={setDarkModeOn} />
      <MainSection />
      <main id='main' className='container'>
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
