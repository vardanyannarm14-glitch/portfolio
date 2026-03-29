// Import
import './components/styles/index.css'
import './components/styles/function.css'
import './components/styles/responsive.css'
import '../public/fonts/fonts.css'
import data from './data.json'
import { useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'

// Pages
import { Home } from './components/pages/Home/Home'
import { Projects } from './components/pages/Projects/Projects'
import { Resume } from './components/pages/Resume/Resume'
import { Contact } from './components/pages/Contact/Contact'
import { Blog } from './components/pages/Blog/Blog'
import { Navbar } from './components/NavBar/NavBar'
import { Footer } from './components/Footer/Footer'
import { NavWindow } from './components/NavWindow/NavWindow'

// Title
import { usePageTitle } from './usePageTitle'
import { useWindowWidth } from './useWindowWidth'

function App() {

  // Fnctions
  const width = useWindowWidth()
  const location = useLocation()

  const [isOpen, setIsOpen] = useState(false);
  const toggleOpen = () => setIsOpen((prev) => !prev);

  // Page Title
  usePageTitle(location.pathname)

  return (
    <>
      <NavWindow width={width} isOpen={isOpen} toggleOpen={toggleOpen} homeData={data.home} />
      <Navbar homeData={data.home} width={width} isOpen={isOpen} toggleOpen={toggleOpen} />
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/home" element={<Home data={data.home} width={width} />} />
        <Route path="/projects" element={<Projects homeData={data.home} projectsData={data.projects} width={width} />} />
        <Route path="/resume" element={<Resume homeData={data.home} resumeData={data.resume} width={width} />} />
        <Route path="/contact" element={<Contact homeData={data.home} contactData={data.contact} />} />
        <Route path="/blog" element={<Blog homeData={data.home} blogData={data.blog} />} />
      </Routes>
      {location.pathname !== '/contact' && (
        <Footer homeData={data.home} width={width} />
      )}
    </>
  )
}

export default App
