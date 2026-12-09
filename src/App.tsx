import { useEffect, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Activity, Boxes, BrainCircuit, Cloud, Code2, Cpu, Database, GitBranch,
  Layers3, LockKeyhole, Network, Server, ShieldCheck, Sparkles, Terminal,
  Workflow, Zap
} from 'lucide-react';

const projects = [
  {
    number: '01', name: 'MCP Identity Guard', type: 'OPEN-SOURCE SECURITY', visibility: 'PUBLIC REPO',
    description: 'A TypeScript security layer for MCP servers, focused on identity-aware access control and safer tool execution.',
    tags: ['TypeScript', 'MCP', 'Security'],
    href: 'https://github.com/silencebeat/mcp-identity-guard',
    visual: 'identity-panel'
  },
  {
    number: '02', name: 'Architecture Reviewer', type: 'AI ENGINEERING TOOL',
    description: 'A reusable AI skill for evidence-based software architecture reviews, covering system boundaries, dependencies, reliability, security, and actionable recommendations grounded in repository evidence.',
    tags: ['AI Skills', 'Architecture', 'Code Review'],
    href: 'https://github.com/silencebeat/architecture-reviewer',
    visibility: 'PUBLIC REPO',
    visual: 'rag'
  },
  {
    number: '03', name: 'Crypto Matching Engine Comparison', type: 'PERFORMANCE ENGINEERING',
    description: 'A multi-language limit and market order matching engine comparing Rust, Go, Python, and TypeScript, with FIFO price-time priority and a repeatable 3-million-order benchmark.',
    tags: ['Rust', 'Go', 'Python', 'TypeScript'],
    href: 'https://github.com/silencebeat/crypto_matching_engine_comparison',
    visibility: 'PUBLIC REPO',
    visual: 'engine'
  },
  {
    number: '04', name: 'Market Maker Simulator', type: 'TRADING SYSTEM · SIMULATION',
    description: 'A token/IDR market-making simulator with a live order book, WebSocket updates, depth visualization, simulated trades, and real-time unrealized PnL calculations.',
    tags: ['JavaScript', 'WebSocket', 'Order Book'],
    href: 'https://github.com/silencebeat/market_maker_simulation',
    visibility: 'PUBLIC REPO',
    visual: 'market'
  },
  {
    number: '05', name: 'npm Upgrade Genie', type: 'DEVELOPER TOOLING · AI',
    description: 'An AI-assisted npm dependency upgrade tool that detects outdated packages, classifies semantic-version updates, and can generate reviewable package.json patches.',
    tags: ['TypeScript', 'Node.js', 'OpenAI'],
    href: 'https://github.com/silencebeat/npm-upgrade-genie',
    visibility: 'PUBLIC REPO',
    visual: 'agents'
  },
  {
    number: '06', name: 'On-chain Security Monitor', type: 'BLOCKCHAIN · SECURITY',
    description: 'A modular EVM multi-chain monitor that detects ownership changes, large transfers, and unlimited token approvals, with console and optional Telegram alerts.',
    tags: ['TypeScript', 'EVM', 'Security'],
    href: 'https://github.com/silencebeat/onchain-security-monitor',
    visibility: 'PUBLIC REPO',
    visual: 'onchain-panel'
  },
  {
    number: '07', name: 'Binance Orderflow Scalper', type: 'TRADING SYSTEM · FULL STACK', visibility: 'PRIVATE REPO',
    description: 'An experimental order-flow trading system with a dedicated web interface for strategy configuration and monitoring.',
    tags: ['Node.js', 'TypeScript', 'WebSocket'],
    href: null,
    visual: 'market'
  },
  {
    number: '08', name: 'Enterprise RAG Platform', type: 'AI INFRASTRUCTURE', visibility: 'PRIVATE REPO',
    description: 'A foundation for enterprise knowledge retrieval, tenant-aware data boundaries, and grounded AI workflows.',
    tags: ['Python', 'RAG', 'PostgreSQL'],
    href: null,
    visual: 'rag'
  },
  {
    number: '09', name: 'OpenCompany AI', type: 'AI-POWERED WORKFLOWS', visibility: 'PRIVATE REPO',
    description: 'Exploring a local-first virtual company powered by specialized agents, orchestrated workflows, and human direction.',
    tags: ['Python', 'Agents', 'Ollama'],
    href: null,
    visual: 'agents'
  },
  {
    number: '11', name: 'NestLens', type: 'NESTJS DEVELOPER TOOLING · OBSERVABILITY', visibility: 'PUBLIC REPO',
    description: 'A centralized application intelligence and observability dashboard for NestJS. Connect multiple backend services in one place to explore module relationships, inspect and test API routes, and monitor health, performance, and logs.',
    tags: ['NestJS', 'Node.js', 'TypeScript', 'Observability'],
    href: 'https://github.com/silencebeat/nestjs-devtools-dashboard',
    visual: 'architecture'
  },
  {
    number: '10', name: 'Ofreen', type: 'PRODUCT · FOUNDER & CTO', visibility: 'PRODUCT',
    description: 'Building an AI-powered peer-to-peer services marketplace, from product discovery and architecture to implementation.',
    tags: ['Product Engineering', 'AI-assisted', 'Backend'],
    href: 'https://ofreen.com',
    visual: 'ofreen'
  },

];

