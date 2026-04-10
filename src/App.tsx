import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import './index.css';

// Component to scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Navbar() {
  const location = useLocation();
  
  const isActive = (path: string) => {
    return location.pathname === path ? { color: 'var(--emerald-primary)' } : {};
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      padding: '24px 5%',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      background: 'rgba(2, 11, 8, 0.7)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--glass-border)',
      zIndex: 100
    }}>
      <Link to="/" className="logo" style={{ 
        fontSize: '1.5rem', 
        fontWeight: 800, 
        color: 'white', 
        textDecoration: 'none',
        letterSpacing: '2px'
      }}>
        OTN<span style={{ color: 'var(--emerald-primary)' }}>.</span>DEV
      </Link>
      
      <ul style={{ 
        display: 'flex', 
        gap: '40px', 
        listStyle: 'none',
        fontFamily: 'Outfit, sans-serif',
        fontWeight: 500
      }}>
        <li>
          <Link to="/" style={{ textDecoration: 'none', color: 'var(--text-main)', transition: 'color 0.3s', ...isActive('/') }}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/projects" style={{ textDecoration: 'none', color: 'var(--text-main)', transition: 'color 0.3s', ...isActive('/projects') }}>
            Projects
          </Link>
        </li>
        <li>
          <Link to="/contact" style={{ textDecoration: 'none', color: 'var(--text-main)', transition: 'color 0.3s', ...isActive('/contact') }}>
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}

function Footer() {
  return (
    <footer style={{
      padding: '40px 5%',
      marginTop: '80px',
      borderTop: '1px solid var(--glass-border)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '20px'
    }}>
      <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        © {new Date().getFullYear()} OTN.DEV — Crafted in the Digital Forest
      </div>
      <div style={{textAlign:'center', padding:'12px', fontSize:'11px', color:'#888', borderTop:'1px solid rgba(255,255,255,0.05)', width: '100%'}}>
        Built with <a href="https://voxcode.app" target="_blank" rel="noreferrer" style={{color:'inherit',textDecoration:'underline',fontWeight:600}}>VoxCode</a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="layout-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}