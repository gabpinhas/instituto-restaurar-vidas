import React, { useState } from 'react';
import useInView from '../hooks/useInView';

const projects = [
  {
    id: 'aprender',
    icon: '📚',
    color: '#3B82F6',
    colorLight: 'rgba(59,130,246,0.1)',
    title: 'Aprender para Transformar',
    tag: 'Educação',
    tagline: '"Porque aprender não tem idade e transformar vidas não tem limites."',
    desc: 'Promove a educação, alfabetização e desenvolvimento pessoal de adultos e idosos, contribuindo para a inclusão social, fortalecimento da cidadania, autonomia e melhoria da qualidade de vida.',
    beneficiarios: 'Adultos e Idosos',
  },
  {
    id: 'sementes',
    icon: '🌱',
    color: '#10B981',
    colorLight: 'rgba(16,185,129,0.1)',
    title: 'Sementes do Amanhã',
    tag: 'Infância',
    tagline: '"Cuidando hoje das crianças que transformarão o amanhã."',
    desc: 'Acompanhamento socioeducativo de crianças, contribuindo para seu desenvolvimento integral, fortalecimento de vínculos familiares e comunitários, garantia de direitos e ampliação de oportunidades.',
    beneficiarios: 'Crianças',
  },
  {
    id: 'ballet',
    icon: '🩰',
    color: '#EC4899',
    colorLight: 'rgba(236,72,153,0.1)',
    title: 'Ballet – Passos que Transformam',
    tag: 'Arte & Cultura',
    tagline: '"Cada passo é uma oportunidade de crescer, sonhar e transformar vidas."',
    desc: 'Desenvolve crianças por meio da prática do ballet, fortalecendo habilidades físicas, emocionais, sociais e culturais — incentivando disciplina, autoestima, criatividade e inclusão social.',
    beneficiarios: 'Crianças',
  },
  {
    id: 'restaurart',
    icon: '🎨',
    color: '#8B5CF6',
    colorLight: 'rgba(139,92,246,0.1)',
    title: 'RestaurArt',
    tag: 'Arte & Expressão',
    tagline: '"Transformando vidas através da arte, da criatividade e da esperança."',
    desc: 'Atividades artísticas e culturais estimulam criatividade, expressão, autoestima e inclusão social — contribuindo para a formação cidadã e o fortalecimento das potencialidades das crianças.',
    beneficiarios: 'Crianças',
  },
  {
    id: 'mesa',
    icon: '🍽️',
    color: '#F59E0B',
    colorLight: 'rgba(245,158,11,0.1)',
    title: 'Mesa de Todos',
    tag: 'Alimentação',
    tagline: '"Alimentando vidas, servindo dignidade e semeando esperança."',
    desc: 'Produz e distribui refeições de qualidade para famílias em situação de vulnerabilidade social na comunidade do Pici e regiões adjacentes, fortalecendo vínculos e promovendo solidariedade.',
    beneficiarios: 'Famílias Vulneráveis',
  },
  {
    id: 'saciar',
    icon: '🤲',
    color: '#EF4444',
    colorLight: 'rgba(239,68,68,0.1)',
    title: 'Saciar',
    tag: 'Segurança Alimentar',
    tagline: '"Alimentando vidas, restaurando esperanças."',
    desc: 'Promove segurança alimentar e nutricional por meio de distribuição de marmitas, cestas básicas e ações de apoio social — contribuindo para a redução da fome e a promoção da dignidade humana.',
    beneficiarios: 'Famílias & Indivíduos',
  },
  {
    id: 'reciclar',
    icon: '♻️',
    color: '#059669',
    colorLight: 'rgba(5,150,105,0.1)',
    title: 'Reciclar e Restaurar',
    tag: 'Meio Ambiente',
    tagline: '"Transformando materiais, fortalecendo vidas e construindo dignidade."',
    desc: 'Fortalece social e economicamente os recicladores do bairro Pici por meio de apoio, capacitação, inclusão social, geração de renda e valorização do trabalho ambiental.',
    beneficiarios: 'Recicladores',
  },
  {
    id: 'mulheres',
    icon: '🌸',
    color: '#F26522',
    colorLight: 'rgba(242,101,34,0.1)',
    title: 'Mulheres Florescer',
    tag: 'Empoderamento',
    tagline: '"Mulheres fortalecidas florescem, transformam vidas e inspiram gerações."',
    desc: 'Fortalece, valoriza e promove o desenvolvimento integral de mulheres em situação de vulnerabilidade social por meio de acolhimento, capacitação, empreendedorismo e geração de renda.',
    beneficiarios: 'Mulheres',
  },
];

