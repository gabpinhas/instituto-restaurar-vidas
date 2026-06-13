import React, { useState } from 'react';
import useInView from '../hooks/useInView';

const galleryItems = [
  { src: '/images/gallery-1.jpg', alt: 'Palestra na comunidade', caption: 'Palestras & Projetos Sociais', category: 'Educação' },
  { src: '/images/gallery-2.jpg', alt: 'Equipe IRV', caption: 'Nossa equipe dedicada', category: 'Equipe' },
  { src: '/images/gallery-3.jpg', alt: 'Atividades com crianças', caption: 'Aprendizado e diversão', category: 'Sementes' },
  { src: '/images/gallery-4.jpg', alt: 'Arte e pintura', caption: 'RestaurArt em ação', category: 'Arte' },
  { src: '/images/gallery-5.jpg', alt: 'Desenho e colorir', caption: 'Criatividade sem limites', category: 'Arte' },
  { src: '/images/gallery-6.jpg', alt: 'Ballet infantil', caption: 'Passos que Transformam', category: 'Ballet' },
  { src: '/images/gallery-7.jpg', alt: 'Palestra para adultos', caption: 'Fortalecimento comunitário', category: 'Comunidade' },
  { src: '/images/gallery-8.jpg', alt: 'Crianças estudando', caption: 'Educação é transformação', category: 'Educação' },
  { src: '/images/gallery-9.jpg', alt: 'Refeições servidas', caption: 'Mesa de Todos', category: 'Alimentação' },
  { src: '/images/gallery-10.jpg', alt: 'Reunião comunitária', caption: 'Unidos pela comunidade', category: 'Comunidade' },
  { src: '/images/gallery-11.jpg', alt: 'Ballet apresentação', caption: 'Arte que emociona', category: 'Ballet' },
  { src: '/images/gallery-12.jpg', alt: 'Aula para adultos', caption: 'Aprender para Transformar', category: 'Educação' },
  { src: '/images/gallery-13.jpg', alt: 'Crianças lanchando', caption: 'Alimentação & carinho', category: 'Alimentação' },
  { src: '/images/gallery-14.jpg', alt: 'Fantoches artesanais', caption: 'Criatividade das crianças', category: 'Arte' },
];

// Photo placeholders with colors by category
const categoryColors = {
  'Educação': '#3B82F6',
  'Equipe': '#F26522',
  'Sementes': '#10B981',
  'Arte': '#8B5CF6',
  'Ballet': '#EC4899',
  'Comunidade': '#E8A838',
  'Alimentação': '#F59E0B',
};

const GalleryItem = ({ item, index, onClick }) => {
  const [loaded, setLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const color = categoryColors[item.category] || '#F26522';

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onClick(item)}
      style={{
        borderRadius: 16,
        overflow: 'hidden',
        cursor: 'pointer',
        position: 'relative',
        aspectRatio: '4/3',
        background: color + '20',
        boxShadow: hovered ? `0 20px 60px ${color}40` : '0 4px 20px rgba(0,0,0,0.1)',
        transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
        transform: hovered ? 'scale(1.03)' : 'scale(1)',
      }}
    >
      {/* Placeholder */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        background: `linear-gradient(135deg, ${color}20, ${color}40)`,
        opacity: loaded ? 0 : 1,
        transition: 'opacity 0.5s',
      }}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>
          {item.category === 'Ballet' ? '🩰' : item.category === 'Arte' ? '🎨' : item.category === 'Alimentação' ? '🍽️' : item.category === 'Equipe' ? '👥' : '📸'}
        </div>
        <div style={{ fontFamily: 'Inter', fontSize: 12, color: color, fontWeight: 600 }}>{item.category}</div>
      </div>

      <img
        src={item.src}
        alt={item.alt}
        onLoad={() => setLoaded(true)}
        onError={e => e.target.style.display = 'none'}
        style={{
          width: '100%', height: '100%',
          objectFit: 'cover',
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.5s ease',
        }}
      />

      {/* Overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)`,
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s ease',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '20px 16px',
      }}>
        <div style={{
          display: 'inline-block',
          background: color,
          color: '#fff',
          padding: '3px 10px',
          borderRadius: 100,
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          fontFamily: 'Inter',
          marginBottom: 8,
          width: 'fit-content',
        }}>{item.category}</div>
        <div style={{
          color: '#fff',
          fontFamily: 'Playfair Display, serif',
          fontSize: 16,
          fontWeight: 600,
          lineHeight: 1.3,
        }}>{item.caption}</div>
      </div>
    </div>
  );
};

const Gallery = () => {
  const [ref, inView] = useInView();
  const [lightbox, setLightbox] = useState(null);

  return (
    <section id="galeria" style={{
      padding: '120px 48px',
      background: '#fff',
    }}>
      {/* Header */}
      <div ref={ref} style={{
        textAlign: 'center',
        maxWidth: 700,
        margin: '0 auto 64px',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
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
        }}>Galeria de Memórias</div>
        <h2 style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: 'clamp(32px, 4vw, 52px)',
          fontWeight: 800,
          color: '#1A1A1A',
          lineHeight: 1.15,
          marginBottom: 16,
        }}>
          Registros de <span style={{ color: '#F26522' }}>transformação</span>
        </h2>
        <p style={{ fontFamily: 'Inter', fontSize: 17, color: '#666', lineHeight: 1.7 }}>
          Cada foto é uma história. Cada sorriso, uma vida restaurada.
        </p>
      </div>

      {/* Gallery grid */}
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: 20,
      }}>
        {galleryItems.map((item, i) => (
          <GalleryItem key={i} item={item} index={i} onClick={setLightbox} />
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.92)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            animation: 'fadeIn 0.3s ease',
          }}
        >
          <div onClick={e => e.stopPropagation()} style={{ maxWidth: '90vw', maxHeight: '85vh', position: 'relative' }}>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              style={{
                maxWidth: '80vw',
                maxHeight: '75vh',
                borderRadius: 16,
                objectFit: 'contain',
                boxShadow: '0 40px 100px rgba(0,0,0,0.5)',
              }}
              onError={e => {
                e.target.style.display = 'none';
                e.target.parentNode.style.background = '#333';
                e.target.parentNode.style.width = '400px';
                e.target.parentNode.style.height = '300px';
                e.target.parentNode.style.display = 'flex';
                e.target.parentNode.style.alignItems = 'center';
                e.target.parentNode.style.justifyContent = 'center';
                e.target.parentNode.style.borderRadius = '16px';
              }}
            />
            <div style={{ textAlign: 'center', marginTop: 16, color: '#fff' }}>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, fontWeight: 600, marginBottom: 4 }}>{lightbox.caption}</div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter', fontSize: 13 }}>{lightbox.category}</div>
            </div>
            <button
              onClick={() => setLightbox(null)}
              style={{
                position: 'absolute', top: -16, right: -16,
                width: 40, height: 40,
                background: '#F26522',
                border: 'none',
                borderRadius: '50%',
                color: '#fff',
                fontSize: 20,
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(242,101,34,0.5)',
              }}
            >✕</button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 600px) {
          #galeria { padding: 80px 16px !important; }
        }
      `}</style>
    </section>
  );
};

export default Gallery;
