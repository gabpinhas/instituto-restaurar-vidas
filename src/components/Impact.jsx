import React, { useEffect, useState } from 'react';
import useInView from '../hooks/useInView';

const useCounter = (target, duration, start) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [start, target, duration]);
  return count;
};

const StatItem = ({ stat, inView }) => {
  const count = useCounter(stat.value, 2000, inView);
  return (
    <div style={{
      textAlign: 'center',
      padding: '32px 24px',
      position: 'relative',
    }}>
      <div style={{ fontSize: 40, marginBottom: 12 }}>{stat.icon}</div>
      <div style={{
        fontFamily: 'Playfair Display, serif',
        fontSize: 'clamp(40px, 5vw, 64px)',
        fontWeight: 800,
        color: '#fff',
        lineHeight: 1,
        marginBottom: 8,
      }}>
        {stat.prefix}{count}{stat.suffix}
      </div>
      <div style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: 14,
        color: 'rgba(255,255,255,0.7)',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        fontWeight: 500,
      }}>
        {stat.label}
      </div>
      {stat.sub && (
        <div style={{ fontFamily: 'Inter', fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>
          {stat.sub}
        </div>
      )}
    </div>
  );
};

const Impact = () => {
  const [ref, inView] = useInView();

  const stats = [
    { icon: '📅', value: 5, prefix: '', suffix: '+', label: 'Anos de Impacto', sub: 'Desde maio de 2020' },
    { icon: '🚀', value: 8, prefix: '', suffix: '', label: 'Projetos Ativos', sub: 'Em diversas frentes' },
    { icon: '👶', value: 200, prefix: '+', suffix: '', label: 'Crianças Atendidas', sub: 'Mensalmente' },
    { icon: '🍽️', value: 500, prefix: '', suffix: '+', label: 'Refeições Servidas', sub: 'Por mês' },
    { icon: '👩', value: 100, prefix: '', suffix: '+', label: 'Mulheres Fortalecidas', sub: 'No projeto Florescer' },
    { icon: '♻️', value: 50, prefix: '', suffix: '+', label: 'Recicladores Apoiados', sub: 'No bairro Pici' },
  ];

  return (
    <section id="impacto" style={{
      background: 'linear-gradient(135deg, #1A1A1A 0%, #2D1A0A 50%, #1A1A1A 100%)',
      padding: '120px 48px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background pattern */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `radial-gradient(circle at 20% 80%, rgba(242,101,34,0.15) 0%, transparent 50%),
                          radial-gradient(circle at 80% 20%, rgba(232,168,56,0.1) 0%, transparent 50%)`,
        pointerEvents: 'none',
      }} />

      {/* Decorative circles */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 600, height: 600,
        borderRadius: '50%',
        border: '1px solid rgba(242,101,34,0.08)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 900, height: 900,
        borderRadius: '50%',
        border: '1px solid rgba(242,101,34,0.04)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <div ref={ref} style={{
          textAlign: 'center',
          marginBottom: 72,
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
        }}>
          <div style={{
            display: 'inline-block',
            background: 'rgba(242,101,34,0.15)',
            border: '1px solid rgba(242,101,34,0.4)',
            color: '#F26522',
            padding: '6px 16px',
            borderRadius: 100,
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            fontFamily: 'Inter',
            marginBottom: 20,
          }}>
            Nosso Impacto
          </div>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(32px, 4vw, 52px)',
            fontWeight: 800,
            color: '#fff',
            lineHeight: 1.15,
            marginBottom: 20,
          }}>
            Números que <span style={{ color: '#F26522' }}>falam</span><br/>
            por si mesmos
          </h2>
          <p style={{
            fontFamily: 'Inter',
            fontSize: 17,
            color: 'rgba(255,255,255,0.6)',
            maxWidth: 560,
            margin: '0 auto',
            lineHeight: 1.7,
          }}>
            Cada número representa uma vida tocada, uma família fortalecida, uma comunidade mais digna.
          </p>
        </div>

        {/* Stats grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 0,
          border: '1px solid rgba(242,101,34,0.15)',
          borderRadius: 24,
          overflow: 'hidden',
        }} className="stats-grid">
          {stats.map((stat, i) => (
            <div key={stat.label} style={{
              borderRight: i % 3 !== 2 ? '1px solid rgba(242,101,34,0.15)' : 'none',
              borderBottom: i < 3 ? '1px solid rgba(242,101,34,0.15)' : 'none',
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(30px)',
              transition: `all 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.1}s`,
              background: 'rgba(255,255,255,0.02)',
              backdropFilter: 'blur(10px)',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(242,101,34,0.08)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
            >
              <StatItem stat={stat} inView={inView} />
            </div>
          ))}
        </div>

        {/* Bottom quote */}
        <div style={{
          textAlign: 'center',
          marginTop: 64,
          opacity: inView ? 1 : 0,
          transition: 'opacity 0.8s ease 0.6s',
        }}>
          <p style={{
            fontFamily: 'Playfair Display, serif',
            fontStyle: 'italic',
            fontSize: 22,
            color: 'rgba(255,255,255,0.5)',
            maxWidth: 600,
            margin: '0 auto',
            lineHeight: 1.6,
          }}>
            "Acreditamos que a transformação social acontece quando cada pessoa tem acesso a oportunidades que desenvolvam seu potencial."
          </p>
          <div style={{ color: '#F26522', fontFamily: 'Inter', fontSize: 13, marginTop: 16, fontWeight: 600, letterSpacing: '0.08em' }}>
            — Instituto Restaurar Vidas
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
          #impacto { padding: 80px 24px !important; }
        }
        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default Impact;
