import React, { useState, useEffect } from 'react';
import photo from './photo.jpg';
import {
  Code2, Database, Cloud, GraduationCap, Mail, MapPin, ArrowRight,
  Github, Linkedin, ExternalLink, Menu, X, Award, Send, Phone, FileText
} from 'lucide-react';

const colors = {
  bg: '#0E1116',
  surface: '#161A22',
  surface2: '#1D2330',
  border: '#262C38',
  text: '#F5F3EE',
  muted: '#9BA3AF',
  azure: '#3DA9FC',
  magenta: '#FF4D8D',
  amber: '#FFC145',
  lime: '#9EF01A',
};

function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const ROLES = [
  'Full Stake Developer',
  'Data Analyst',
  'Mobile Developer',
  'Founder, Ebutech Computer',
];

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

const SKILLS = [
  {
    subject: 'Application Development',
    color: colors.azure,
    icon: Code2,
    tools: ['JavaScript', 'Node.js', 'Express', 'React', 'PostgreSQL'],
    remark: 'Ships full-stack products end to end — EbuSchool is the proof of work and subject management App',
  },
  {
    subject: 'Data & Analytics',
    color: colors.magenta,
    icon: Database,
    tools: ['Python', 'SQL', 'Power BI'],
    remark: 'Turns raw records into dashboards stakeholders actually read.- Insurance data and Sales data',
  },
  {
    subject: 'Cloud & Infrastructure',
    color: colors.lime,
    icon: Cloud,
    tools: ['AWS', 'Docker', 'CI/CD basics'],
    remark: 'Architecting on EC2, RDS, S3 and ECS Fargate — SAA-C03 in progress.',
  },
  {
    subject: 'Teaching & Leadership',
    color: colors.amber,
    icon: GraduationCap,
    tools: ['Curriculum design', 'Mentoring', 'Team building'],
    remark: 'Runs a classroom and a company with the same rigor.',
  },
];

const EXPERIENCE = [
  {
    period: '2023 — Present',
    role: 'Founder & Managing Director',
    org: 'Ebutech Computer',
    color: colors.azure,
    points: [
      'Built and lead a CAC-registered software and data services company',
      'Delivering EbuSchool, a school management platform now piloting at Eagles Link Academy',
      'Structured a freelance web deployment arm covering hosting, domains and AWS infrastructure',
    ],
  },
  {
    period: 'Ongoing',
    role: 'Computer Studies teacher and Software developer',
    org: 'Evesantos School, Oyigbo',
    color: colors.amber,
    points: [
      'Teaches JSS1–SS3 Computer Studies teacher and Software developer',
      'Developed and maintained web/mobile applications using [flutter, Node.jsm, Express, Next.js, React,]',
      'Built a School-record management platform to digitize[students intake, class counting, result, result pin checker, Result checking]', 
      'Designed and consumed REST APIs for Ebuschool',
      'Managed databases using [postgresql, mongoDB]',
      'Taught programming/computer science concepts [Students/Audience]', 
      'Uses the classroom as a live testbed for EbuSchool features',
    ],
  },
  {
    period: '7+ years',
    role: 'Software Developer & Data Analyst',
    org: 'Freelance / Upwork',
    color: colors.magenta,
    points: [
      'Full-stack development across Node.js, Express, React and PostgreSQL',
      'Data analysis and dashboarding with Python, SQL and Power BI',
      'Growing a client base for web deployment and BI reporting work',
    ],
  },
];