const ProjectCard = ({ project, index, inView }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? project.colorLight : '#fff',
        borderRadius: 20,
        padding: '32px 28px',
        border: `1px solid ${hovered ? project.color + '40' : '#F0EAE0'}`,
        cursor: 'default',
        transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
        transform: inView ? (hovered ? 'translateY(-8px)' : 'translateY(0)') : 'translateY(40px)',
        opacity: inView ? 1 : 0,
        transitionDelay: `${index * 0.07}s`,
        boxShadow: hovered ? `0 24px 60px ${project.color}20` : '0 2px 16px rgba(0,0,0,0.06)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent on hover */}
      <div style={{
        position: 'absolute',
        top: -40, right: -40,
        width: 120, height: 120,
        borderRadius: '50%',
        background: project.color,
        opacity: hovered ? 0.06 : 0,
        transition: 'all 0.4s ease',
      }} />

      {/* Tag */}
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        background: project.colorLight,
        border: `1px solid ${project.color}40`,
        borderRadius: 100,
        padding: '4px 12px',
        fontSize: 11,
        fontWeight: 600,
        color: project.color,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        fontFamily: 'Inter',
        marginBottom: 20,
      }}>
        {project.tag}
      </div>

      {/* Icon */}
      <div style={{
        fontSize: 40,
        marginBottom: 16,
        transform: hovered ? 'scale(1.1) rotate(-5deg)' : 'scale(1)',
        transition: 'transform 0.3s ease',
        display: 'inline-block',
      }}>{project.icon}</div>

      {/* Title */}
      <h3 style={{
        fontFamily: 'Playfair Display, serif',
        fontSize: 20,
        fontWeight: 700,
        color: '#1A1A1A',
        lineHeight: 1.3,
        marginBottom: 12,
      }}>{project.title}</h3>

      {/* Description */}
      <p style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: 14,
        color: '#666',
        lineHeight: 1.7,
        marginBottom: 20,
      }}>{project.desc}</p>

      {/* Tagline */}
      <p style={{
        fontFamily: 'Playfair Display, serif',
        fontStyle: 'italic',
        fontSize: 13,
        color: project.color,
        lineHeight: 1.6,
        borderLeft: `3px solid ${project.color}`,
        paddingLeft: 12,
        marginBottom: 20,
      }}>{project.tagline}</p>

      {/* Beneficiaries */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 14px',
        background: '#FAF7F2',
        borderRadius: 100,
        fontSize: 12,
        fontFamily: 'Inter',
        color: '#555',
        fontWeight: 500,
        width: 'fit-content',
      }}>
        <span style={{ fontSize: 14 }}>👥</span>
        {project.beneficiarios}
      </div>
    </div>
  );
};

const Projects = () => {
  const [ref, inView] = useInView();
  const [gridRef, gridInView] = useInView();

  return (
    <section id="projetos" style={{
      padding: '120px 48px',
      background: '#FAF7F2',
      position: 'relative',
    }}>
      {/* Section header */}
      <div ref={ref} style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto 72px', opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)' }}>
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
          Nossos Projetos
        </div>
        <h2 style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: 'clamp(32px, 4vw, 52px)',
          fontWeight: 800,
          color: '#1A1A1A',
          lineHeight: 1.15,
          marginBottom: 20,
        }}>
          Ações que<br />
          <span style={{ color: '#F26522' }}>mudam histórias</span>
        </h2>
        <p style={{
          fontFamily: 'Inter',
          fontSize: 17,
          color: '#666',
          lineHeight: 1.7,
        }}>
          Oito frentes de atuação, uma missão: restaurar vidas e construir um futuro melhor para a comunidade do Pici.
        </p>
      </div>

      {/* Projects grid */}
      <div ref={gridRef} style={{
        maxWidth: 1200,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: 24,
      }}>
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} inView={gridInView} />
        ))}
      </div>

      <style>{`
        @media (max-width: 600px) {
          #projetos { padding: 80px 20px !important; }
        }
      `}</style>
    </section>
  );
};

export default Projects;
