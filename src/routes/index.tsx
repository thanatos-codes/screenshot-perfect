import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, ArrowDown, Download, Github, Linkedin, Mail, Menu, X, Code2, Globe, FileText, Braces, Terminal, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { portfolio as p } from '@/data/portfolio';
import { prepareContact } from '@/lib/contact';

export const Route = createFileRoute('/')({
  component: Index,
  head: () => ({
    meta: [
      { title: 'Nabhan — Web Developer & Programmer' },
      { name: 'description', content: 'Meet Nabhan, a web developer and Python & C programmer. Explore his skills, project portfolio, and development services.' },
      { property: 'og:title', content: 'Nabhan — Web Developer & Programmer' },
      { property: 'og:description', content: 'Thoughtful websites, practical programming, and a detail-oriented approach. Explore Nabhan’s portfolio.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: '/' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: '/' }],
  }),
});

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.5 }}>{children}</motion.div>;
}

function CategoryIcon({ kind, size = 21 }: { kind: string; size?: number }) {
  const Icon = kind === 'web' ? Globe : kind === 'code' ? Code2 : FileText;
  return <Icon size={size} aria-hidden="true" />;
}

function SocialLinks() {
  return <>
    {[{ name: 'GitHub', Icon: Github, url: p.github }, { name: 'LinkedIn', Icon: Linkedin, url: p.linkedin }, { name: 'Email', Icon: Mail, url: p.email ? `mailto:${p.email}` : null }].map(({ name, Icon, url }) => url ?
      <Button key={name} variant="social" size="icon" asChild><a href={url} aria-label={name} title={name}><Icon size={18} /></a></Button> :
      <span key={name} title={`${p.labels.placeholder} ${name} not provided`}><Button variant="social" size="icon" disabled aria-label={`${name} — not provided`}><Icon size={18} /></Button></span>)}
  </>;
}

function SectionHeader({ section }: { section: 'skills' | 'projects' | 'services' }) {
  const content = p.sections[section];
  return <div className="section-header"><div><div className="eyebrow">{content.eyebrow}</div><h2 className="section-heading">{content.title}</h2></div><p className="section-copy">{content.description}</p></div>;
}

