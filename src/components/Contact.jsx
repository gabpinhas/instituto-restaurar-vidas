import React from 'react';
import useInView from '../hooks/useInView';

const Contact = () => {
  const [ref, inView] = useInView();

  const contacts = [
    {
      icon: '📍',
      title: 'Endereço',
      line1: 'Rua Cláudio Manoel, 477 – Pici',
      line2: 'Fortaleza – CE',
      link: 'https://maps.google.com/?q=Rua+Cl%C3%A1udio+Manoel+477+Pici+Fortaleza',
      linkText: 'Ver no mapa →',
    },
    {
      icon: '📞',
      title: 'Telefone',
      line1: '(85) 99940-4443',
      line2: 'WhatsApp disponível',
      link: 'https://wa.me/5585999404443',
      linkText: 'Chamar no WhatsApp →',
    },
    {
      icon: '📸',
      title: 'Instagram',
      line1: '@int.restaurarvidas',
      line2: 'Acompanhe nossas novidades',
      link: 'https://instagram.com/int.restaurarvidas',
      linkText: 'Seguir no Instagram →',
    },
  ];

  return (
    <section id="contato" style={{
      padding: '120px 48px',
      background: '#1A1A1A',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `radial-gradient(circle at 10% 50%, rgba(242,101,34,0.12) 0%, transparent 50%),
                          radial-gradient(circle at 90% 50%, rgba(232,168,56,0.08) 0%, transparent 50%)`,
        pointerEvents: 'none',
      }} />

      <div ref={ref} style={{
        maxWidth: 1100,
        margin: '0 auto',
        position: 'relative',
        zIndex: 2,
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(40px)',
        transition: 'all 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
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
          }}>Contato</div>
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(32px, 4vw, 52px)',
            fontWeight: 800,
            color: '#fff',
            lineHeight: 1.15,
            marginBottom: 16,
          }}>
            Fale com a <span style={{ color: '#F26522' }}>gente</span>
          </h2>
          <p style={{
            fontFamily: 'Inter',
            fontSize: 17,
            color: 'rgba(255,255,255,0.6)',
            maxWidth: 500,
            margin: '0 auto',
            lineHeight: 1.7,
          }}>
            Quer apoiar, colaborar, ou simplesmente saber mais? Entre em contato — adoramos novas amizades.
          </p>
        </div>

        {/* Contact cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 24,
          marginBottom: 64,
        }} className="contact-grid">
          {contacts.map((c, i) => (
            <div key={c.title} style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 20,
              padding: '36px 28px',
              transition: 'all 0.4s ease',
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(30px)',
              transitionDelay: `${i * 0.15}s`,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(242,101,34,0.08)';
              e.currentTarget.style.borderColor = 'rgba(242,101,34,0.3)';
              e.currentTarget.style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              <div style={{
                width: 56, height: 56,
                background: 'rgba(242,101,34,0.15)',
                borderRadius: 14,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 26,
                marginBottom: 20,
                border: '1px solid rgba(242,101,34,0.3)',
              }}>{c.icon}</div>
              <div style={{ color: '#E8A838', fontFamily: 'Inter', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 12 }}>{c.title}</div>
              <div style={{ color: '#fff', fontFamily: 'Inter', fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{c.line1}</div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter', fontSize: 13, marginBottom: 20 }}>{c.line2}</div>
              <a href={c.link} target="_blank" rel="noopener noreferrer" style={{
                color: '#F26522',
                fontFamily: 'Inter',
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: '0.04em',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.target.style.color = '#E8A838'}
              onMouseLeave={e => e.target.style.color = '#F26522'}
              >
                {c.linkText}
              </a>
            </div>
          ))}
        </div>

        {/* Bottom strip */}
        <div style={{
          textAlign: 'center',
          padding: '48px',
          background: 'linear-gradient(135deg, rgba(242,101,34,0.1), rgba(232,168,56,0.05))',
          borderRadius: 24,
          border: '1px solid rgba(242,101,34,0.2)',
        }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🤲</div>
          <h3 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 28,
            fontWeight: 700,
            color: '#fff',
            marginBottom: 12,
          }}>
            Venha nos conhecer!
          </h3>
          <p style={{
            fontFamily: 'Inter',
            fontSize: 16,
            color: 'rgba(255,255,255,0.6)',
            maxWidth: 500,
            margin: '0 auto 28px',
            lineHeight: 1.7,
          }}>
            Nossa porta está sempre aberta para quem quiser conhecer, voluntariar ou simplesmente participar da nossa comunidade.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://wa.me/5585999404443" target="_blank" rel="noopener noreferrer" style={{
              background: '#25D366',
              color: '#fff',
              padding: '14px 32px',
              borderRadius: 100,
              fontFamily: 'Inter',
              fontWeight: 700,
              fontSize: 14,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 24px rgba(37,211,102,0.3)',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(37,211,102,0.4)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(37,211,102,0.3)'; }}
            >
              💬 WhatsApp
            </a>
            <a href="https://instagram.com/int.restaurarvidas" target="_blank" rel="noopener noreferrer" style={{
              background: 'linear-gradient(135deg, #833AB4, #FD1D1D, #FCAF45)',
              color: '#fff',
              padding: '14px 32px',
              borderRadius: 100,
              fontFamily: 'Inter',
              fontWeight: 700,
              fontSize: 14,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 24px rgba(131,58,180,0.3)',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; }}
            >
              📸 Instagram
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          #contato { padding: 80px 24px !important; }
        }
      `}</style>
    </section>
  );
};

export default Contact;
