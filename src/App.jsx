import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CircleDot,
  Cloud,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Network,
  Play,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { keywordAnswers, portfolio, spamSamples } from '@/data/portfolio';

const LazyParticleField = lazy(() => Promise.resolve({ default: ParticleField }));
const LazyHolographicSphere = lazy(() => Promise.resolve({ default: HolographicSphere }));

function Loader({ onSkip }) {
  const [progress, setProgress] = useState(8);
  useEffect(() => {
    const progressTimer = window.setInterval(() => setProgress((value) => Math.min(value + 9, 96)), 120);
    const finishTimer = window.setTimeout(onSkip, 1500);
    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(finishTimer);
    };
  }, [onSkip]);

  return (
    <motion.div className="loader" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="loader-grid" />
      <div className="loader-core">
        <div className="loader-mark"><BrainCircuit size={28} /></div>
        <p className="eyebrow">SYSTEM / BOOT_SEQUENCE_01</p>
        <h1>initializing model<span className="cursor-block" /></h1>
        <div className="loader-bar"><span style={{ width: `${progress}%` }} /></div>
        <div className="loader-meta"><span>neural interface online</span><strong>{String(progress).padStart(2, '0')}%</strong></div>
        <button className="skip-button" onClick={onSkip} type="button"><Play size={12} fill="currentColor" /> skip sequence</button>
      </div>
    </motion.div>
  );
}

function ParticleField() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrame;
    let visible = true;
    let width = 0;
    let height = 0;
    const particles = [];

    const resize = () => {
      width = canvas.width = window.innerWidth * window.devicePixelRatio;
      height = canvas.height = window.innerHeight * window.devicePixelRatio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.scale(window.devicePixelRatio, window.devicePixelRatio);
      width = window.innerWidth;
      height = window.innerHeight;
    };
    const count = window.innerWidth < 700 ? 28 : 72;
    for (let index = 0; index < count; index += 1) {
      particles.push({ x: Math.random(), y: Math.random(), radius: Math.random() * 1.8 + 0.3, speed: Math.random() * 0.00035 + 0.00012, drift: Math.random() * 0.002 - 0.001, orange: Math.random() > 0.9 });
    }
    const draw = (time) => {
      if (!visible) return;
      context.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        particle.y -= particle.speed;
        particle.x += Math.sin(time * 0.0003 + particle.y * 8) * particle.drift;
        if (particle.y < -0.02) particle.y = 1.02;
        const x = particle.x * width;
        const y = particle.y * height;
        const glow = context.createRadialGradient(x, y, 0, x, y, particle.radius * 9);
        const color = particle.orange ? '255, 123, 76' : '74, 216, 255';
        glow.addColorStop(0, `rgba(${color}, .7)`);
        glow.addColorStop(1, `rgba(${color}, 0)`);
        context.fillStyle = glow;
        context.beginPath();
        context.arc(x, y, particle.radius * 9, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = `rgba(${color}, .7)`;
        context.beginPath();
        context.arc(x, y, particle.radius, 0, Math.PI * 2);
        context.fill();
      });
      if (!reduced) animationFrame = window.requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduced) animationFrame = window.requestAnimationFrame(draw);
    });
    observer.observe(canvas);
    window.addEventListener('resize', resize);
    resize();
    draw(0);
    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);
  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />;
}