const PROJECTS = [
  {
    title: 'School Management System (Ebuschool)',
    color: colors.azure,
    tag: 'Flagship Product',
    desc: 'A full-stack platform that helps schools manage student records, attendence, academic results, staff, fees and administrative operation digitally.',
    stack: ['Node.js', 'Express', 'React', 'PostgreSQL', 'redis', 'Docker'],
  },
  {
    title: 'Ebutech Insurance Dashboard',
    color: colors.magenta,
    tag: 'Data & BI',
    desc: 'A Power BI dashboard analysing insurance portfolio performance, including revenue-by-item-type breakdowns built for client-facing reporting.',
    stack: ['Power BI', 'SQL', 'Data Modelling'],
  },
  {
    title: 'Triumph Subject Manager',
    color: colors.amber,
    tag: 'Mobile',
    desc: 'An offline-first Flutter Android app for subject management at Eagles Link Academy, backed by local SQLite storage.',
    stack: ['Flutter', 'SQLite', 'Android'],
  },
  {
    title: 'Ebutech Computer',
    color: colors.lime,
    tag: 'Business',
    desc: 'A CAC-registered software and web deployment business offering hosting, domains and AWS infrastructure, with a full NGN-priced service sheet for clients.',
    stack: ['AWS', 'Client Services', 'Pricing Strategy'],
  },
];