const capabilities = [
  { icon: Network, title: 'Backend architecture', text: 'Designing maintainable service boundaries, APIs, and systems that can evolve as products and teams grow.' },
  { icon: Workflow, title: 'Distributed systems', text: 'Event-driven workflows, asynchronous processing, caching, service communication, and failure-aware design.' },
  { icon: Cloud, title: 'Cloud & platform engineering', text: 'Kubernetes, multi-cloud infrastructure, CI/CD, observability, cost efficiency, and production operations.' },
  { icon: ShieldCheck, title: 'Security & reliability', text: 'Secrets management, infrastructure security, incident response, disaster recovery, and dependable releases.' },
  { icon: BrainCircuit, title: 'AI-driven engineering', text: 'Applying RAG and agentic workflows while keeping data, validation, and engineering judgment at the center.' },
  { icon: Layers3, title: 'Technical leadership', text: 'Technical direction, architecture reviews, hiring, mentoring, engineering standards, and delivery ownership.' },
];

const timeline = [
  { period: 'SEP 2026 — PRESENT', role: 'Founder & CTO · Part-time', company: 'OFREEN', text: 'Building an early-stage AI-powered peer-to-peer services marketplace. Leading product direction, backend architecture, infrastructure, and end-to-end execution.' },
  { period: '2022 — NOV 2026', role: 'Technical Lead', company: 'TOKOCRYPTO', text: 'Led technical strategy and teams of up to 12 engineers for a crypto platform serving approximately 5 million users.' },
  { period: '2020 — 2022', role: 'Senior Lead Backend Engineer', company: 'TOKOCRYPTO', text: 'Standardized backend engineering, led the Koa.js-to-NestJS migration, and advanced asynchronous processing and microservices.' },
  { period: '2019 — 2020', role: 'Lead Backend Engineer', company: 'TOKOCRYPTO', text: 'Led backend delivery, strengthened secrets and network security, integrated Xendit, and built an internal crypto market maker.' },
  { period: '2018 — 2019', role: 'Backend Engineer', company: 'TOKOCRYPTO', text: 'Built Node.js services, REST APIs, and data integrations during the platform’s early growth.' },
  { period: '2014 — 2018', role: 'Android Developer → Lead', company: 'ALGOSTUDIO · HOMEBOX TEKNOLOGI', text: 'Started in software engineering with native Android development, technical delivery, mentoring, and API integration.' },
];

