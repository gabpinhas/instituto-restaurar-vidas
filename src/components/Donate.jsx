import React, { useState } from 'react';
import useInView from '../hooks/useInView';

const Donate = () => {
  const [ref, inView] = useInView();
  const [copied, setCopied] = useState(false);

  const pix = '61.558.570/0001-96';

  const copyPix = () => {
    navigator.clipboard.writeText(pix).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const needs = [
    { icon: '🪟', label: 'Piso', desc: 'Para o novo espaço compartilhado' },
    { icon: '🎨', label: 'Tinta', desc: 'Para revitalizar os ambientes' },
    { icon: '🏗️', label: 'Reboco', desc: 'Para finalizar as paredes' },
  ];

  return (
    <section id="doe" style={{
      padding: '120px 48px',
      background: 'linear-gradient(135deg, #FAF7F2 0%, #F0EAE0 100%)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative background */}
      <div style={{
        position: 'absolute',
        top: -100, right: -100,
        width: 500, height: 500,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(242,101,34,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div ref={ref} style={{
        maxWidth: 1100,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 80,
        alignItems: 'center',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(40px)',
        transition: 'all 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
      }} className="donate-grid">

        {/* Left: text & needs */}
        <div>
          <div style={{
            display: 'inline-block',
            background: 'rgba(242,101,34,0.1)',
            color: '#F26522',
            padding: '6px 16px',
            borderRadius: 100,
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            fontFamily: 'Inter',
            marginBottom: 20,
            border: '1px solid rgba(242,101,34,0.3)',
          }}>Ajude a Transformar Vidas</div>

          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(32px, 4vw, 48px)',
            fontWeight: 800,
            color: '#1A1A1A',
            lineHeight: 1.15,
            marginBottom: 24,
          }}>
            Estamos finalizando<br />
            nosso <span style={{ color: '#F26522' }}>espaço compartilhado</span>
          </h2>

          <p style={{
            fontFamily: 'Inter',
            fontSize: 16,
            color: '#555',
            lineHeight: 1.8,
            marginBottom: 40,
          }}>
            Estamos construindo um ambiente que vai abrigar aulas de ballet, jiu-jitsu, palestras e projetos sociais. Para concluir essa obra, precisamos de materiais essenciais. Sua doação, por menor que seja, faz toda a diferença!
          </p>

          {/* Needs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 40 }}>
            {needs.map(n => (
              <div key={n.label} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                background: '#fff',
                borderRadius: 12,
                padding: '16px 20px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                border: '1px solid rgba(242,101,34,0.15)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#F26522'; e.currentTarget.style.transform = 'translateX(4px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(242,101,34,0.15)'; e.currentTarget.style.transform = 'translateX(0)'; }}
              >
                <span style={{ fontSize: 32 }}>{n.icon}</span>
                <div>
                  <div style={{ fontFamily: 'Inter', fontWeight: 700, fontSize: 15, color: '#1A1A1A' }}>{n.label}</div>
                  <div style={{ fontFamily: 'Inter', fontSize: 13, color: '#888' }}>{n.desc}</div>
                </div>
                <div style={{ marginLeft: 'auto', color: '#F26522' }}>✓</div>
              </div>
            ))}
          </div>

          <p style={{
            fontFamily: 'Playfair Display, serif',
            fontStyle: 'italic',
            fontSize: 18,
            color: '#F26522',
            lineHeight: 1.6,
          }}>
            "Juntos, estamos construindo um futuro melhor! ✨"
          </p>
        </div>

        {/* Right: PIX card */}
        <div>
          <div style={{
            background: 'linear-gradient(135deg, #1A1A1A, #2D2D2D)',
            borderRadius: 24,
            padding: '48px 40px',
            boxShadow: '0 32px 80px rgba(0,0,0,0.2)',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Orange glow */}
            <div style={{
              position: 'absolute',
              bottom: -60, right: -60,
              width: 200, height: 200,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(242,101,34,0.4) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />

            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{
                width: 56, height: 56,
                background: 'linear-gradient(135deg, #F26522, #E8A838)',
                borderRadius: 14,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28,
                marginBottom: 28,
                boxShadow: '0 8px 24px rgba(242,101,34,0.4)',
              }}>❤️</div>

              <h3 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 28,
                fontWeight: 700,
                color: '#fff',
                marginBottom: 8,
              }}>Doe via PIX</h3>

              <p style={{
                fontFamily: 'Inter',
                fontSize: 14,
                color: 'rgba(255,255,255,0.6)',
                marginBottom: 32,
                lineHeight: 1.6,
              }}>
                Sua contribuição vai direto para quem precisa. Simples, rápido e seguro.
              </p>

              {/* PIX key */}
              <div style={{
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(242,101,34,0.3)',
                borderRadius: 12,
                padding: '20px 20px',
                marginBottom: 16,
              }}>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>CNPJ / Chave PIX</div>
                <div style={{
                  color: '#fff',
                  fontFamily: 'Inter',
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                }}>{pix}</div>
              </div>

              <button
                onClick={copyPix}
                style={{
                  width: '100%',
                  background: copied
                    ? 'linear-gradient(135deg, #10B981, #059669)'
                    : 'linear-gradient(135deg, #F26522, #E8A838)',
                  color: '#fff',
                  padding: '16px',
                  borderRadius: 12,
                  fontFamily: 'Inter',
                  fontWeight: 700,
                  fontSize: 15,
                  letterSpacing: '0.04em',
                  cursor: 'pointer',
                  border: 'none',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 8px 24px rgba(242,101,34,0.4)',
                  marginBottom: 24,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                }}
                onMouseEnter={e => { if (!copied) e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                {copied ? '✅ Chave Copiada!' : '📋 Copiar Chave PIX'}
              </button>

              {/* Contact info */}
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 24 }}>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Inter', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>Também nos contate</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <a href="tel:85999404443" style={{ color: 'rgba(255,255,255,0.75)', fontFamily: 'Inter', fontSize: 14, display: 'flex', alignItems: 'center', gap: 10, transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#F26522'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.75)'}
                  >
                    📞 (85) 99940-4443
                  </a>
                  <a href="https://instagram.com/int.restaurarvidas" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.75)', fontFamily: 'Inter', fontSize: 14, display: 'flex', alignItems: 'center', gap: 10, transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#F26522'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.75)'}
                  >
                    📸 @int.restaurarvidas
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Trust badge */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginTop: 20,
            padding: '14px 20px',
            background: 'rgba(16,185,129,0.1)',
            border: '1px solid rgba(16,185,129,0.3)',
            borderRadius: 12,
          }}>
            <span style={{ fontSize: 20 }}>🔒</span>
            <p style={{ fontFamily: 'Inter', fontSize: 13, color: '#059669', lineHeight: 1.4 }}>
              <strong>Organização registrada</strong> — Sua doação vai direto para as ações do Instituto Restaurar Vidas.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .donate-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          #doe { padding: 80px 24px !important; }
        }
      `}</style>
    </section>
  );
};

export default Donate;
