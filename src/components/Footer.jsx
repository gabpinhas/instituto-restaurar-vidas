import React from 'react';

const Footer = () => {
  const links = [
    { label: 'Quem Somos', href: '#quem-somos' },
    { label: 'Projetos', href: '#projetos' },
    { label: 'Impacto', href: '#impacto' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Doe Agora', href: '#doe' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <footer style={{
      background: '#111',
      padding: '60px 48px 32px',
      borderTop: '1px solid rgba(242,101,34,0.15)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Top row */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 48,
          marginBottom: 48,
          flexWrap: 'wrap',
        }}>
          {/* Brand */}
          <div style={{ maxWidth: 360 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <img
                src="/images/logo.png"
                alt="Instituto Restaurar Vidas"
                style={{
                  width: 52,
                  height: 52,
                  objectFit: 'contain',
                  mixBlendMode: 'screen',
                  filter: 'brightness(1.1)',
                }}
              />
              <div>
                <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: 14, color: 'rgba(255,255,255,0.8)', lineHeight: 1.2 }}>Instituto</div>
                <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 800, fontSize: 16, background: 'linear-gradient(90deg, #F26522, #E8A838)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1.2 }}>Restaurar Vidas</div>
              </div>
            </div>
            <p style={{ fontFamily: 'Inter', fontSize: 14, color: 'rgba(255,255,255,0.45)', lineHeight: 1.7 }}>
              Fundado em 06 de maio de 2020, na comunidade do Pici, Fortaleza – CE. Transformando vidas por meio de cultura, educação, esporte e solidariedade.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Inter', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 20 }}>Navegação</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {links.map(l => (
                <a key={l.href} href={l.href} style={{
                  color: 'rgba(255,255,255,0.6)',
                  fontFamily: 'Inter',
                  fontSize: 14,
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.target.style.color = '#F26522'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Inter', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 20 }}>Contato</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <a href="tel:85999404443" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Inter', fontSize: 14, transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#F26522'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
              >(85) 99940-4443</a>
              <a href="https://instagram.com/int.restaurarvidas" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Inter', fontSize: 14, transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#F26522'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
              >@int.restaurarvidas</a>
              <div style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Inter', fontSize: 14 }}>
                Rua Cláudio Manoel, 477<br />Pici – Fortaleza, CE
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginBottom: 24 }} />

        {/* Bottom row */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}>
          <p style={{ fontFamily: 'Inter', fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>
            © {new Date().getFullYear()} Instituto Restaurar Vidas — CNPJ: 61.558.570/0001-96
          </p>
          <p style={{ fontFamily: 'Inter', fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>
            Feito com ❤️ para a comunidade do Pici
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
