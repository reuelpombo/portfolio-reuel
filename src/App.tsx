import React, { useState, useEffect } from 'react';

/**
 * Portfólio Interativo - Reuel Pombo
 * Estudante do Curso Técnico em Desenvolvimento de Software
 * Estética: Antiga + Tecnológica (Roxo Profundo #230059, Verde Fluorescente #B4FF00, Branco #FFFFFF)
 */

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tags: string[];
  repoUrl: string;
  demoUrl: string;
  highlight: boolean;
}

interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  badge: string;
  type: 'mural' | 'certificado';
}

const GITHUB_PROFILE = 'https://github.com/reuelpombo';
const LINKEDIN_POST = 'https://www.linkedin.com/feed/update/urn:li:activity:7529195962494418945/';

// Dados de Projetos Reais e Destaques
const PROJECTS_DATA: Project[] = [
  {
    id: 1,
    title: 'TECH + SAÚDE SOLUTION',
    category: '🥉 3º Lugar • Hackathon Tech + Saúde',
    description:
      'Solução desenvolvida durante a maratona de mais de 30 horas do Hackathon Tech + Saúde pela Equipe Dourada, focada em resolver um problema real da área da saúde com tecnologia acessível.',
    tags: ['Hackathon', 'Inovação em Saúde', 'Equipe Dourada', 'Resolução de Problemas'],
    repoUrl: GITHUB_PROFILE,
    demoUrl: LINKEDIN_POST,
    highlight: true,
  },
  {
    id: 2,
    title: 'PROJETO UC4261M',
    category: 'Repositório GitHub • Curso Técnico',
    description:
      'Repositório oficial da Unidade Curricular (UC4261M) do Curso Técnico em Desenvolvimento de Software, reunindo atividades práticas, estruturação de código e versionamento com Git.',
    tags: ['Git', 'GitHub', 'Desenvolvimento de Software', 'UC4261M'],
    repoUrl: 'https://github.com/reuelpombo/UC4261M',
    demoUrl: 'https://github.com/reuelpombo/UC4261M',
    highlight: false,
  },
  {
    id: 3,
    title: 'PORTFÓLIO INTERATIVO',
    category: 'Front-End & GitHub Pages',
    description:
      'Landing page pessoal desenvolvida em React, TypeScript e Tailwind CSS com estética Clássica + Tecnológica, mural de conquistas e visualização de certificados.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'GitHub Pages'],
    repoUrl: GITHUB_PROFILE,
    demoUrl: GITHUB_PROFILE,
    highlight: false,
  },
];

// Mural e Certificados (Arquivos em public/images/)
const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'medalha',
    title: 'Medalha 3º Lugar — Equipe Dourada',
    subtitle: 'Conquista oficial no Hackathon Tech + Saúde • Senac São Leopoldo',
    src: 'images/medalha.png',
    badge: '🥉 PÓDIO • 3º LUGAR',
    type: 'mural',
  },
  {
    id: 'cert-3-lugar',
    title: 'Certificado de 3º Lugar — Hackathon Tech + Saúde',
    subtitle: 'Reconhecimento pela solução de Pré-Incubação desenvolvida pela Equipe Dourada',
    src: 'images/certificado.jpeg',
    badge: 'CERTIFICADO • 3º LUGAR',
    type: 'certificado',
  },
  {
    id: 'cert-participacao',
    title: 'Certificado de Participação — Hackathon Tech + Saúde',
    subtitle: 'Carga horária de 40 horas de imersão e desenvolvimento na área da saúde',
    src: 'images/certificado1.jpeg',
    badge: 'CERTIFICADO • 40H',
    type: 'certificado',
  },
  {
    id: 'cert-3',
    title: 'Certificado de Formação Complementar',
    subtitle: 'Certificação oficial adicionada ao portfólio de Desenvolvimento de Software',
    src: 'images/certificado3.png',
    badge: 'CERTIFICADO',
    type: 'certificado',
  },
];