function HolographicSphere() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    let frame;
    let visible = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const resize = () => {
      const size = Math.min(canvas.parentElement.clientWidth, 560);
      canvas.width = size * 2;
      canvas.height = size * 2;
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      context.setTransform(2, 0, 0, 2, 0, 0);
    };
    const draw = (time) => {
      if (!visible) return;
      const size = canvas.width / 2;
      const center = size / 2;
      const radius = size * 0.33;
      context.clearRect(0, 0, size, size);
      context.save();
      context.translate(center, center);
      context.rotate(reduced ? 0.05 : time * 0.00012);
      for (let ring = 0; ring < 7; ring += 1) {
        context.beginPath();
        context.ellipse(0, 0, radius + ring * 8, radius * (0.23 + ring * 0.04), ring * 0.13, 0, Math.PI * 2);
        context.strokeStyle = `rgba(82, 223, 255, ${0.14 - ring * 0.012})`;
        context.lineWidth = 1;
        context.stroke();
      }
      context.beginPath();
      context.arc(0, 0, radius, 0, Math.PI * 2);
      context.strokeStyle = 'rgba(87, 230, 255, .72)';
      context.lineWidth = 1.5;
      context.stroke();
      context.beginPath();
      context.arc(0, 0, radius * 1.08, -0.6, 1.8);
      context.strokeStyle = 'rgba(54, 145, 255, .9)';
      context.lineWidth = 3;
      context.stroke();
      context.beginPath();
      context.arc(0, 0, radius * 1.16, 2.3, 5.2);
      context.strokeStyle = 'rgba(255, 123, 76, .7)';
      context.lineWidth = 2;
      context.stroke();
      for (let lat = -3; lat <= 3; lat += 1) {
        context.beginPath();
        const y = lat * radius * 0.22;
        const width = Math.sqrt(Math.max(0, radius * radius - y * y));
        context.ellipse(0, y, width, radius * 0.13, 0, 0, Math.PI * 2);
        context.strokeStyle = 'rgba(99, 219, 255, .26)';
        context.stroke();
      }
      for (let longitude = -3; longitude <= 3; longitude += 1) {
        context.beginPath();
        context.ellipse(0, 0, radius * (0.18 + Math.abs(longitude) * 0.19), radius, longitude * 0.24, 0, Math.PI * 2);
        context.strokeStyle = 'rgba(99, 219, 255, .22)';
        context.stroke();
      }
      for (let dot = 0; dot < 30; dot += 1) {
        const angle = dot * 2.4 + time * 0.0003;
        const x = Math.cos(angle) * (radius * (1.12 + (dot % 3) * 0.08));
        const y = Math.sin(angle) * (radius * (1.12 + (dot % 3) * 0.08));
        context.fillStyle = dot % 8 === 0 ? 'rgba(255, 142, 86, .9)' : 'rgba(114, 239, 255, .8)';
        context.fillRect(x, y, dot % 5 === 0 ? 3 : 1.5, dot % 5 === 0 ? 3 : 1.5);
      }
      context.restore();
      if (!reduced) frame = window.requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduced) frame = window.requestAnimationFrame(draw);
    });
    observer.observe(canvas);
    resize();
    window.addEventListener('resize', resize);
    draw(0);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);
  return <canvas ref={canvasRef} className="sphere-canvas" aria-label="Animated holographic AI sphere" />;
}

function CursorTrail() {
  const canvasRef = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const points = [];
    let frame;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    const move = (event) => {
      points.push({ x: event.clientX, y: event.clientY, life: 1 });
      if (points.length > 22) points.shift();
    };
    const draw = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      points.forEach((point, index) => {
        point.life -= 0.035;
        context.fillStyle = `rgba(86, 226, 255, ${point.life * (index / points.length) * 0.35})`;
        context.beginPath();
        context.arc(point.x, point.y, Math.max(1, point.life * 4), 0, Math.PI * 2);
        context.fill();
      });
      while (points[0] && points[0].life <= 0) points.shift();
      frame = requestAnimationFrame(draw);
    };
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move);
    draw();
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', move); };
  }, []);
  return <canvas ref={canvasRef} className="cursor-trail" aria-hidden="true" />;
}

function SectionLabel({ code, children }) {
  return <div className="section-label"><span>{code}</span><span>{children}</span><i /></div>;
}

function Navigation({ onMenu }) {
  return (
    <header className="topbar">
      <a href="#top" className="brand" aria-label="Back to top"><span className="brand-mark"><CircleDot size={16} /></span><span>Venkata Prasad</span></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="#about">about</a><a href="#skills">skills</a><a href="#projects">projects</a><a href="#lab">ai lab</a><a href="#contact">contact</a>
      </nav>
      <a className="top-connect" href={`mailto:${portfolio.email}`}>let's connect <ArrowUpRight size={14} /></a>
      <button className="menu-button" type="button" onClick={onMenu} aria-label="Open navigation"><Menu size={20} /></button>
    </header>
  );
}

function MobileMenu({ open, onClose }) {
  if (!open) return null;
  return <motion.div className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}><button className="menu-close" type="button" onClick={onClose} aria-label="Close navigation"><X size={20} /></button>{['about', 'skills', 'projects', 'lab', 'contact'].map((item) => <a key={item} href={`#${item}`} onClick={onClose}>{item}</a>)}</motion.div>;
}