function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState('');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const result = prepareContact({ name: form.get('name'), email: form.get('email'), message: form.get('message') });
    setStatus('');
    if (result.status === 'invalid') {
      const next: Record<string, string> = {};
      for (const issue of result.issues) { const field = issue.path[0]; if (typeof field === 'string') next[field] = issue.message; }
      setErrors(next);
      return;
    }
    setErrors({});
    setStatus(p.labels.unsent);
  }
  return <form className="contact-form space-y-6" onSubmit={submit} noValidate>
    <div className="grid gap-5 sm:grid-cols-2">
      <div><label htmlFor="name">{p.labels.name}</label><Input id="name" name="name" autoComplete="name" maxLength={100} placeholder={p.labels.namePlaceholder} aria-invalid={Boolean(errors['name'])} aria-describedby={errors['name'] ? 'name-error' : undefined} />{errors['name'] && <p className="form-error" id="name-error">{errors['name']}</p>}</div>
      <div><label htmlFor="email">{p.labels.email}</label><Input id="email" name="email" type="email" autoComplete="email" maxLength={255} placeholder={p.labels.emailPlaceholder} aria-invalid={Boolean(errors['email'])} aria-describedby={errors['email'] ? 'email-error' : undefined} />{errors['email'] && <p className="form-error" id="email-error">{errors['email']}</p>}</div>
    </div>
    <div><label htmlFor="message">{p.labels.message}</label><Textarea id="message" name="message" maxLength={1000} placeholder={p.labels.messagePlaceholder} aria-invalid={Boolean(errors['message'])} aria-describedby={errors['message'] ? 'message-error' : undefined} />{errors['message'] && <p className="form-error" id="message-error">{errors['message']}</p>}</div>
    {status && <p role="status" className="form-status">{status}</p>}
    <Button variant="portfolio" size="lg" type="submit" className="h-12">{p.labels.send}<Send /></Button>
  </form>;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-20% 0px -55% 0px', threshold: 0 });
    for (const name of ['home', ...p.nav.map(n => n.toLowerCase())]) { const section = document.getElementById(name); if (section) observer.observe(section); }
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    function close(event: KeyboardEvent) { if (event.key === 'Escape') setMenuOpen(false); }
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, []);
  return <>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-background focus:p-3">Skip to content</a>
    <header className="site-header">
      <div className="page-container flex h-full items-center justify-between gap-5">
        <a className="brand" href="#home" aria-label="Nabhan home">{p.name}<span className="brand-dot">.</span></a>
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">{p.nav.map(name => <a key={name} href={`#${name.toLowerCase()}`} className={`nav-link ${active === name.toLowerCase() ? 'active' : ''}`} aria-current={active === name.toLowerCase() ? 'location' : undefined}>{name}</a>)}</nav>
        <div className="flex items-center gap-2"><Button variant="portfolio" asChild className="hidden h-10 px-5 sm:inline-flex"><a href="#contact">{p.labels.contact}<ArrowUpRight /></a></Button><Button variant="social" size="icon" className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation">{menuOpen ? <X /> : <Menu />}</Button></div>
      </div>
      {menuOpen && <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-nav md:hidden">{p.nav.map(name => <a key={name} href={`#${name.toLowerCase()}`} className={`nav-link ${active === name.toLowerCase() ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>{name}</a>)}</nav>}
    </header>
    <main id="main">
      <section id="home" aria-label="Introduction" className="page-container hero">
        <Reveal><div className="eyebrow">{p.eyebrow}</div><h1>Hi, I'm<br /><span>{p.name}.</span></h1><p className="hero-role">{p.title}</p><p className="hero-intro">{p.intro}</p><div className="hero-actions"><Button variant="portfolio" size="lg" className="h-12 px-6" asChild><a href="#projects">{p.labels.work}<ArrowUpRight /></a></Button>{p.cvUrl ? <Button variant="portfolioOutline" size="lg" className="h-12 px-6" asChild><a href={p.cvUrl} download>{p.labels.cv}<Download /></a></Button> : <span title={p.labels.cvMissing}><Button variant="portfolioOutline" size="lg" className="h-12 px-6" disabled>{p.labels.cv}<Download /></Button></span>}</div><div className="hero-socials"><SocialLinks /></div></Reveal>
        <Reveal className="portrait-wrap"><img className="portrait" src={p.portrait} alt={p.portraitAlt} width={400} height={400} fetchPriority="high" /><div className="portrait-caption"><span>{p.labels.photoCaption}</span><Code2 size={16} /></div></Reveal>
      </section>
      <div className="tech-ribbon"><div className="page-container tech-ribbon-inner"><span className="tech-ribbon-label">My everyday toolkit</span>{[{ name: 'HTML', Icon: Code2 }, { name: 'CSS', Icon: Braces }, { name: 'JavaScript', Icon: Code2 }, { name: 'Python', Icon: Terminal }, { name: 'C', Icon: Braces }, { name: 'MS Office', Icon: FileText }].map(({ name, Icon }) => <span key={name} className="tech-item"><Icon size={18} />{name}</span>)}</div></div>
      <section id="about" className="section"><Reveal className="page-container about-layout"><div><div className="eyebrow">{p.sections.about.eyebrow}</div><h2 className="section-heading about-heading whitespace-pre-line">{p.sections.about.title}</h2></div><div className="space-y-5">{p.about.map(text => <p className="section-copy" key={text}>{text}</p>)}<a href="#contact" className="inline-flex items-center gap-2 text-sm text-accent">Let’s connect<ArrowRight size={16} /></a></div></Reveal></section>
      <section id="skills" className="section section-tinted"><div className="page-container"><Reveal><SectionHeader section="skills" /></Reveal><div className="grid gap-5 md:grid-cols-3">{p.skills.map(skill => <Reveal key={skill.title} className="skill-card"><div className="icon-box"><CategoryIcon kind={skill.icon} /></div><h3>{skill.title}</h3><p className="section-copy mt-3 text-xs">{skill.description}</p><div className="skill-tags">{skill.items.map(item => <span key={item} className="tech-tag">{item}</span>)}</div></Reveal>)}</div></div></section>
      <section id="projects" className="section"><div className="page-container"><Reveal><SectionHeader section="projects" /></Reveal><div className="grid gap-5 md:grid-cols-3">{p.projects.map(project => <Reveal key={project.title} className="project-card"><img className="project-image" src={project.image} alt={project.alt} loading="lazy" width={800} height={480} /><div className="project-body"><div className="placeholder-label">{p.labels.placeholder} / Project preview</div><h3>{project.title.replace('[PLACEHOLDER] ', '')}</h3><p className="section-copy text-xs">{project.description}</p><div className="skill-tags">{project.tags.map(tag => <span key={tag} className="tech-tag">{tag}</span>)}</div><div className="project-links"><Button variant="social" size="sm" disabled title="[PLACEHOLDER] Live demo not provided" className="px-0">Live demo<ArrowUpRight /></Button><Button variant="social" size="sm" disabled title="[PLACEHOLDER] GitHub link not provided" className="px-0"><Github />GitHub</Button></div></div></Reveal>)}</div></div></section>
      <section id="services" className="section border-t border-border"><div className="page-container"><Reveal><SectionHeader section="services" /></Reveal><div className="grid gap-5 md:grid-cols-3">{p.services.map((service, index) => <Reveal key={service.title} className="service-card"><div className="flex items-center justify-between"><div className="icon-box"><CategoryIcon kind={service.icon} /></div><span className="section-number">0{index + 1}</span></div><h3>{service.title}</h3><p className="section-copy mt-3 text-xs">{service.description}</p><a href="#contact" aria-label={`Discuss ${service.title}`} className="mt-6 inline-flex items-center gap-2 text-xs text-accent">Let’s talk<ArrowUpRight size={15} /></a></Reveal>)}</div></div></section>
      <section id="contact" className="section section-tinted"><div className="page-container contact-layout"><Reveal><div className="eyebrow">{p.sections.contact.eyebrow}</div><h2 className="section-heading whitespace-pre-line">{p.sections.contact.title}</h2><p className="section-copy mt-5 max-w-sm">{p.sections.contact.description}</p><div className="mt-7">{[{ label: 'Email', value: p.email, Icon: Mail }, { label: 'LinkedIn', value: p.linkedin, Icon: Linkedin }, { label: 'GitHub', value: p.github, Icon: Github }].map(({ label, value, Icon }) => <div key={label} className="contact-detail"><Icon /><div><div className="contact-detail-label">{label}</div><div className="contact-detail-value">{value || `${p.labels.placeholder} ${label.toLowerCase()} ${label === 'Email' ? 'address' : 'profile'}`}</div></div></div>)}</div></Reveal><Reveal><ContactForm /></Reveal></div></section>
    </main>
    <footer className="site-footer"><div className="page-container flex flex-wrap items-center justify-between gap-5"><a href="#home" className="brand text-xl">{p.name}<span className="brand-dot">.</span></a><p className="text-xs text-muted-foreground">© {new Date().getUTCFullYear()} {p.name}. All rights reserved.</p><div className="flex items-center gap-2"><SocialLinks /><Button variant="portfolioOutline" size="icon" asChild><a href="#home" aria-label="Back to top" title="Back to top"><ArrowDown className="rotate-180" /></a></Button></div></div></footer>
  </>;
}
