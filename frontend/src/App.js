import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import axios from 'axios';
import { staticPortfolioData } from './data/staticData';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function AppContent() {
  const [portfolioData, setPortfolioData] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/portfolio`);
        setPortfolioData(response.data);
      } catch (error) {
        console.error('Error fetching portfolio data:', error);
        // Use static data as fallback if API fails
        console.log('Using static portfolio data as fallback');
        setPortfolioData(staticPortfolioData);
      } finally {
        setLoading(false);
      }
    };

    // Try to fetch from API, but use static data immediately as fallback
    setPortfolioData(staticPortfolioData);
    setLoading(false);
    
    // Then try to fetch updated data from API
    fetchData();
  }, []);

  // Scroll to section on route change
  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.substring(1);
      // Wait for content to load
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          // Account for fixed header
          const headerOffset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 200);
    } else if (location.pathname === '/') {
      // Only scroll to top if we're on home page without hash
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location, portfolioData]);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={
          <>
            <Hero data={portfolioData?.personalInfo} projectsCount={portfolioData?.projects?.length} />
            <About data={portfolioData?.personalInfo} />
            <Experience data={portfolioData?.experience} />
            <Skills data={portfolioData?.skills} />
            <Projects data={portfolioData?.projects} />
            <Contact email={portfolioData?.personalInfo?.email} />
          </>
        } />
        <Route path="/about" element={<About data={portfolioData?.personalInfo} />} />
        <Route path="/experience" element={<Experience data={portfolioData?.experience} />} />
        <Route path="/skills" element={<Skills data={portfolioData?.skills} />} />
        <Route path="/projects" element={<Projects data={portfolioData?.projects} />} />
        <Route path="/contact" element={<Contact email={portfolioData?.personalInfo?.email} />} />
      </Routes>
      <Footer socialLinks={portfolioData?.socialLinks} />
    </div>
  );
}

function App() {
  return <AppContent />;
}

export default App;