function Hero({ reducedMotion }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [heroTilt, setHeroTilt] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (reducedMotion) { setText(portfolio.roles[0]); return undefined; }
    let deleting = false;
    let index = 0;
    const timer = window.setInterval(() => {
      const role = portfolio.roles[roleIndex];
      if (!deleting) {
        setText(role.slice(0, index + 1));
        index += 1;
        if (index === role.length) deleting = true;
      } else {
        setText(role.slice(0, index - 1));
        index -= 1;
        if (index === 0) { deleting = false; setRoleIndex((value) => (value + 1) % portfolio.roles.length); }
      }
    }, deleting ? 38 : 82);
    return () => window.clearInterval(timer);
  }, [roleIndex, reducedMotion]);
  const handlePointerMove = (event) => {
    if (window.innerWidth < 800) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    setHeroTilt({ x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 8, y: ((event.clientY - bounds.top) / bounds.height - 0.5) * -8 });
  };
  return (
    <section className="hero section-shell" onPointerMove={handlePointerMove}>
      <div className="hero-copy">
        <div className="status-line"><span className="status-dot" /> available for new opportunities <span className="status-line-code">[01]</span></div>
        <h1>Hi, I&apos;m<br /><span>Venkata Prasad</span></h1>
        <p className="hero-role">AI/ML Engineer</p>
        <div className="type-line"><span className="type-prefix">&gt;</span><span>{text}</span><span className="type-cursor">_</span></div>
        <p className="hero-intro">{portfolio.about}</p>
        <div className="hero-actions"><a className="button button-primary" href="#projects">view projects <ArrowDownRight size={16} /></a><a className="button button-ghost" href={portfolio.links.resume} download>download resume <Download size={15} /></a></div>
        <div className="hero-contact"><a href={`mailto:${portfolio.email}`}><Mail size={15} /> {portfolio.email}</a><span><MapPin size={15} /> {portfolio.location}</span></div>
      </div>
      <div className="hero-art" style={{ transform: `perspective(1100px) rotateX(${heroTilt.y}deg) rotateY(${heroTilt.x}deg)` }}>
        <Suspense fallback={<div className="sphere-loading" />}><LazyHolographicSphere /></Suspense>
        <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="art-glow" />
        <div className="profile-photo-frame"><div className="photo-particle particle-a" /><div className="photo-particle particle-b" /><div className="photo-particle particle-c" /><img src="/profile.png" alt="Venkata Prasad Pandilla" className="profile-photo" /></div>
        <div className="photo-tag tag-python">Python</div><div className="photo-tag tag-ml">Machine Learning</div><div className="photo-tag tag-rag">RAG (building)</div>
      </div>
      <a href="#about" className="scroll-cue"><span>scroll to explore</span><ArrowDownRight size={15} /></a>
    </section>
  );
}

function RobotFigure() {
  return <div className="robot-stage" aria-label="Original abstract white humanoid robot illustration" role="img"><div className="robot-scan" /><div className="robot-ring" /><div className="robot-head"><div className="robot-eye" /><div className="robot-face-line" /><div className="robot-ear" /></div><div className="robot-neck" /><div className="robot-body"><div className="robot-chest" /><div className="robot-joint" /><div className="robot-circuit circuit-one" /><div className="robot-circuit circuit-two" /></div><div className="robot-arm"><div className="robot-elbow" /><div className="robot-hand"><i /><i /><i /></div></div><div className="robot-panel panel-a"><span>MY SKILLS</span><strong>Machine Learning</strong></div><div className="robot-panel panel-b"><span>MY PROJECTS</span><strong>DocQuery</strong></div></div>;
}

function About() {
  return <section id="about" className="content-section section-shell about-section"><SectionLabel code="01 / context">about me</SectionLabel><div className="about-grid"><div className="about-text"><p className="display-copy">I build at the intersection of <em>data</em> and decision.</p><p>{portfolio.about}</p><div className="about-signals"><div><span>01</span><strong>systems</strong><small>that learn</small></div><div><span>02</span><strong>interfaces</strong><small>that explain</small></div><div><span>03</span><strong>curiosity</strong><small>that compounds</small></div></div></div><div className="model-card"><div className="card-heading"><span><Cpu size={15} /> ABOUT ME</span><b>2026</b></div><div className="card-row"><span>education</span><strong>{portfolio.aboutCard.education}</strong></div><div className="card-row"><span>duration</span><strong>{portfolio.aboutCard.duration}</strong></div><div className="card-row"><span>CGPA</span><strong>{portfolio.aboutCard.cgpa}</strong></div><div className="card-row"><span>career goal</span><strong>{portfolio.aboutCard.careerGoal}</strong></div></div></div><div className="robot-wrap"><RobotFigure /></div></section>;
}

