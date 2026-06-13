import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'Quem Somos', href: '#quem-somos' },
    { label: 'Projetos', href: '#projetos' },
    { label: 'Impacto', href: '#impacto' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: scrolled ? '12px 48px' : '20px 48px',
        background: scrolled ? 'rgba(26,26,26,0.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: scrolled ? '1px solid rgba(242,101,34,0.15)' : 'none',
      }}>
        {/* Logo */}
        <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img
            src="/images/logo.png"
            alt="Instituto Restaurar Vidas"
            style={{
              width: 48,
              height: 48,
              objectFit: 'contain',
              mixBlendMode: 'screen',
              filter: 'brightness(1.1)',
              borderRadius: 8,
            }}
          />
          <div>
            <div style={{
              fontFamily: 'Playfair Display, serif',
              fontWeight: 700,
              fontSize: 15,
              color: '#fff',
              lineHeight: 1.2,
              letterSpacing: '0.02em',
            }}>Instituto</div>
            <div style={{
              fontFamily: 'Playfair Display, serif',
              fontWeight: 800,
              fontSize: 17,
              background: 'linear-gradient(90deg, #F26522, #E8A838)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 1.2,
            }}>Restaurar Vidas</div>
          </div>
        </a>

        {/* Desktop Links */}
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }} className="nav-links">
          {links.map(link => (
            <a key={link.href} href={link.href} style={{
              color: 'rgba(255,255,255,0.85)',
              fontFamily: 'Inter, sans-serif',
              fontWeight: 500,
              fontSize: 14,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              transition: 'color 0.2s',
              position: 'relative',
            }}
            onMouseEnter={e => e.target.style.color = '#F26522'}
            onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.85)'}
            >
              {link.label}
            </a>
          ))}
          <a href="#doe" style={{
            background: 'linear-gradient(135deg, #F26522, #E8A838)',
            color: '#fff',
            padding: '10px 24px',
            borderRadius: 100,
            fontWeight: 600,
            fontSize: 13,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            transition: 'all 0.3s',
            boxShadow: '0 4px 16px rgba(242,101,34,0.4)',
          }}
          onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 8px 24px rgba(242,101,34,0.5)'; }}
          onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 4px 16px rgba(242,101,34,0.4)'; }}
          >
            Doe Agora
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: 'none',
            flexDirection: 'column',
            gap: 5,
            padding: 8,
            background: 'transparent',
          }}
          className="hamburger"
          aria-label="Menu"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: 'block',
              width: 24,
              height: 2,
              background: '#fff',
              borderRadius: 2,
              transition: 'all 0.3s',
              transform: menuOpen
                ? i === 0 ? 'rotate(45deg) translate(5px, 5px)'
                : i === 1 ? 'opacity: 0' : 'rotate(-45deg) translate(5px, -5px)'
                : 'none',
              opacity: menuOpen && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(26,26,26,0.98)',
          zIndex: 999,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 32,
          animation: 'fadeIn 0.3s ease',
        }}>
          {links.map(link => (
            <a key={link.href} href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                color: '#fff',
                fontSize: 28,
                fontFamily: 'Playfair Display, serif',
                fontWeight: 600,
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.target.style.color = '#F26522'}
              onMouseLeave={e => e.target.style.color = '#fff'}
            >
              {link.label}
            </a>
          ))}
          <a href="#doe"
            onClick={() => setMenuOpen(false)}
            style={{
              background: 'linear-gradient(135deg, #F26522, #E8A838)',
              color: '#fff',
              padding: '14px 40px',
              borderRadius: 100,
              fontWeight: 700,
              fontSize: 16,
              marginTop: 16,
            }}>
            Doe Agora
          </a>
          <button onClick={() => setMenuOpen(false)} style={{
            position: 'absolute', top: 24, right: 24,
            color: '#fff', fontSize: 32, background: 'transparent',
          }}>✕</button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .hamburger { display: flex !important; }
          nav { padding-left: 24px !important; padding-right: 24px !important; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
