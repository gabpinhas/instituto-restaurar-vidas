import React from 'react';
import useInView from '../hooks/useInView';

const About = () => {
  const [ref, inView] = useInView();
  const [imgRef, imgInView] = useInView();

  const values = [
    { icon: '🤝', title: 'Inclusão', text: 'Acolhemos a todos sem distinção, respeitando a dignidade de cada pessoa.' },
    { icon: '💡', title: 'Transformação', text: 'Acreditamos que oportunidades mudam histórias e constroem futuros.' },
    { icon: '🌱', title: 'Crescimento', text: 'Fomentamos o desenvolvimento pessoal, social e econômico da comunidade.' },
    { icon: '❤️', title: 'Solidariedade', text: 'Unidos em propósito, construímos uma comunidade mais justa para todos.' },
  ];

  return (
    <section id="quem-somos" style={{
      padding: '120px 48px',
      background: '#fff',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative accent */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0,
        width: 4,
        height: '100%',
        background: 'linear-gradient(to bottom, #F26522, #E8A838)',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 80,
          alignItems: 'center',
        }} className="about-grid">

          {/* Left: image collage */}
          <div ref={imgRef} style={{
            position: 'relative',
            opacity: imgInView ? 1 : 0,
            transform: imgInView ? 'translateX(0)' : 'translateX(-50px)',
            transition: 'all 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
          }}>
            {/* Main image */}
            <div style={{
              borderRadius: 20,
              overflow: 'hidden',
              aspectRatio: '4/5',
              boxShadow: '0 24px 80px rgba(0,0,0,0.18)',
            }}>
              <img
                src="/images/about-main.jpg"
                alt="Comunidade IRV"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={e => {
                  e.target.style.display = 'none';
                  e.target.parentNode.style.background = 'linear-gradient(135deg, #F26522, #E8A838)';
                  e.target.parentNode.innerHTML = `
                    <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;">
                      <img src="/images/logo.png" style="width:140px;border-radius:12px;margin-bottom:16px" />
                      <div style="font-family:Playfair Display,serif;font-size:28px;font-weight:700;text-align:center;padding:0 24px">Instituto Restaurar Vidas</div>
                    </div>`;
                }}
              />
            </div>

            {/* Floating card */}
            <div style={{
              position: 'absolute',
              bottom: -24,
              right: -32,
              background: '#1A1A1A',
              borderRadius: 16,
              padding: '20px 24px',
              boxShadow: '0 16px 48px rgba(0,0,0,0.3)',
              minWidth: 200,
            }} className="floating-card">
              <div style={{ color: '#E8A838', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'Inter', fontWeight: 600, marginBottom: 8 }}>
                Nossa missão
              </div>
              <div style={{ color: '#fff', fontFamily: 'Playfair Display, serif', fontSize: 15, lineHeight: 1.5, fontStyle: 'italic' }}>
                "Restaurar vidas por meio de oportunidades que gerem crescimento pessoal, social e econômico."
              </div>
            </div>

            {/* Orange accent shape */}
            <div style={{
              position: 'absolute',
              top: -16,
              left: -16,
              width: 80,
              height: 80,
              borderRadius: 16,
              background: 'linear-gradient(135deg, #F26522, #E8A838)',
              opacity: 0.3,
              zIndex: -1,
            }} />
          </div>

          {/* Right: text */}
          <div ref={ref} style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateX(0)' : 'translateX(50px)',
            transition: 'all 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
          }}>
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
            }}>
              Quem Somos
            </div>

            <h2 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(32px, 4vw, 52px)',
              fontWeight: 800,
              color: '#1A1A1A',
              lineHeight: 1.15,
              marginBottom: 24,
            }}>
              Uma história de fé,<br />
              <span style={{ color: '#F26522' }}>luta e esperança</span>
            </h2>

            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 16,
              color: '#555',
              lineHeight: 1.8,
              marginBottom: 20,
            }}>
              Fundado em <strong style={{ color: '#1A1A1A' }}>06 de maio de 2020</strong>, o Instituto Restaurar Vidas nasceu na comunidade do Pici, no bairro Parque Universitário, em Fortaleza – CE. Nossa missão é acolher e promover o desenvolvimento humano de crianças, adolescentes, jovens, adultos e idosos que enfrentam desafios físicos, emocionais e sociais.
            </p>
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 16,
              color: '#555',
              lineHeight: 1.8,
              marginBottom: 40,
            }}>
              Atuamos nas áreas de <strong style={{ color: '#1A1A1A' }}>cultura, esporte, educação, lazer, qualificação profissional, geração de renda, assistência social e segurança alimentar</strong> — construindo uma sociedade mais justa, solidária e participativa.
            </p>

            {/* Values grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 16,
            }}>
              {values.map((v, i) => (
                <div key={v.title} style={{
                  background: '#FAF7F2',
                  borderRadius: 12,
                  padding: '16px 20px',
                  borderLeft: '3px solid #F26522',
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(20px)',
                  transition: `all 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${0.4 + i * 0.1}s`,
                }}>
                  <div style={{ fontSize: 24, marginBottom: 6 }}>{v.icon}</div>
                  <div style={{ fontFamily: 'Inter', fontWeight: 700, fontSize: 14, color: '#1A1A1A', marginBottom: 4 }}>{v.title}</div>
                  <div style={{ fontFamily: 'Inter', fontSize: 13, color: '#777', lineHeight: 1.5 }}>{v.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .floating-card {
          cursor: pointer;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .floating-card:hover {
          transform: translateY(-12px);
        }
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
        @media (max-width: 600px) {
          #quem-somos { padding: 80px 24px !important; }
        }
      `}</style>
    </section>
  );
};

export default About;