const skillIcons = { 'AI & ML': BrainCircuit, 'Currently learning': Sparkles, Languages: BracesIcon, Web: Layers3, Databases: Database, Tools: Wrench, 'Core CS': Network, Cloud };
function BracesIcon({ size = 18 }) { return <span className="braces-icon" style={{ fontSize: size }}>{'{ }'}</span>; }

function Skills() {
  const [activeSkill, setActiveSkill] = useState('Machine Learning');
  const graphRows = Object.entries(portfolio.skills).map(([group, items], groupIndex) => ({
    group,
    y: 38 + groupIndex * 58,
    skills: items.map((name, index) => ({ name, x: 240 + index * (510 / Math.max(items.length - 1, 1)) })),
  }));
  const projectMatches = useMemo(() => portfolio.projects.filter((project) => project.stack.some((item) => item.toLowerCase().includes(activeSkill.toLowerCase()) || activeSkill.toLowerCase().includes(item.toLowerCase()))), [activeSkill]);
  return <section id="skills" className="content-section section-shell skills-section"><SectionLabel code="02 / parameters">my skills</SectionLabel><div className="section-intro"><div><h2>My <span>skills.</span></h2></div><p>Interactive map of the tools, concepts, and systems I work with. Select a node to trace its signal.</p></div><div className="skills-layout"><div className="skill-groups">{Object.entries(portfolio.skills).map(([group, items]) => { const Icon = skillIcons[group] || Cpu; return <div key={group} className={`skill-group ${group === 'Currently learning' ? 'learning-group' : ''}`}><div className="skill-group-heading"><Icon size={16} /><span>{group}</span>{group === 'Currently learning' && <small>active loop</small>}</div><div className="skill-pills">{items.map((skill) => <button type="button" key={skill} className={activeSkill === skill ? 'active' : ''} onClick={() => setActiveSkill(skill)}>{skill}<span /></button>)}</div></div>; })}</div><div className="node-map graph-map"><div className="map-title"><span><Network size={14} /> live connection graph</span><small>click a node</small></div><div className="graph-stage"><svg className="graph-lines" viewBox="0 0 800 470" preserveAspectRatio="none" aria-hidden="true">{graphRows.flatMap((row) => row.skills.map((skill) => <line key={`${row.group}-${skill.name}`} x1="114" y1={row.y} x2={skill.x - 14} y2={row.y} />))}</svg>{graphRows.map((row) => <div className={`category-node ${row.group === 'Currently learning' ? 'learning-node' : ''}`} key={row.group} style={{ left: '11%', top: `${(row.y / 470) * 100}%` }}><i /><span>{row.group}</span></div>)}{graphRows.flatMap((row) => row.skills.map((skill) => <button type="button" key={`${row.group}-${skill.name}`} className={`graph-skill-node ${activeSkill === skill.name ? 'selected' : ''}`} style={{ left: `${(skill.x / 800) * 100}%`, top: `${(row.y / 470) * 100}%` }} onClick={() => setActiveSkill(skill.name)}>{skill.name}</button>))}</div><div className="map-result"><span>active signal</span><strong>{activeSkill}</strong><small>{projectMatches.length ? `${projectMatches.length} project connection${projectMatches.length > 1 ? 's' : ''}` : 'foundation node'}</small></div></div></div></section>;
}

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);
  return <motion.article className={`project-card accent-${project.accent} ${expanded ? 'expanded' : ''}`} layout><div className="card-corner corner-tl" /><div className="card-corner corner-br" /><div className="project-scan" /><div className="project-index">0{index + 1} <span>// {project.year}</span></div><div className="project-header"><div><p className="project-eyebrow">{project.eyebrow}</p><h3>{project.name}</h3></div>{project.badge && <span className="project-badge"><span />{project.badge}</span>}</div><div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><p className="project-description">{project.description}</p><button type="button" className="pipeline-toggle" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded}>{expanded ? 'collapse pipeline' : 'view pipeline'}<ChevronDown size={15} /></button>{expanded && <motion.div className="pipeline" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}><div className="pipeline-line" />{project.pipeline.map((step, stepIndex) => <div className="pipeline-step" key={step}><span>0{stepIndex + 1}</span><strong>{step}</strong></div>)}</motion.div>}</motion.article>;
}