const SKILLS_DATA = [
  { name: 'HTML5 & Semântica', level: 92, category: 'Front-End' },
  { name: 'CSS3 & Tailwind / Responsividade', level: 88, category: 'Estilização' },
  { name: 'JavaScript (ES6+) & TypeScript', level: 84, category: 'Linguagem' },
  { name: 'React & Componentização', level: 82, category: 'Framework' },
  { name: 'Lógica de Programação & Algoritmos', level: 90, category: 'Fundamentos' },
  { name: 'Git, GitHub & Trabalho em Equipe', level: 88, category: 'DevOps & Soft Skills' },
];

// Arte SVG Exclusiva: Busto Clássico com Visor VR Verde Fluorescente
const ClassicalTechBust = () => (
  <div className="relative w-full h-full flex items-end justify-center select-none pointer-events-none">
    <div
      className="absolute w-[340px] h-[340px] md:w-[460px] md:h-[460px] rounded-full blur-[95px] opacity-40"
      style={{
        background: 'radial-gradient(circle, #B4FF00 0%, #581C87 60%, transparent 100%)',
        top: '14%',
      }}
    />

    <svg
      viewBox="0 0 500 580"
      className="w-full max-w-[440px] md:max-w-[500px] h-auto drop-shadow-[0_25px_45px_rgba(0,0,0,0.75)] z-10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="marbleLight" x1="120" y1="60" x2="380" y2="540" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#E2E8F0" />
          <stop offset="78%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>

        <linearGradient id="marbleShadow" x1="200" y1="150" x2="350" y2="550" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#CBD5E1" />
          <stop offset="65%" stopColor="#64748B" />
          <stop offset="100%" stopColor="#2E1065" />
        </linearGradient>

        <linearGradient id="visorFrame" x1="155" y1="200" x2="365" y2="265" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#09090B" />
          <stop offset="50%" stopColor="#27272A" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>

        <linearGradient id="neonBeam" x1="0" y1="232" x2="500" y2="232" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B4FF00" stopOpacity="0" />
          <stop offset="25%" stopColor="#B4FF00" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="75%" stopColor="#B4FF00" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#B4FF00" stopOpacity="0" />
        </linearGradient>

        <filter id="neonGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle cx="265" cy="245" r="195" stroke="#B4FF00" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="6 6" />
      <circle cx="265" cy="245" r="165" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1" />

      <path
        d="M145 560 C140 500, 165 465, 205 445 L210 385 L310 385 L318 445 C362 465, 385 505, 378 560 Z"
        fill="url(#marbleLight)"
      />
      <path
        d="M260 385 L310 385 L318 445 C362 465, 385 505, 378 560 L265 560 Z"
        fill="url(#marbleShadow)"
        opacity="0.55"
      />

      <path
        d="M188 210 C182 275, 192 340, 226 376 C244 395, 276 396, 296 376 C332 340, 342 275, 336 210 C330 145, 295 120, 260 120 C225 120, 194 145, 188 210 Z"
        fill="url(#marbleLight)"
      />

      <path
        d="M258 235 L246 292 L266 296"
        stroke="#64748B"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M236 324 C248 320, 260 322, 268 320 C276 322, 286 320, 296 324"
        stroke="#475569"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M244 334 C256 340, 276 340, 288 334"
        stroke="#64748B"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <g fill="url(#marbleLight)">
        <circle cx="185" cy="175" r="28" />
        <circle cx="205" cy="135" r="32" />
        <circle cx="242" cy="112" r="35" />
        <circle cx="285" cy="115" r="33" />
        <circle cx="322" cy="140" r="30" />
        <circle cx="342" cy="178" r="26" />
        <circle cx="225" cy="155" r="26" />
        <circle cx="268" cy="148" r="28" />
        <circle cx="305" cy="162" r="25" />
        <circle cx="174" cy="212" r="22" />
      </g>

      <path
        d="M198 135 C208 122, 224 126, 222 140 M242 105 C258 98, 270 112, 260 125 M288 112 C304 108, 314 124, 302 135 M178 175 C188 164, 202 170, 196 184"
        stroke="#94A3B8"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <rect x="164" y="204" width="24" height="58" rx="10" fill="#18181B" stroke="#B4FF00" strokeWidth="1.5" />
      <circle cx="176" cy="233" r="7" fill="#27272A" stroke="#B4FF00" strokeWidth="1.5" />

      <rect
        x="178"
        y="206"
        width="174"
        height="52"
        rx="14"
        fill="url(#visorFrame)"
        stroke="#3F3F46"
        strokeWidth="2"
      />

      <rect x="186" y="214" width="158" height="36" rx="9" fill="#052E16" />

      <rect
        x="192"
        y="227"
        width="146"
        height="9"
        rx="4.5"
        fill="#B4FF00"
        filter="url(#neonGlow)"
      />
      <rect x="200" y="230" width="130" height="3" rx="1.5" fill="#FFFFFF" />

      <line
        x1="15"
        y1="232"
        x2="485"
        y2="232"
        stroke="url(#neonBeam)"
        strokeWidth="3"
        filter="url(#neonGlow)"
      />
      <circle cx="212" cy="232" r="14" fill="#B4FF00" fillOpacity="0.35" filter="url(#neonGlow)" />
    </svg>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'sobre' | 'projetos' | 'certificados' | 'skills'>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const medalhaItem = GALLERY_ITEMS.find((item) => item.type === 'mural');
  const certificates = GALLERY_ITEMS.filter((item) => item.type === 'certificado');

  return (
    <div className="min-h-screen w-full bg-[#230059] text-white relative overflow-x-hidden flex flex-col justify-between selection:bg-[#B4FF00] selection:text-[#230059]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Caveat:wght@700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .font-display-impact {
          font-family: 'Anton', sans-serif;
          letter-spacing: 0.02em;
        }
        .font-script-accent {
          font-family: 'Caveat', cursive;
        }
        .font-body-clean {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float-slow {
          animation: floatSlow 6s ease-in-out infinite;
        }

        .bg-cyber-purple {
          background: radial-gradient(circle at 72% 45%, #3B0764 0%, #230059 48%, #130033 100%);
        }

        .grid-overlay {
          background-size: 56px 56px;
          background-image: 
            linear-gradient(to right, rgba(180, 255, 0, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(180, 255, 0, 0.04) 1px, transparent 1px);
        }
      `}</style>

      {/* Camadas de Fundo */}
      <div className="fixed inset-0 bg-cyber-purple pointer-events-none z-0" />
      <div className="fixed inset-0 grid-overlay pointer-events-none z-0" />

      {/* Partículas Decorativas */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <span className="absolute top-[18%] left-[12%] w-1.5 h-1.5 rounded-full bg-[#B4FF00]/50 animate-pulse" />
        <span className="absolute top-[65%] left-[8%] w-1 h-1 rounded-full bg-white/40" />
        <span className="absolute top-[28%] right-[14%] w-2 h-2 rounded-full bg-[#B4FF00]/40 animate-ping" />
        <span className="absolute bottom-[22%] right-[35%] w-1.5 h-1.5 rounded-full bg-white/30" />
      </div>

      {/* NAVBAR SUPERIOR */}
      <header className="relative z-30 w-full max-w-[1380px] mx-auto px-6 md:px-12 pt-7 pb-4 flex flex-wrap items-center justify-between gap-4 font-body-clean">
        <div className="flex items-center gap-6 md:gap-12">
          <button
            onClick={() => setActiveTab('home')}
            className="group flex items-center gap-3 focus:outline-none cursor-pointer"
            title="Voltar ao início"
          >
            <div className="w-11 h-11 rounded-lg bg-[#16003B] border-2 border-[#B4FF00] flex items-center justify-center shadow-[0_0_15px_rgba(180,255,0,0.35)] group-hover:bg-[#B4FF00] transition-all duration-300">
              <span className="font-display-impact text-xl text-[#B4FF00] group-hover:text-[#230059] tracking-wider transition-colors">
                RP
              </span>
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-[11px] font-bold tracking-[0.25em] text-[#B4FF00] uppercase">
                DEV.SOFT
              </span>
              <span className="text-[10px] text-white/60 tracking-widest uppercase">
                🥉 3º Hackathon
              </span>
            </div>
          </button>

          <nav className="flex flex-wrap items-center gap-4 sm:gap-7 md:gap-9">
            {[
              { id: 'home', label: 'HOME' },
              { id: 'sobre', label: 'SOBRE & MEDALHA' },
              { id: 'certificados', label: 'CERTIFICADOS' },
              { id: 'projetos', label: 'PROJETOS' },
              { id: 'skills', label: 'SKILLS' },
            ].map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as typeof activeTab)}
                  className={`relative py-1 text-xs md:text-[13px] font-bold tracking-[0.18em] transition-colors duration-200 cursor-pointer ${
                    isActive ? 'text-[#B4FF00]' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-[#B4FF00] shadow-[0_0_8px_#B4FF00]" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Ícones Sociais Reais (Sempre visíveis em qualquer tamanho de tela) */}
        <div className="flex items-center gap-3 text-white/90">
          <a
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Perfil GitHub de Reuel Pombo"
            title="Abrir meu perfil no GitHub (github.com/reuelpombo)"
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#16003B] border border-white/15 hover:border-[#B4FF00] text-white hover:text-[#B4FF00] hover:shadow-[0_0_15px_rgba(180,255,0,0.35)] hover:scale-105 transition-all duration-200 cursor-pointer"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            <span className="hidden sm:inline text-xs font-bold tracking-wider">@reuelpombo</span>
          </a>

          <a
            href={LINKEDIN_POST}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Reuel Pombo"
            title="Abrir minha publicação no LinkedIn"
            className="p-2 rounded-lg bg-[#16003B] border border-white/15 hover:border-[#B4FF00] text-white hover:text-[#B4FF00] hover:shadow-[0_0_15px_rgba(180,255,0,0.35)] hover:scale-105 transition-all duration-200 cursor-pointer"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </a>
        </div>
      </header>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="relative z-20 flex-1 w-full max-w-[1380px] mx-auto px-6 md:px-12 flex items-center py-6">
        {/* ABA 1: HOME */}
        {activeTab === 'home' && (
          <div
            className={`w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-all duration-700 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="lg:col-span-7 flex flex-col items-start text-left z-20 pt-2 lg:pt-0">
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 bg-[#B4FF00] text-[#230059] font-body-clean font-extrabold text-xs tracking-[0.2em] uppercase">
                <span className="w-2 h-2 bg-[#230059] rounded-full animate-ping" />
                PORTFÓLIO • 🥉 3º LUGAR HACKATHON TECH + SAÚDE
              </div>

              <div className="relative mb-6 select-none">
                <h1 className="font-display-impact text-6xl sm:text-7xl md:text-8xl xl:text-[106px] leading-[0.9] text-white tracking-tight uppercase drop-shadow-[0_6px_24px_rgba(0,0,0,0.5)]">
                  REUEL <span className="text-white">POMBO</span>
                </h1>

                <p className="font-script-accent text-2xl sm:text-3xl md:text-4xl lg:text-[40px] text-[#B4FF00] leading-tight -mt-2 sm:-mt-3 md:-mt-4 ml-1 sm:ml-2 -rotate-2 drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
                  Estudante do Curso Técnico em Desenvolvimento de Software
                </p>
              </div>

              <p className="font-body-clean text-white/85 text-sm sm:text-base md:text-[16px] leading-relaxed max-w-[580px] mb-8 font-normal">
                Unindo os fundamentos sólidos da engenharia de software com interfaces modernas e funcionais.
                Medalhista de <strong className="text-[#B4FF00]">3º Lugar no Hackathon Tech + Saúde</strong> com a Equipe Dourada,
                transformando desafios reais em soluções tecnológicas.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10 font-body-clean">
                <button
                  onClick={() => setActiveTab('sobre')}
                  className="px-7 py-3.5 bg-[#B4FF00] text-[#230059] font-extrabold text-xs md:text-sm tracking-[0.16em] uppercase hover:bg-white hover:shadow-[0_0_25px_rgba(180,255,0,0.65)] transition-all duration-300 cursor-pointer"
                >
                  CONHECER MINHA HISTÓRIA
                </button>

                <button
                  onClick={() => setActiveTab('certificados')}
                  className="px-7 py-3.5 bg-transparent border-2 border-[#B4FF00] text-[#B4FF00] font-bold text-xs md:text-sm tracking-[0.16em] uppercase hover:bg-[#B4FF00]/15 transition-all duration-300 cursor-pointer"
                >
                  VER CERTIFICADOS
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2 border-t border-white/15 w-full max-w-[480px] font-body-clean">
                <span className="text-[11px] font-semibold tracking-[0.2em] text-white/50 uppercase">
                  STACK:
                </span>
                <div className="flex items-center gap-3 text-xs font-bold tracking-wider text-white/85">
                  <span className="px-2.5 py-1 bg-white/5 border border-white/15 rounded text-[#B4FF00]">HTML5</span>
                  <span className="px-2.5 py-1 bg-white/5 border border-white/15 rounded text-white">CSS3</span>
                  <span className="px-2.5 py-1 bg-white/5 border border-white/15 rounded text-[#B4FF00]">REACT</span>
                  <span className="px-2.5 py-1 bg-white/5 border border-white/15 rounded text-white">JS / TS</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center relative animate-float-slow">
              <ClassicalTechBust />
            </div>
          </div>
        )}

        {/* ABA 2: SOBRE MIM + MEDALHA EM DESTAQUE */}
        {activeTab === 'sobre' && (
          <div className="w-full max-w-6xl mx-auto py-4 font-body-clean animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 bg-[#17003D]/90 border border-[#B4FF00]/40 p-7 md:p-9 rounded-2xl backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-block px-3 py-1 bg-[#B4FF00] text-[#230059] font-extrabold text-xs tracking-[0.2em] uppercase">
                      SOBRE MIM
                    </span>
                    <span className="text-xs font-bold tracking-widest text-[#B4FF00] uppercase">
                      EQUIPE DOURADA • +30H DE IMERSÃO
                    </span>
                  </div>

                  <h2 className="font-display-impact text-4xl md:text-5xl text-white mb-2 uppercase">
                    REUEL POMBO
                  </h2>
                  <p className="font-script-accent text-2xl md:text-3xl text-[#B4FF00] mb-6">
                    Estudante do Curso Técnico em Desenvolvimento de Software
                  </p>

                  <div className="relative bg-[#230059]/90 border-l-4 border-[#B4FF00] p-5 md:p-6 rounded-r-xl mb-6 shadow-inner">
                    <p className="text-white text-sm md:text-base leading-relaxed italic">
                      "Nossa equipe Dourada ficou em 🥉3º Lugar no Hackathon Tech + Saúde. Encontremos uma solução real para um problema real, estou muito feliz com os 2 dias de intenso aprendizado, certamente vou levar os conhecimentos adquiridos no Hackathon para minha vida profissional. Foram mais de 30 horas acordado solucionando problemas da área da saúde. Agradeço a todos envolvidos."
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <div>
                    <p className="text-xs font-bold tracking-widest text-[#B4FF00] uppercase">
                      COMPROVAÇÃO & REDES
                    </p>
                    <p className="text-xs text-white/80 mt-0.5">
                      Veja os certificados oficiais ou acesse a publicação no LinkedIn.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5 shrink-0">
                    <a
                      href={LINKEDIN_POST}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 border border-[#B4FF00] text-[#B4FF00] font-bold text-xs tracking-wider uppercase rounded hover:bg-[#B4FF00]/15 transition-colors"
                    >
                      POST LINKEDIN ↗
                    </a>
                    <button
                      onClick={() => setActiveTab('certificados')}
                      className="px-4 py-2.5 bg-[#B4FF00] text-[#230059] font-extrabold text-xs tracking-wider uppercase rounded hover:bg-white transition-colors cursor-pointer"
                    >
                      CERTIFICADOS →
                    </button>
                  </div>
                </div>
              </div>

              {medalhaItem && (
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display-impact text-2xl md:text-3xl text-white tracking-wide uppercase">
                      CONQUISTA <span className="text-[#B4FF00]">OFICIAL</span>
                    </h3>
                    <span className="text-[11px] text-white/60 uppercase tracking-wider">
                      Clique para ampliar
                    </span>
                  </div>

                  <div
                    onClick={() => setLightboxItem(medalhaItem)}
                    className="group flex-1 bg-[#17003D]/95 border-2 border-[#B4FF00]/40 hover:border-[#B4FF00] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 shadow-[0_15px_35px_rgba(0,0,0,0.5)] flex flex-col justify-between"
                  >
                    <div className="relative h-72 sm:h-80 w-full bg-[#120030] overflow-hidden">
                      <img
                        src={medalhaItem.src}
                        alt={medalhaItem.title}
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src =
                            'https://placehold.co/600x450/17003D/B4FF00?text=Adicione+' +
                            encodeURIComponent(medalhaItem.src);
                        }}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 bg-[#230059]/95 border border-[#B4FF00] text-[#B4FF00] text-[10px] font-extrabold tracking-widest uppercase rounded shadow">
                        {medalhaItem.badge}
                      </span>
                    </div>
                    <div className="p-5 flex items-center justify-between gap-3 bg-[#140036]">
                      <div>
                        <h4 className="font-bold text-white text-base md:text-lg group-hover:text-[#B4FF00] transition-colors">
                          {medalhaItem.title}
                        </h4>
                        <p className="text-xs text-white/70 mt-0.5">{medalhaItem.subtitle}</p>
                      </div>
                      <span className="px-3 py-1.5 border border-[#B4FF00] text-[#B4FF00] group-hover:bg-[#B4FF00] group-hover:text-[#230059] text-xs font-bold uppercase tracking-wider rounded transition-colors shrink-0">
                        Ampliar +
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ABA 3: CERTIFICADOS DO HACKATHON */}
        {activeTab === 'certificados' && (
          <div className="w-full max-w-6xl mx-auto py-4 font-body-clean">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div>
                <span className="text-xs font-bold tracking-[0.25em] text-[#B4FF00] uppercase">
                  VALIDAÇÃO & RECONHECIMENTO
                </span>
                <h2 className="font-display-impact text-4xl md:text-5xl text-white uppercase mt-1">
                  CERTIFICADOS <span className="text-[#B4FF00]">HACKATHON TECH + SAÚDE</span>
                </h2>
              </div>
              <p className="text-white/70 text-xs md:text-sm max-w-md">
                Clique sobre qualquer certificado para abrir em alta resolução e conferir os registros oficiais da Equipe Dourada.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  onClick={() => setLightboxItem(cert)}
                  className="group bg-[#17003D]/95 border-2 border-white/15 hover:border-[#B4FF00] rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-[0_15px_35px_rgba(0,0,0,0.45)] cursor-pointer"
                >
                  <div className="relative aspect-[16/11] w-full bg-[#0F0029] overflow-hidden border-b border-white/10">
                    <img
                      src={cert.src}
                      alt={cert.title}
                      onError={(e) => {
                        (e.currentTarget as HTML