const skillGroups = [
  { icon: Code2, label: 'BACKEND', items: ['Node.js', 'TypeScript', 'NestJS', 'REST APIs', 'OpenAPI'] },
  { icon: Database, label: 'DATA & MESSAGING', items: ['MySQL', 'PolarDB', 'DynamoDB', 'Redis', 'Memcached', 'AWS SQS', 'Alibaba MNS'] },
  { icon: Cloud, label: 'CLOUD & PLATFORM', items: ['AWS', 'Alibaba Cloud', 'Kubernetes / ACK', 'Docker', 'CI/CD', 'Serverless'] },
  { icon: LockKeyhole, label: 'SECURITY & RELIABILITY', items: ['HashiCorp Vault', 'AWS KMS', 'VPC', 'Incident Response', 'RCA', 'Backup & DR'] },
  { icon: BrainCircuit, label: 'AI & PRODUCT', items: ['RAG', 'Agentic Workflows', 'AI-assisted Engineering', 'Product Architecture'] },
  { icon: GitBranch, label: 'LEADERSHIP', items: ['Technical Strategy', 'Architecture Reviews', 'Hiring', 'Mentoring', 'Delivery Management'] },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          if (entry.target.id) setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('.reveal, section[id]').forEach((el) => observer.observe(el));
    const parallax = document.querySelector<HTMLElement>('.hero-orb');
    const onMove = (event: MouseEvent) => {
      if (!parallax || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const x = (event.clientX / window.innerWidth - 0.5) * 22;
      const y = (event.clientY / window.innerHeight - 0.5) * 22;
      parallax.style.setProperty('--mx', `${x}px`);
      parallax.style.setProperty('--my', `${y}px`);
    };
    window.addEventListener('mousemove', onMove);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('mousemove', onMove); observer.disconnect(); };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText('mailbox.anda@gmail.com'); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { window.location.href = 'mailto:mailbox.anda@gmail.com'; }
  };

  const nav = [['home', 'Home'], ['about', 'About'], ['work', 'Work'], ['experience', 'Experience'], ['capabilities', 'Capabilities'], ['contact', 'Contact']];

  return (
    <div className="site-shell">
      <div className="noise" aria-hidden="true" />
      <header className={scrolled ? 'topbar topbar-scrolled' : 'topbar'}>
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">CF</span><span>candra<span className="brand-dot">.</span></span></a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          {nav.map(([id, label]) => <a key={id} className={activeSection === id ? 'nav-link active' : 'nav-link'} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="mailto:mailbox.anda@gmail.com">Let’s talk <ArrowUpRight size={14} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-grid" />
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR THE RIGHT OPPORTUNITY <span className="eyebrow-line" /></div>
            <p className="hero-kicker">TECHNICAL LEADER · BACKEND ARCHITECT</p>
            <h1>I build systems<br />that <span className="gradient-text">scale with purpose.</span></h1>
            <p className="hero-lede">I’m Candra — an engineer, architect, and technical leader who turns complex problems into reliable products, resilient platforms, and teams that deliver.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowDown size={16} /></a>
              <a className="button button-ghost" href="https://www.linkedin.com/in/candra-t-fahmi-089990114" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a>
            </div>
            <div className="hero-meta"><span><span className="meta-line" /> BASED IN INDONESIA</span><span>12+ YEARS BUILDING SOFTWARE</span></div>
          </div>
          <div className="hero-art" aria-label="Abstract architecture visualization">
            <div className="hero-orb"><div className="orb-core" /><div className="orb-ring ring-one" /><div className="orb-ring ring-two" /><div className="orb-ring ring-three" /><span className="orb-label label-top">SYSTEMS THINKING</span><span className="orb-label label-bottom">ENGINEERED FOR CHANGE</span><span className="orb-cross cross-one">+</span><span className="orb-cross cross-two">+</span></div>
            <div className="floating-card card-top"><Activity size={15} /><span>Reliable by design</span><i /></div>
            <div className="floating-card card-bottom"><Terminal size={15} /><span>Build · Measure · Improve</span></div>
            <div className="art-caption">FIG. 01 — ENGINEERING IN MOTION</div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><div className="scroll-track"><i /></div></a>
        </section>

        <section className="proof-strip" aria-label="Selected impact">
          <div className="proof-inner">
            <div className="proof-item"><strong>99.99<span>%</span></strong><small>CORE SERVICE AVAILABILITY</small></div>
            <div className="proof-item"><strong>~30<span>%</span></strong><small>CLOUD COST REDUCTION</small></div>
            <div className="proof-item"><strong>1 day <span>→</span> 5 sec</strong><small>SCREENING EXECUTION TIME</small></div>
            <div className="proof-item"><strong>~5<span>M</span></strong><small>PLATFORM USERS SUPPORTED</small></div>
          </div>
          <p className="proof-note">Selected outcomes from engineering work at Tokocrypto. Figures are approximate where indicated.</p>
        </section>

        <section className="section section-wrap about-section" id="about">
          <div className="section-heading reveal"><span className="section-index">01 / THE PERSON</span><h2>Engineering is more<br />than writing code<span className="accent">.</span></h2></div>
          <div className="about-layout">
            <div className="about-main reveal"><p className="big-statement">I connect <em>technical depth</em> with product thinking and pragmatic leadership.</p><p>Over 12 years, I’ve worked across mobile, backend engineering, fintech, crypto, cloud infrastructure, and now AI-driven product development. I enjoy understanding the whole system: the business problem, the architecture behind it, the people building it, and what happens in production.</p><p>My approach is hands-on and outcome-oriented. I care about clear ownership, simple designs that hold up under pressure, and engineering decisions that make products better over time.</p></div>
            <div className="about-aside reveal"><div className="aside-card"><span className="aside-label">CURRENT FOCUS</span><div className="focus-row"><BrainCircuit /><div><b>AI-powered products</b><small>RAG · agents · AI-assisted workflows</small></div></div><div className="focus-row"><Server /><div><b>Backend platforms</b><small>Architecture · reliability · scale</small></div></div><div className="focus-row"><UsersIcon /><div><b>Engineering leadership</b><small>People · practices · execution</small></div></div></div><div className="education-line"><span>EDUCATION</span><b>B.Sc. Computer Science</b><small>Universitas Muhammadiyah Malang · GPA 3.82</small></div></div>
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="section-wrap">
            <div className="section-heading reveal"><span className="section-index">02 / SELECTED WORK</span><h2>Things I build<br />and explore<span className="accent">.</span></h2><p className="heading-aside">A selection of products, engineering tools, and technical explorations across backend systems and AI.</p></div>
            <div className="project-grid">
              {projects.map((project) => <article className="project-card reveal" key={project.number}>
                <div className={`project-visual visual-${project.visual}`}>
                  <span className="project-number">PROJECT {project.number}</span>
                  {project.visual === 'identity-panel' && <div className="visual-identity"><div className="identity-flow"><div className="identity-step"><span>01</span><b>TRUSTED IDENTITY</b><small>Verified principal</small></div><div className="identity-arrow">→</div><div className="identity-step identity-policy"><span>02</span><b>POLICY ENGINE</b><small>Default deny · RBAC</small></div><div className="identity-arrow">→</div><div className="identity-step"><span>03</span><b>RESOURCE ACCESS</b><small>Tenant-aware checks</small></div></div><div className="identity-caption"><ShieldCheck size={15}/> AUTHORIZATION BEFORE EXECUTION</div></div>}
                  {project.visual === 'onchain-panel' && <div className="onchain-illustration" aria-hidden="true"><div className="onchain-network"><span className="chain-node node-left"><ShieldCheck size={22}/></span><span className="chain-node node-top"><Network size={20}/></span><span className="chain-node node-right"><ShieldCheck size={22}/></span><span className="chain-node node-bottom"><Network size={20}/></span><span className="chain-hub"><Network size={38}/></span><i className="chain-link link-a"/><i className="chain-link link-b"/><i className="chain-link link-c"/><i className="chain-link link-d"/><i className="chain-pulse pulse-a"/><i className="chain-pulse pulse-b"/></div><div className="onchain-caption"><span/> EVM NETWORK SECURITY <span/></div></div>}
                  {project.visual === 'market' && <div className="market-visual"><div className="market-bars">{[28,48,38,70,52,86,60,96,72,112,83,128,94,108].map((h,i)=><i key={i} style={{height:h}} />)}</div><div className="market-line" /><span>ORDER FLOW / LIVE</span></div>}
                  {project.visual === 'rag' && <div className="rag-visual"><div className="rag-node node-a">SOURCE</div><div className="rag-node node-b">RETRIEVE</div><div className="rag-node node-c">CONTEXT</div><div className="rag-node node-d">ANSWER</div><div className="rag-connect" /></div>}
                  {project.visual === 'agents' && <div className="agent-visual"><div className="agent-center"><BrainCircuit size={34} /></div>{['RESEARCH','PLAN','BUILD','REVIEW'].map((v,i)=><span className={`agent-label agent-${i}`} key={v}>{v}</span>)}</div>}
                  {project.visual === 'ofreen' && <div className="ofreen-visual"><span className="ofreen-symbol">o</span><span>IDEAS INTO ACTION</span><div className="ofreen-pill">MARKETPLACE / 01</div></div>}
                  {project.visual === 'engine' && <div className="engine-visual"><span>8,000,000</span><small>ORDERS / SEC*</small><div className="engine-track"><i /></div><small>*TEST BENCHMARK · RUST</small></div>}
                </div>
                <div className="project-info"><div className="project-meta"><span className="project-type">{project.type}</span><span className={`repo-badge ${project.visibility === 'PUBLIC REPO' ? 'repo-public' : project.visibility === 'PRIVATE REPO' ? 'repo-private' : 'repo-other'}`}>{project.visibility}</span></div><h3>{project.name}</h3><p>{project.description}</p><div className="project-footer"><div className="tag-list">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>{project.href ? <a href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} ${project.visibility === 'PUBLIC REPO' ? 'repository' : 'website'}`}><ArrowUpRight size={19} /></a> : <span className="project-no-link" aria-label="No public link"><LockKeyhole size={15} /></span>}</div></div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section section-wrap experience-section" id="experience">
          <div className="section-heading reveal"><span className="section-index">03 / THE JOURNEY</span><h2>Built through<br />real-world problems<span className="accent">.</span></h2></div>
          <div className="timeline">
            {timeline.map((item, i)=><article className="timeline-item reveal" key={item.period}><div className="timeline-period">{item.period}</div><div className="timeline-marker"><i /></div><div className="timeline-content"><span>{item.company}</span><h3>{item.role}</h3><p>{item.text}</p></div><div className="timeline-count">0{i+1}</div></article>)}
          </div>
        </section>

        <section className="section capability-section" id="capabilities">
          <div className="section-wrap">
            <div className="section-heading reveal"><span className="section-index">04 / WHAT I BRING</span><h2>From architecture<br />to execution<span className="accent">.</span></h2><p className="heading-aside">I work across the layers that turn an idea into a dependable product.</p></div>
            <div className="capability-grid">{capabilities.map(({icon: Icon,title,text},i)=><article className="capability-card reveal" key={title}><div className="capability-top"><Icon size={21}/><span>0{i+1}</span></div><h3>{title}</h3><p>{text}</p><div className="capability-rule" /></article>)}</div>
            <div className="skills-panel reveal"><div className="skills-head"><span className="section-index">TECHNICAL TOOLKIT</span><p>Tools are important. Knowing when and why to use them matters more.</p></div><div className="skills-grid">{skillGroups.map(({icon:Icon,label,items})=><div className="skill-group" key={label}><div className="skill-label"><Icon size={15}/>{label}</div><div className="skill-pills">{items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div></div>
          </div>
        </section>

        <section className="section impact-section section-wrap">
          <div className="impact-card reveal"><div><span className="section-index">HOW I THINK</span><h2>Make it work.<br /><em>Make it reliable.</em><br />Make it better.</h2></div><div className="impact-points"><div><Zap /><span><b>Pragmatic over complicated</b><small>Choose the simplest design that meets the real requirement.</small></span></div><div><ShieldCheck /><span><b>Reliability is a feature</b><small>Design for failure, observability, and safe change.</small></span></div><div><Sparkles /><span><b>Stay curious, keep shipping</b><small>Explore new tools, validate ideas, and learn from outcomes.</small></span></div></div><div className="impact-decoration">CF<span> / 2026</span></div></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="section-index reveal">05 / START A CONVERSATION</span>
            <h2 className="reveal">Have a complex problem<br />worth <span className="gradient-text">solving?</span></h2>
            <p className="contact-copy reveal">I’m open to conversations about senior backend engineering, staff-level roles, architecture, and meaningful product challenges.</p>
            <div className="contact-actions reveal"><a className="button button-primary" href="mailto:mailbox.anda@gmail.com">Get in touch <ArrowUpRight size={17}/></a><button className="button button-ghost" onClick={copyEmail}><Mail size={16}/>{copied ? 'Email copied' : 'Copy email'}</button></div>
            <div className="contact-links reveal"><a href="https://www.linkedin.com/in/candra-t-fahmi-089990114" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a><a href="https://github.com/silencebeat" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a><a href="mailto:mailbox.anda@gmail.com"><Mail size={17}/> Email <ArrowUpRight size={13}/></a></div>
          </div>
        </section>
      </main>
      <footer className="footer"><div className="section-wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark">CF</span><span>candra<span className="brand-dot">.</span></span></a><span>© 2026 Candra Triyadi Fahmi</span><a href="#home">BACK TO TOP ↑</a></div></footer>
    </div>
  );
}

function UsersIcon() {
  return <Boxes />;
}

export default App;