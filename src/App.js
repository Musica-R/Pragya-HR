import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import './styles/global.css';
import MobileArrow from './components/MobileArrow';

const PAGES = { home: Home, about: About, services: Services, contact: Contact };

export default function App() {
  const [page, setPage] = useState('home');
  const [transitioning, setTr] = useState(false);
  const cursorRef = useRef(null);
  const cursorRingRef = useRef(null);
  
  console.log(transitioning);
  
  // Custom cursor
  useEffect(() => {
    const move = e => {
      if (cursorRef.current) { cursorRef.current.style.left = e.clientX + 'px'; cursorRef.current.style.top = e.clientY + 'px'; }
      if (cursorRingRef.current) { setTimeout(() => { cursorRingRef.current.style.left = e.clientX + 'px'; cursorRingRef.current.style.top = e.clientY + 'px'; }, 80); }
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  const navigate = (target) => {
    if (target === page) return;
    setTr(true);
    setTimeout(() => {
      setPage(target);
      window.scrollTo(0, 0);
      setTimeout(() => setTr(false), 50);
    }, 400);
  };

  const PageComponent = PAGES[page] || Home;

  return (
    <>
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-ring" ref={cursorRingRef} />
      {/* <div className="page-transition" style={{ transform: transitioning ? 'scaleX(1)' : 'scaleX(0)', transformOrigin: transitioning ? 'left' : 'right' }} />       */}
      <Navbar currentPage={page} onNavigate={navigate} />
      <main><PageComponent onNavigate={navigate} /></main>
      <Footer onNavigate={navigate} />
      <MobileArrow />
    </>
  );
}