function Projects() {
  return <section id="projects" className="content-section section-shell projects-section"><SectionLabel code="03 / outputs">my projects</SectionLabel><div className="section-intro"><div><h2>My <span>projects.</span></h2></div><p>Small experiments and production-minded builds that make my ideas useful.</p></div><div className="projects-grid">{portfolio.projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div></section>;
}

function Timeline() {
  const journey = [
    { kind: 'education', item: portfolio.education[0] },
    { kind: 'experience', item: portfolio.experience },
    { kind: 'education', item: portfolio.education[1] },
  ];
  return <section className="content-section section-shell timeline-section"><SectionLabel code="04 / journey">my journey</SectionLabel><div className="section-intro"><div><h2>My <span>journey.</span></h2></div><p>These are the environments that shaped the way I build, debug, and keep learning.</p></div><div className="timeline journey-timeline"><div className="timeline-track" />{journey.map(({ kind, item }) => <div className="timeline-item journey-item" key={kind === 'education' ? item.degree : item.role}><div className="journey-dot"><span /></div><div className="journey-meta"><strong>{item.period}</strong></div><div className="timeline-card"><div className="timeline-card-top">{kind === 'education' ? <GraduationCap size={18} /> : <BriefcaseBusiness size={18} />}<span>{kind}</span></div><h3>{kind === 'education' ? item.degree : item.role}</h3><p className="timeline-place">{kind === 'education' ? item.school : item.company}</p>{kind === 'education' && item.detail && <p className="timeline-point"><Activity size={13} />{item.detail}</p>}{kind === 'experience' && item.points.map((point) => <p className="timeline-point" key={point}><Zap size={13} />{point}</p>)}</div></div>)}</div></section>;
}

function trainBayes(samples) {
  const vocabulary = new Set();
  const counts = { spam: {}, ham: {} };
  const totals = { spam: 0, ham: 0 };
  samples.forEach(({ label, text }) => { const tokens = tokenize(text); tokens.forEach((token) => { vocabulary.add(token); counts[label][token] = (counts[label][token] || 0) + 1; totals[label] += 1; }); });
  return { vocabulary, counts, totals, documentCounts: { spam: samples.filter((sample) => sample.label === 'spam').length, ham: samples.filter((sample) => sample.label === 'ham').length } };
}
function tokenize(text) { return text.toLowerCase().match(/[a-z]+/g) || []; }
function classifyMessage(model, message) {
  const tokens = tokenize(message);
  const totalDocuments = model.documentCounts.spam + model.documentCounts.ham;
  const scores = {};
  ['spam', 'ham'].forEach((label) => { let score = Math.log(model.documentCounts[label] / totalDocuments); tokens.forEach((token) => { score += Math.log(((model.counts[label][token] || 0) + 1) / (model.totals[label] + model.vocabulary.size)); }); scores[label] = score; });
  const maxScore = Math.max(scores.spam, scores.ham);
  const spamLikelihood = Math.exp(scores.spam - maxScore);
  const hamLikelihood = Math.exp(scores.ham - maxScore);
  const spamProbability = spamLikelihood / (spamLikelihood + hamLikelihood);
  const influentialWords = tokens.map((token) => ({ token, weight: Math.log(((model.counts.spam[token] || 0) + 1) / ((model.counts.ham[token] || 0) + 1)) })).sort((a, b) => Math.abs(b.weight) - Math.abs(a.weight)).slice(0, 4);
  return { label: spamProbability >= 0.5 ? 'spam' : 'ham', probability: Math.round((spamProbability >= 0.5 ? spamProbability : 1 - spamProbability) * 100), influentialWords };
}

function SpamDetector() {
  const model = useMemo(() => trainBayes(spamSamples), []);
  const [message, setMessage] = useState('');
  const [result, setResult] = useState(null);
  const runDetection = () => { if (!message.trim()) return; setResult(classifyMessage(model, message)); };
  return <div className="lab-module spam-module"><div className="module-top"><div><span className="module-icon"><ShieldCheck size={17} /></span><span className="module-type">browser demo / sample data</span><h3>Spam signal detector</h3></div><span className="module-status"><span /> live</span></div><p className="module-note">A real Naive Bayes classifier trained in the browser. This is a browser demo with sample data, not the original model.</p><div className="detector-input"><textarea value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Type a message to classify…" aria-label="Message to classify" /><button type="button" onClick={runDetection}><Send size={15} /> run model</button></div>{result ? <div className={`detector-result ${result.label}`}><div className="result-main"><span>prediction</span><strong>{result.label}</strong><b>{result.probability}% confidence</b></div><div className="influential"><span>influential words</span><div>{result.influentialWords.length ? result.influentialWords.map((word) => <em key={word.token} className={word.weight > 0 ? 'hot' : ''}>{word.token}</em>) : <small>no signal words found</small>}</div></div></div> : <div className="empty-result"><Search size={16} /> waiting for an input signal</div>}</div>;
}

function AskTerminal() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('Ask about projects, skills, education, or contact.');
  const ask = () => { const normalized = question.toLowerCase(); const match = keywordAnswers.find((item) => item.keywords.some((keyword) => normalized.includes(keyword))); setAnswer(match ? match.answer : 'Try a keyword like “projects”, “skills”, “education”, or “contact” to query this scripted portfolio demo.'); };
  return <div className="lab-module terminal-module"><div className="terminal-head"><span className="terminal-lights"><i /><i /><i /></span><span><Terminal size={13} /> ask-my-portfolio.sh</span><small>scripted demo</small></div><div className="terminal-body"><p><span className="terminal-prompt">guest@vp-ai:~$</span> query --portfolio</p><div className="terminal-answer"><span className="terminal-prompt">&gt;</span><span>{answer}</span></div><div className="terminal-input"><span className="terminal-prompt">guest@vp-ai:~$</span><input value={question} onChange={(event) => setQuestion(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') ask(); }} placeholder="type your question" aria-label="Ask my portfolio" /><button type="button" onClick={ask} aria-label="Submit portfolio question"><ArrowUpRight size={16} /></button></div></div></div>;
}

function Lab() {
  return <section id="lab" className="content-section section-shell lab-section"><SectionLabel code="05 / sandbox">AI lab</SectionLabel><div className="section-intro"><div><h2>See the thinking<br /><span>in motion.</span></h2></div><p>Two small, transparent browser experiments. No black boxes — just signals, rules, and a little curiosity.</p></div><div className="lab-grid"><SpamDetector /><AskTerminal /></div></section>;
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => { await navigator.clipboard.writeText(portfolio.email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); };
  return <section id="contact" className="contact-section section-shell"><div className="contact-signal"><span /> open to the next signal</div><div className="contact-content"><div><p className="eyebrow">06 / connect</p><h2>Let&apos;s<br /><span>talk.</span></h2></div><div className="contact-details"><p>I&apos;m looking for an AI/ML Engineer role. Let&apos;s talk.</p><div className="email-row"><a href={`mailto:${portfolio.email}`}>{portfolio.email}</a><button type="button" onClick={copyEmail} aria-label="Copy email address">{copied ? <Check size={16} /> : <Copy size={16} />}</button></div><div className="social-links"><a href={portfolio.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={14} /></a><a href={portfolio.links.github} target="_blank" rel="noreferrer">GitHub <Github size={14} /></a></div></div></div></section>;
}

function App() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  return <div id="top" className="app-shell"><motion.div className="app-content" initial={false} animate={{ opacity: loading ? 0 : 1 }} transition={{ duration: reducedMotion ? 0 : 0.6 }}><Suspense fallback={null}><LazyParticleField /></Suspense><CursorTrail /><Navigation onMenu={() => setMenuOpen(true)} /><MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} /><main><Hero reducedMotion={reducedMotion} /><About /><Skills /><Projects /><Timeline /><Lab /><Contact /></main><footer className="footer"><span>VP / AI</span><span>crafted in Ongole, Andhra Pradesh</span><span>© 2026</span></footer></motion.div>{loading && <Loader onSkip={() => setLoading(false)} />}</div>;
}

export default App;
