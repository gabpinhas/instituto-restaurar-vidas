import React, { useEffect, useRef, useState } from 'react';

const Hero = () => {
  const [visible, setVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
    const handleMouse = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      background: `
        linear-gradient(135deg, rgba(26,26,26,0.92) 0%, rgba(26,26,26,0.75) 50%, rgba(194,78,13,0.5) 100%),
        url('https://images.unsplash.com/photo-1593113630400-ea4288922497?w=1800&q=80') center/cover no-repeat
      `,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      paddingTop: 80,
    }}>
      {/* Animated background orbs */}
      <div style={{
        position: 'absolute',
        width: 600,
        height: 600,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(242,101,34,0.2) 0%, transparent 70%)',
        top: '10%',
        right: '-10%',
        transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)`,
        transition: 'transform 0.3s ease',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        width: 400,
        height: 400,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(232,168,56,0.15) 0%, transparent 70%)',
        bottom: '10%',
        left: '-5%',
        transform: `translate(${-mousePos.x * 0.3}px, ${-mousePos.y * 0.3}px)`,
        transition: 'transform 0.3s ease',
        pointerEvents: 'none',
      }} />

      {/* Decorative lines */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: `
          linear-gradient(rgba(242,101,34,0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(242,101,34,0.05) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
        pointerEvents: 'none',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        textAlign: 'center',
        maxWidth: 900,
        padding: '0 24px',
      }}>
        {/* Tag */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          background: 'rgba(242,101,34,0.15)',
          border: '1px solid rgba(242,101,34,0.4)',
          borderRadius: 100,
          padding: '8px 20px',
          marginBottom: 32,
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
        }}>
          <span style={{ fontSize: 10, letterSpacing: '0.15em', color: '#E8A838', fontWeight: 600, textTransform: 'uppercase', fontFamily: 'Inter, sans-serif' }}>
            🌟 Desde 2020 • Pici, Fortaleza – CE
          </span>
        </div>

        {/* Main headline */}
        <h1 style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: 'clamp(44px, 8vw, 88px)',
          fontWeight: 800,
          color: '#fff',
          lineHeight: 1.05,
          marginBottom: 24,
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.15s',
        }}>
          Juntos,
          <br />
          <span style={{
            background: 'linear-gradient(90deg, #F26522, #E8A838, #FF8A4C)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundSize: '200% auto',
            animation: 'shimmer 4s linear infinite',
          }}>
            Restauramos
          </span>
          <br />
          Vidas
        </h1>

        {/* Subtitle */}
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 'clamp(16px, 2.5vw, 20px)',
          color: 'rgba(255,255,255,0.75)',
          lineHeight: 1.7,
          maxWidth: 620,
          margin: '0 auto 48px',
          fontWeight: 300,
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1) 0.3s',
        }}>
          Transformando a comunidade do Pici por meio de educação, cultura, esporte 
          e segurança alimentar — construindo um futuro mais justo para todos.
        </p>

        {/* CTA Buttons */}
        <div style={{
          display: 'flex',
          gap: 16,
          justifyContent: 'center',
          flexWrap: 'wrap',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.45s',
        }}>
          <a href="#doe" style={{
            background: 'linear-gradient(135deg, #F26522, #E8A838)',
            color: '#fff',
            padding: '16px 40px',
            borderRadius: 100,
            fontFamily: 'Inter, sans-serif',
            fontWeight: 700,
            fontSize: 15,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            boxShadow: '0 8px 32px rgba(242,101,34,0.5)',
            transition: 'all 0.3s',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(242,101,34,0.6)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(242,101,34,0.5)'; }}
          >
            ❤️ Faça uma Doação
          </a>
          <a href="#projetos" style={{
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.25)',
            color: '#fff',
            padding: '16px 40px',
            borderRadius: 100,
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            fontSize: 15,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            transition: 'all 0.3s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.2)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'none'; }}
          >
            Nossos Projetos →
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: 100,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        opacity: visible ? 0.6 : 0,
        transition: 'opacity 1s ease 1.5s',
      }}>
        <span style={{ color: '#fff', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'Inter' }}>Role para baixo</span>
        <div style={{
          width: 1,
          height: 40,
          background: 'linear-gradient(to bottom, rgba(255,255,255,0.6), transparent)',
        }} />
      </div>

      {/* Stats strip */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        background: 'linear-gradient(90deg, rgba(242,101,34,0.9), rgba(232,168,56,0.9))',
        padding: '16px 48px',
        display: 'flex',
        justifyContent: 'center',
        gap: 64,
        flexWrap: 'wrap',
        backdropFilter: 'blur(10px)',
      }}>
        {[
          { num: '2020', label: 'Fundação' },
          { num: '8+', label: 'Projetos Ativos' },
          { num: 'Pici', label: 'Comunidade' },
          { num: '∞', label: 'Vidas Tocadas' },
        ].map(stat => (
          <div key={stat.label} style={{ textAlign: 'center' }}>
            <div style={{ color: '#fff', fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: 22 }}>{stat.num}</div>
            <div style={{ color: 'rgba(255,255,255,0.8)', fontFamily: 'Inter', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