export default function Portfolio() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % ROLES.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ background: colors.bg, color: colors.text, fontFamily: "'Inter', sans-serif" }} className="min-h-screen">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        html { scroll-behavior: smooth; }
        .display { font-family: 'Space Grotesk', sans-serif; }
        .mono { font-family: 'JetBrains Mono', monospace; }
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .role-fade { animation: fadeSlide 0.5s ease; }
        a, button { transition: all 0.2s ease; }
        :focus-visible { outline: 2px solid ${colors.amber}; outline-offset: 3px; }
        @media (prefers-reduced-motion: reduce) {
          .role-fade { animation: none; }
          html { scroll-behavior: auto; }
        }
      `}</style>

      {/* NAV */}
      <header
        className="sticky top-0 z-50 backdrop-blur"
        style={{ background: hexToRgba(colors.bg, 0.85), borderBottom: `1px solid ${colors.border}` }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <img
              src={photo}
              alt="Goodluck"
              className="w-9 h-9 rounded-full object-cover"
              style={{ border: `2px solid ${colors.azure}` }}
            />
            <span className="font-semibold display tracking-tight">Goodluck</span>
          </a>
          <nav className="hidden md:flex items-center gap-8">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} className="text-sm font-medium" style={{ color: colors.muted }}>
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              className="text-sm font-semibold px-4 py-2 rounded-full"
              style={{ background: colors.amber, color: colors.bg }}
            >
              Hire me
            </a>
          </nav>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden px-6 pb-4 flex flex-col gap-4" style={{ borderTop: `1px solid ${colors.border}` }}>
            {NAV.map((n) => (
              <a key={n.label} href={n.href} onClick={() => setMenuOpen(false)} className="text-sm font-medium pt-3" style={{ color: colors.muted }}>
                {n.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 15% 20%, ${hexToRgba(colors.azure, 0.18)}, transparent 40%),
                         radial-gradient(circle at 85% 10%, ${hexToRgba(colors.magenta, 0.15)}, transparent 40%),
                         radial-gradient(circle at 50% 90%, ${hexToRgba(colors.lime, 0.1)}, transparent 45%)`,
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-24 md:pt-28 md:pb-32">
          <p className="mono text-sm mb-4" style={{ color: colors.lime }}> who am i</p>
          <h1 className="display font-bold leading-[0.95] text-5xl sm:text-6xl md:text-7xl mb-6">
            Goodluck.
          </h1>
          <div className="h-9 mb-6">
            <span
              key={roleIndex}
              className="role-fade mono inline-block text-base sm:text-lg px-4 py-1.5 rounded-full border"
              style={{ borderColor: hexToRgba(colors.amber, 0.4), color: colors.amber, background: hexToRgba(colors.amber, 0.08) }}
            >
              &gt; {ROLES[roleIndex]}
            </span>
          </div>
          <p className="max-w-xl text-lg mb-10" style={{ color: colors.muted }}>
            I teach the concepts, then I ship the code. 7+ years building full-stack
            software, Mobile Applications, and data-driven tools, based in Nigeria, open to international 
            remote opportunities and relocation.
          </p>
          <div className="flex flex-wrap gap-4 mb-14">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-full"
              style={{ background: colors.amber, color: colors.bg }}
            >
              Get in touch <ArrowRight size={16} />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-full border"
              style={{ borderColor: colors.border, color: colors.text }}
            >
              See the work
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-full border"
              style={{ borderColor: hexToRgba(colors.lime, 0.5), color: colors.lime }}
            >
              <FileText size={16} /> View CV
            </a>
          </div>
          <div className="flex flex-wrap gap-x-10 gap-y-4">
            {[
              ['7+', 'years building software'],
              ['4', 'core disciplines'],
              ['NG', 'based, open to remote'],
            ].map(([big, small]) => (
              <div key={small}>
                <div className="display text-2xl font-bold">{big}</div>
                <div className="text-xs mt-1" style={{ color: colors.muted }}>{small}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-5 gap-12">
        <div className="md:col-span-3">
          <p className="mono text-xs mb-3" style={{ color: colors.azure }}>01 / ABOUT</p>
          <h2 className="display text-3xl font-bold mb-6">Two rooms, one habit of building.</h2>
          <p className="leading-relaxed mb-4" style={{ color: colors.muted }}>
            I'm Goodluck, a full stack and mobile developer with 7+ years of experience buildingsoftware and data-driven solution.
            I also have a background in computer science education, which has strengthened my ability to communicate complex technical concepts abd clearly
          </p>
          <p className="leading-relaxed" style={{ color: colors.muted }}>
            Right now I'm working toward AWS Solutions Architect Associate (SAA-C03)
            certification while shipping EbuSchool, a school management platform piloting at
            Eagles Link Academy — and taking on freelance development and data work through
            Upwork.
          </p>
        </div>
        <div className="md:col-span-2">
          <div className="rounded-2xl p-6" style={{ background: colors.surface, border: `1px solid ${colors.border}` }}>
            {[
              ['Location', 'Oyigbo, Rivers State, Nigeria'],
              ['Education', 'B.Sc. Computer Science'],
              ['Currently', 'AWS SAA-C03 (in progress)'],
              ['Focus', 'Full-stack dev, data analytics, cloud'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between py-3" style={{ borderBottom: `1px solid ${colors.border}` }}>
                <span className="text-sm" style={{ color: colors.muted }}>{k}</span>
                <span className="text-sm font-medium text-right ml-4">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS — REPORT CARD */}
      <section id="skills" className="max-w-6xl mx-auto px-6 py-20">
        <p className="mono text-xs mb-3" style={{ color: colors.magenta }}>02 / REPORT CARD</p>
        <h2 className="display text-3xl font-bold mb-2">Graded on real output.</h2>
        <p className="mb-10" style={{ color: colors.muted }}>The subjects I teach myself, taught the way I'd grade a student.</p>
        <div className="grid sm:grid-cols-2 gap-6">
          {SKILLS.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.subject}
                className="rounded-2xl p-6"
                style={{ background: colors.surface, border: `1px solid ${colors.border}`, borderTop: `3px solid ${s.color}` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: hexToRgba(s.color, 0.15) }}>
                      <Icon size={18} style={{ color: s.color }} />
                    </span>
                    <h3 className="font-semibold text-base">{s.subject}</h3>
                  </div>
                  <span className="display font-bold text-2xl" style={{ color: s.color }}>{s.grade}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {s.tools.map((t) => (
                    <span key={t} className="mono text-xs px-2.5 py-1 rounded-md" style={{ background: colors.surface2, color: colors.text }}>
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-sm italic" style={{ color: colors.muted }}>“{s.remark}”</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="max-w-6xl mx-auto px-6 py-20">
        <p className="mono text-xs mb-3" style={{ color: colors.lime }}>03 / EXPERIENCE</p>
        <h2 className="display text-3xl font-bold mb-10">Where the hours go.</h2>
        <div className="space-y-0">
          {EXPERIENCE.map((e, i) => (
            <div key={e.role} className="flex gap-6 pb-10 relative">
              <div className="flex flex-col items-center">
                <span className="w-3 h-3 rounded-full mt-1.5" style={{ background: e.color }} />
                {i < EXPERIENCE.length - 1 && <span className="w-px flex-1 mt-2" style={{ background: colors.border }} />}
              </div>
              <div className="flex-1">
                <p className="mono text-xs mb-2" style={{ color: e.color }}>{e.period}</p>
                <h3 className="font-semibold text-lg">{e.role}</h3>
                <p className="text-sm mb-3" style={{ color: colors.muted }}>{e.org}</p>
                <ul className="space-y-1.5">
                  {e.points.map((p) => (
                    <li key={p} className="text-sm leading-relaxed" style={{ color: colors.muted }}>— {p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="work" className="max-w-6xl mx-auto px-6 py-20">
        <p className="mono text-xs mb-3" style={{ color: colors.amber }}>04 / SELECTED WORK</p>
        <h2 className="display text-3xl font-bold mb-10">Things I've shipped.</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {PROJECTS.map((p) => (
            <div key={p.title} className="rounded-2xl overflow-hidden" style={{ background: colors.surface, border: `1px solid ${colors.border}` }}>
              <div className="h-1.5" style={{ background: p.color }} />
              <div className="p-6">
                <span className="mono text-xs px-2.5 py-1 rounded-md" style={{ background: hexToRgba(p.color, 0.15), color: p.color }}>
                  {p.tag}
                </span>
                <h3 className="display font-bold text-xl mt-4 mb-2">{p.title}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: colors.muted }}>{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <span key={t} className="mono text-xs px-2 py-1 rounded" style={{ background: colors.surface2 }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="rounded-2xl p-6 flex flex-wrap gap-6 items-center" style={{ background: colors.surface, border: `1px solid ${colors.border}` }}>
          <Award size={20} style={{ color: colors.amber }} />
          <span className="text-sm font-medium">B.Sc. Computer Science</span>
          <span className="hidden sm:inline" style={{ color: colors.border }}>|</span>
          <span className="text-sm font-medium">AWS Certified Solutions Architect – Associate <em className="not-italic" style={{ color: colors.muted }}>(in progress)</em></span>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-24 text-center">
        <p className="mono text-xs mb-3" style={{ color: colors.azure }}>05 / CONTACT</p>
        <h2 className="display font-bold text-4xl md:text-5xl mb-6">Let's build something.</h2>
        <p className="max-w-md mx-auto mb-10" style={{ color: colors.muted }}>
          Open to full-time roles, contract work and freelance projects — in Nigeria or abroad.
        </p>
        <a
          href="mailto:goodychuks1995@gmail.com"
          className="inline-flex items-center gap-2 font-semibold px-8 py-4 rounded-full mb-6"
          style={{ background: `linear-gradient(135deg, ${colors.azure}, ${colors.magenta})`, color: colors.bg }}
        >
          <Send size={16} /> goodychuks1995@gmail.com
        </a>
        <p className="mono text-sm mb-10" style={{ color: colors.muted }}>+234 902 201 9744</p>
        <div className="flex justify-center gap-6">
          {[
            [Mail, 'Email', 'mailto:goodychuks1995@gmail.com'],
            [Phone, 'Phone', 'tel:+2349022019744'],
            [Linkedin, 'LinkedIn', 'https://www.linkedin.com/in/nwaokeafor-goodluck-a92a2b11b'],
            [Github, 'GitHub', 'https://github.com/goodychuks1995-arch'],
            [ExternalLink, 'Upwork', 'https://www.upwork.com/freelancers/~018b73e6769155836b'],
          ].map(([Icon, label, href]) => (
            <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" aria-label={label} className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: colors.surface, border: `1px solid ${colors.border}` }}>
              <Icon size={16} style={{ color: colors.muted }} />
            </a>
          ))}
        </div>
      </section>

      <footer className="text-center py-8 text-xs" style={{ color: colors.muted, borderTop: `1px solid ${colors.border}` }}>
        <span className="flex items-center justify-center gap-1.5">
          <MapPin size={12} /> Oyigbo, Rivers State, Nigeria · +234 902 201 9744
        </span>
      </footer>
    </div>
  );
}
