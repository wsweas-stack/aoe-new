import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  navigation,
  siteDescription,
  featuredArticles,
  technologyArticles,
  cultureArticles,
  culturePageArticles,
  testimonials,
  events,
  libraryBooks,
  pageMeta
} from './data/content';
import type { Article, PageMeta } from './data/content';

const HeroOrb = lazy(() => import('./components/HeroOrb'));

// Editorial photography sourced from Unsplash (image credits are documented in IMAGE-CREDITS.md).
const photos = {
  studio: 'https://images.unsplash.com/photo-1755520795091-adf1f3f307e0?auto=format&fit=crop&w=1100&q=82',
  gallery: 'https://images.unsplash.com/photo-1774514580599-c3dae376348e?auto=format&fit=crop&w=1100&q=82',
  art: 'https://images.unsplash.com/photo-1771440047988-766001f543a6?auto=format&fit=crop&w=1100&q=82',
  collage: 'https://images.unsplash.com/photo-1765758014805-a7a6cc272982?auto=format&fit=crop&w=1100&q=82',
  books: 'https://images.unsplash.com/photo-1769490314531-759457a659db?auto=format&fit=crop&w=900&q=82',
  shelves: 'https://images.unsplash.com/photo-1739471781789-4cfc182f3441?auto=format&fit=crop&w=900&q=82',
  bookRow: 'https://images.unsplash.com/photo-1760688352677-7808917e2a10?auto=format&fit=crop&w=900&q=82',
  team: 'https://images.unsplash.com/photo-1758876203026-99a024dc43b9?auto=format&fit=crop&w=1100&q=82',
  tech: 'https://images.unsplash.com/photo-1759844197486-5b3612c7d534?auto=format&fit=crop&w=1100&q=82',
  event: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1100&q=82',
  conference: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1100&q=82',
  performance: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=82'
};

const visualPhotos: Record<string, string> = {
  orbit: photos.studio, idea: photos.collage, future: photos.team, wave: photos.gallery,
  network: photos.studio, signal: photos.tech, art: photos.gallery, ornament: photos.art, book: photos.bookRow
};

function PhotoImage({ photo, alt, className = '', priority = false, sizes = '(max-width: 700px) 90vw, 45vw' }: { photo: string; alt: string; className?: string; priority?: boolean; sizes?: string }) {
  const sized = (width: number) => photo.replace(/w=\d+/, `w=${width}`).replace(/q=\d+/, 'q=76');
  return <img className={className} src={sized(priority ? 1200 : 900)} srcSet={`${sized(480)} 480w, ${sized(720)} 720w, ${sized(900)} 900w, ${sized(1200)} 1200w`} sizes={sizes} alt={alt} width="1200" height="800" loading={priority ? 'eager' : 'lazy'} decoding="async" fetchPriority={priority ? 'high' : 'auto'} />;
}
import './styles/tokens.css';
import './styles/base.css';
import './styles/motion.css';
import './styles/themes.css';
import './styles/typography.css';

function ArrowIcon({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function MenuIcon({ open }: { open: boolean }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={open ? 'M5 5l14 14M19 5L5 19' : 'M4 7h16M4 12h16M4 17h16'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>;
}

type RevealProps = React.PropsWithChildren<{ className?: string; delay?: number; variant?: 'rise' | 'fade' | 'scale'; as?: React.ElementType; once?: boolean }>;
function Reveal({ children, className = '', delay = 0, variant = 'rise', as: Tag = 'div', once = true }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const RenderTag: any = Tag;
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      node.classList.add('is-visible');
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          if (once) observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -3% 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);
  return <RenderTag ref={ref as React.Ref<any>} className={`reveal reveal--${variant} ${className}`} style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}>{children}</RenderTag>;
}

function Counter({ label, value = 1 }: { label: string; value?: number }) {
  const [count, setCount] = useState(0);
  const [counted, setCounted] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!('IntersectionObserver' in window)) { setCount(value); setCounted(true); return; }
    let frame = 0;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setCounted(true);
      const start = performance.now();
      const duration = reduce ? 1 : 900;
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      observer.disconnect();
    }, { threshold: 0.6 });
    observer.observe(node);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);
  return <div ref={ref} className={`stat ${counted ? 'is-counted' : ''}`}><strong className="stat__number" dir="ltr" aria-label={`${count} زائد`}>{count}<span>+</span></strong><span className="stat__label">{label}</span><i className="stat__track" aria-hidden="true" /></div>;
}

function BrandWordmark() {
  return (
    <a className="brand-wordmark" href="/" aria-label="الاقتصاد البرتقالي العربي - الرئيسية">
      <img className="brand-wordmark__logo" src="/images/لوجو-الاقتصاد.png" alt="الاقتصاد البرتقالي العربي" />
    </a>
  );
}

function normalizePath(path: string) {
  let decodedPath = path;
  try {
    decodedPath = decodeURI(path);
  } catch {
    // Keep the original path if it contains malformed URI characters.
  }

  if (!decodedPath || decodedPath === '/' || /^\/(?:index\.html?)?$/i.test(decodedPath)) return '/';
  return `/${decodedPath.split('/').filter(Boolean).join('/')}/`;
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const currentPath = normalizePath(window.location.pathname);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 18);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);
  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="header-inner shell">
        <BrandWordmark />
        <nav className={`main-nav ${menuOpen ? 'main-nav--open' : ''}`} aria-label="القائمة الرئيسية">
          {navigation.map((item) => {
            const isActive = currentPath === normalizePath(item.href);
            return (
              <a key={item.href} href={item.href} className={isActive ? 'is-active' : ''} aria-current={isActive ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            );
          })}
        </nav>
        <div className="header-actions">
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}>
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>
    </header>
  );
}

function ButtonLink({ href, children, variant = 'primary', className = '' }: React.PropsWithChildren<{ href: string; variant?: 'primary' | 'outline' | 'ghost'; className?: string }>) {
  return <a className={`button button--${variant} ${className}`} href={href}>{children}<ArrowIcon /></a>;
}

function SectionHeading({ kicker, title, number, align = 'right', description }: { kicker: string; title: string; number?: string; align?: 'right' | 'center'; description?: string }) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <div className="section-heading__eyebrow"><span className="section-heading__line"/><span>{kicker}</span>{number && <b>{number}</b>}</div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ArticleVisual({ type = 'orbit', className = '' }: { type?: string; className?: string }) {
  const variant = `visual visual--${type}`;
  return (
    <div className={`${variant} ${className}`} aria-hidden="true">
      <span className="visual__orbit visual__orbit--one" />
      <span className="visual__orbit visual__orbit--two" />
      <span className="visual__core" />
      <span className="visual__spark visual__spark--one" />
      <span className="visual__spark visual__spark--two" />
      <span className="visual__grid" />
    </div>
  );
}

function ArticleCard({ article, compact = false, index = 0 }: { article: Article; compact?: boolean; index?: number }) {
  const visual = article.visual || ['orbit', 'idea', 'future'][index % 3];
  const image = visualPhotos[visual] || photos.studio;
  return (
    <a className={`article-card ${compact ? 'article-card--compact' : ''}`} href={article.href || '/صحافة-الاقتصاد-البرتقالي/'}>
      <div className={`article-card__visual article-card__visual--${visual}`}>
        <PhotoImage photo={image} alt={`صورة تحريرية عن ${article.title}`} sizes="(max-width: 760px) 90vw, 34vw" />
        <span className="article-card__image-shade" />
        <span className="article-card__number">{article.number || String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="article-card__body">
        <div className="article-card__meta"><span>{article.category || 'الاقتصاد البرتقالي'}</span><span className="article-card__arrow"><ArrowIcon /></span></div>
        <h3 dir="rtl" lang="ar"><bdi>{article.title}</bdi></h3>
      </div>
    </a>
  );
}

function NativeSlider({ children, label = 'محتوى متحرك', className = '' }: React.PropsWithChildren<{ label?: string; className?: string }>) {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);

  const move = (direction: 1 | -1) => {
    const slider = sliderRef.current;
    if (!slider) return;
    const firstItem = slider.firstElementChild as HTMLElement | null;
    const gap = Number.parseFloat(window.getComputedStyle(slider).columnGap || '24') || 24;
    const distance = (firstItem?.getBoundingClientRect().width || slider.clientWidth * 0.31) + gap;
    const atStart = slider.scrollLeft <= 1;
    const atEnd = slider.scrollLeft >= slider.scrollWidth - slider.clientWidth - 1;

    if (direction === 1 && atEnd) {
      slider.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (direction === -1 && atStart) {
      slider.scrollTo({ left: slider.scrollWidth, behavior: 'smooth' });
    } else {
      slider.scrollBy({ left: distance * direction, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (paused) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;
    const timer = window.setInterval(() => move(1), 4500);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div className={`slider-shell ${className}`}>
      <div className="slider-controls" aria-label="أزرار التحكم بالسلايدر">
        <button type="button" onClick={() => move(-1)} aria-label="الشريحة السابقة"><ArrowIcon className="arrow-flip" /></button>
        <button type="button" onClick={() => move(1)} aria-label="الشريحة التالية"><ArrowIcon /></button>
      </div>
      <div
        ref={sliderRef}
        className="native-slider"
        role="region"
        aria-label={label}
        tabIndex={0}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') move(1);
          if (event.key === 'ArrowLeft') move(-1);
        }}
      >
        {children}
      </div>
    </div>
  );
}

function CultureSlider({ items }: { items: Article[] }) {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const scrollToIndex = (index: number) => {
    const slider = sliderRef.current;
    const card = slider?.children[index] as HTMLElement | undefined;
    if (!slider || !card) return;
    const sliderRect = slider.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    slider.scrollTo({ left: slider.scrollLeft + cardRect.left - sliderRect.left, behavior: 'smooth' });
    setActive(index);
  };

  const move = (direction: 1 | -1) => {
    scrollToIndex((active + direction + items.length) % items.length);
  };

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActive((current) => {
        const next = (current + 1) % items.length;
        scrollToIndex(next);
        return next;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, items.length]);

  return (
    <div
      className="culture-page-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="culture-slider-toolbar">
        <div className="culture-slider-progress" aria-hidden="true"><span style={{ width: `${((active + 1) / items.length) * 100}%` }} /></div>
        <span className="culture-slider-count" dir="ltr">{String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
        <div className="slider-controls">
          <button type="button" onClick={() => move(-1)} aria-label="المقال السابق"><ArrowIcon className="arrow-flip" /></button>
          <button type="button" onClick={() => move(1)} aria-label="المقال التالي"><ArrowIcon /></button>
        </div>
      </div>
      <div
        ref={sliderRef}
        className="native-slider culture-native-slider"
        role="region"
        aria-label="سلايدر مقالات الثقافة والفن"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') move(1);
          if (event.key === 'ArrowLeft') move(-1);
        }}
      >
        {items.map((article, index) => (
          <Reveal key={article.title} delay={(index % 3) * 70}>
            <ArticleCard article={article} index={index} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-shell shell">
        <div className="hero-copy">
          <Reveal delay={80}><h1 id="hero-title" dir="rtl" lang="ar">نحو اقتصاد عربي<br /><em>قائم على الإبداع</em></h1></Reveal>
          <Reveal delay={160}><p className="hero-description">{siteDescription}</p></Reveal>
          <Reveal delay={220} className="hero-cta"><ButtonLink href="/من-نحن/">اكتشف من نحن</ButtonLink></Reveal>
          <Reveal delay={260} className="hero-stats">
            <div className="stats-grid">
              <Counter label="شريك دائم" value={50} />
              <Counter label="دول عربية" value={10} />
              <Counter label="مشروع ناشئ" value={200} />
              <Counter label="مندوب ومبدع" value={250} />
            </div>
          </Reveal>
        </div>
        <div className="hero-art" aria-label="تكوين بصري تفاعلي">
          <div className="hero-art__halo" />
          <div className="hero-photo hero-photo--one"><PhotoImage photo={photos.studio} alt="مساحة عمل إبداعية معاصرة" priority sizes="(max-width: 760px) 70vw, 28vw" /></div>
          <div className="hero-photo hero-photo--two"><PhotoImage photo={photos.gallery} alt="مساحة فنية وثقافية معاصرة" sizes="(max-width: 760px) 50vw, 22vw" /></div>
          <Suspense fallback={<div className="hero-orb-fallback" aria-hidden="true" />}><HeroOrb /></Suspense>
          <span className="hero-art__ring" />
        </div>
      </div>
      <div className="hero-featured shell">
        <div className="hero-featured__label"><span>اقرأ الآن</span></div>
        <div className="featured-ticker" aria-label="المقالات المميزة">
          <div className="featured-ticker__track">
            {[...featuredArticles, ...featuredArticles].map((article, index) => <a key={`${article.number}-${index}`} href={article.href}><b>{article.number}</b><span>{article.title}</span><ArrowIcon /></a>)}
          </div>
        </div>
      </div>
      <Wave />
    </section>
  );
}

function Wave() {
  return (
    <div className="wave-divider" aria-hidden="true">
      <svg viewBox="0 0 1440 130" preserveAspectRatio="none"><path className="wave-path wave-path--back" d="M0 54C190 100 336 100 510 54S830 3 1010 48s290 76 430 24v58H0Z"/><path className="wave-path wave-path--front" d="M0 86c185-55 330-48 500-10s295 60 468 12 300-60 472-25v67H0Z"/></svg>
    </div>
  );
}

function CompaniesSection() {
  return (
    <section className="section section--companies shell" id="our-companies">
      <Reveal><div className="section-topline"><SectionHeading kicker="شركاتنا" title="شركاتنا" number="01" /><ButtonLink href="/شركاتنا/" variant="outline" className="button--orange">عرض شركاتنا</ButtonLink></div></Reveal>
      <Reveal delay={100}>
        <div className="company-gallery" aria-label="مقالات الشركات والتكنولوجيا">
          {technologyArticles.map((article, index) => <ArticleCard key={article.title} article={article} index={index} />)}
        </div>
      </Reveal>
    </section>
  );
}

function PressSection() {
  const [lead, ...rest] = featuredArticles;
  return (
    <section className="section section--press shell" id="press">
      <Reveal><SectionHeading kicker="صحافة الاقتصاد البرتقالي" title="صحافة الاقتصاد البرتقالي" number="02"  /></Reveal>
      <div className="press-layout">
        <Reveal className="press-lead" delay={70}>
          <a href={lead.href} className="press-lead__link">
            <PhotoImage className="press-lead__image" photo={photos.collage} alt="مساحة فنية تجمع التصميم والثقافة والإبداع" sizes="(max-width: 760px) 94vw, 56vw" />
            <span className="press-lead__image-shade" />
            <div className="press-lead__content"><span className="press-category">{lead.category}</span><span className="press-lead__number">{lead.number}</span><h3>{lead.title}</h3><span className="press-read">اقرأ المقال <ArrowIcon /></span></div>
          </a>
        </Reveal>
        <div className="press-list">
          {rest.map((article, index) => <Reveal key={article.number} delay={120 + index * 80}><a href={article.href} className="press-list__item"><span className="press-list__number">{article.number}</span><div><small>{article.category}</small><h3>{article.title}</h3></div><ArrowIcon /></a></Reveal>)}
        </div>
      </div>
    </section>
  );
}

function TechnologySection() {
  return (
    <section className="section section--technology" id="technology">
      <div className="tech-grid-bg" aria-hidden="true" />
      <div className="shell">
        <Reveal><div className="section-topline"><SectionHeading kicker="الابتكار والتكنولوجيا" title="الابتكار والتكنولوجيا" number="03" /><ButtonLink href="/الابتكار-والتكنولوجيا/" variant="outline">معرفة المزيد</ButtonLink></div></Reveal>
        <div className="tech-list">
          {technologyArticles.map((article, index) => (
            <Reveal key={article.title} delay={index * 90}>
              <a className="tech-row" href={article.href}>
                <span className="tech-row__index">0{index + 1}</span>
                <span className="tech-row__visual"><PhotoImage photo={visualPhotos[article.visual || 'network'] || photos.team} alt="" sizes="(max-width: 760px) 32vw, 180px" /></span>
                <h3>{article.title}</h3>
                <span className="tech-row__action"><ArrowIcon /></span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CultureSection() {
  const [visible, setVisible] = useState(3);
  return (
    <section className="section section--culture shell" id="culture">
      <div className="culture-ornament" aria-hidden="true">✳</div>
      <Reveal><SectionHeading kicker="الثقافة والفن" title="الثقافة والفن" number="04"  /></Reveal>
      <div className="culture-feature-grid">
        {cultureArticles.slice(0, visible).map((article, index) => <Reveal key={article.title} delay={index * 90}><ArticleCard article={article} index={index} /></Reveal>)}
      </div>
      <Reveal className="culture-more"><button type="button" className="button button--outline" onClick={() => setVisible(visible === 3 ? cultureArticles.length : 3)}>{visible === 3 ? 'تحميل المزيد' : 'عرض أقل'}<span>＋</span></button></Reveal>
    </section>
  );
}

function OpinionsSection() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];
  const previous = () => setActive((active + testimonials.length - 1) % testimonials.length);
  const next = () => setActive((active + 1) % testimonials.length);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % testimonials.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="section section--opinions" id="opinions">
      <div className="shell opinions-shell">
        <Reveal><SectionHeading kicker="اراء واقلام" title="اراء واقلام" number="05" /></Reveal>
        <Reveal delay={100} className="testimonial-stage">
          <div className="quote-mark" aria-hidden="true">“</div>
          <div className="testimonial-content" key={active}>
            <p>“{current.summary || current.quote}”</p>
            <div className="testimonial-author">
              {current.image ? <img className="avatar-orbit avatar-orbit--photo" src={current.image} alt={current.name} /> : <span className="avatar-orbit">{current.initials}</span>}
              <span><strong>{current.name}</strong><small>{current.role}</small></span>
            </div>
          </div>
          <div className="testimonial-controls">
            <button type="button" onClick={previous} aria-label="الرأي السابق"><ArrowIcon className="arrow-flip" /></button>
            <div className="testimonial-dots">{testimonials.map((person, index) => <button key={person.name} type="button" className={active === index ? 'is-active' : ''} onClick={() => setActive(index)} aria-label={`عرض رأي ${person.name}`} />)}</div>
            <button type="button" onClick={next} aria-label="الرأي التالي"><ArrowIcon /></button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function OpinionsBook() {
  const [active, setActive] = useState(0);
  const [turning, setTurning] = useState<'next' | 'previous' | null>(null);
  const timerRef = useRef<number | undefined>(undefined);
  const turningRef = useRef<'next' | 'previous' | null>(null);

  const goTo = (direction: 'next' | 'previous') => {
    if (turningRef.current) return;
    turningRef.current = direction;
    setTurning(direction);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setActive((index) => direction === 'next'
        ? (index + 1) % testimonials.length
        : (index + testimonials.length - 1) % testimonials.length);
      turningRef.current = null;
      setTurning(null);
    }, 620);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      goTo('next');
    }, 8000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => () => {
    window.clearTimeout(timerRef.current);
  }, []);

  const currentIndex = active;
  const oppositeIndex = (active + 1) % testimonials.length;
  const rightItem = testimonials[currentIndex];
  const leftItem = testimonials[oppositeIndex];
  const turningItem = testimonials[turning === 'next'
    ? (active + 1) % testimonials.length
    : (active + testimonials.length - 1) % testimonials.length];

  const renderPage = (item: typeof testimonials[number], page: 'right' | 'left') => (
    <article className={`book-page book-page--${page}`}>
      <div className="book-page__author">
        {item.image ? <img src={item.image} alt={item.name} /> : <span className="avatar-orbit">{item.initials}</span>}
        <div><strong>{item.name}</strong><small>{item.role}</small></div>
      </div>
      <span className="book-page__mark" aria-hidden="true">“</span>
      <p>{item.summary || item.quote.split('\n\n')[0]}</p>
      <span className="book-page__folio">{String((testimonials.indexOf(item) + 1)).padStart(2, '0')}</span>
    </article>
  );

  return (
    <div className={`opinions-book-wrap ${turning ? `is-turning is-turning--${turning}` : ''}`}>
      <div className="opinions-book" role="region" aria-label="سلايدر آراء وأقلام على شكل كتاب">
        <div className="opinions-book__back" aria-hidden="true" />
        <div className="opinions-book__pages">
          {renderPage(rightItem, 'right')}
          {renderPage(leftItem, 'left')}
          {turning && (
            <div className={`book-turn book-turn--${turning}`} aria-hidden="true">
              {renderPage(turningItem, turning === 'next' ? 'right' : 'left')}
            </div>
          )}
        </div>
      </div>
      <div className="opinions-book-controls">
        <button type="button" onClick={() => goTo('previous')} aria-label="الصفحة السابقة" disabled={!!turning}><ArrowIcon className="arrow-flip" /></button>
        <div className="opinions-book-dots">
          {testimonials.map((item, index) => <button key={item.name} type="button" className={active === index ? 'is-active' : ''} onClick={() => setActive(index)} aria-label={`عرض رأي ${item.name}`} />)}
        </div>
        <button type="button" onClick={() => goTo('next')} aria-label="الصفحة التالية" disabled={!!turning}><ArrowIcon /></button>
      </div>
    </div>
  );
}

function EventsSection() {
  const [pressedEvent, setPressedEvent] = useState<number | null>(null);
  const pressTimer = useRef<number | undefined>(undefined);

  const pressEvent = (index: number) => {
    window.clearTimeout(pressTimer.current);
    setPressedEvent(index);
    pressTimer.current = window.setTimeout(() => setPressedEvent(null), 650);
  };

  useEffect(() => () => window.clearTimeout(pressTimer.current), []);

  return (
    <section className="section section--events shell" id="events">
      <Reveal><div className="section-topline"><SectionHeading kicker="الفعاليات" title="الفعاليات" number="06" /><ButtonLink href="/الفعاليات/" variant="outline">كل الفعاليات</ButtonLink></div></Reveal>
      <Reveal className="event-timeline-reveal">
        <div className="event-timeline">
          <svg className="event-timeline__path" viewBox="0 0 1000 190" preserveAspectRatio="none" aria-hidden="true"><path d="M20 95 C180 0 280 190 440 95 S700 0 980 95" fill="none" stroke="currentColor" strokeWidth="1.3" strokeDasharray="1400" strokeDashoffset="1400" strokeLinecap="round" /></svg>
          <svg className="event-timeline__path event-timeline__path--secondary" viewBox="0 0 1000 190" preserveAspectRatio="none" aria-hidden="true"><path d="M20 125 C190 215 340 28 510 120 S780 205 980 58" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="1400" strokeDashoffset="1400" strokeLinecap="round" /></svg>
          {events.map((event, index) => <Reveal key={event} delay={index * 100} className={`event-node event-node--${index + 1}`}><a className={pressedEvent === index ? 'is-pressed' : ''} href="/الفعاليات/" onPointerDown={() => pressEvent(index)}><span className="event-node__index">0{index + 1}</span><span className="event-node__dot" /><span className="event-node__photo"><PhotoImage photo={[photos.event, photos.conference, photos.performance][index]} alt={`صورة رسمية لفعالية: ${event}`} sizes="(max-width: 760px) 70vw, 280px" /></span><h3>{event}</h3><span className="event-node__more">التفاصيل <ArrowIcon /></span></a></Reveal>)}
        </div>
      </Reveal>
    </section>
  );
}

function BookShelfSection() {
  return (
    <section className="section section--library shell" id="library">
      <Reveal><div className="section-topline"><SectionHeading kicker="المكتبة الرقمية" title="المكتبة الرقمية" number="07" /><ButtonLink href="/المكتبة-الرقمية/" variant="outline">استكشف المكتبة</ButtonLink></div></Reveal>
      <Reveal delay={110}>
        <div className="bookshelf" role="list" aria-label="عناوين المكتبة الرقمية">
          {libraryBooks.map((book, index) => <a href="/المكتبة-الرقمية/" className={`book-card book-card--${index + 1}`} key={book} role="listitem"><span className="book-card__spine">AOE · {String(index + 1).padStart(2, '0')}</span><span className="book-card__face"><PhotoImage photo={[photos.books, photos.bookRow, photos.shelves][index]} alt="" sizes="(max-width: 760px) 30vw, 260px" /><span className="book-card__cover-shade" /><i>{String(index + 1).padStart(2, '0')}</i><strong>{book}</strong><small>المكتبة الرقمية</small></span></a>)}
          <div className="bookshelf__base" />
        </div>
      </Reveal>
    </section>
  );
}

function PartnersSection() {
  const partnerLogos = [
    { src: '/images/partners/partner-1.png', alt: 'شعار شريك 1' },
    { src: '/images/partners/partner-2.png', alt: 'شعار شريك 2' },
    { src: '/images/partners/partner-3.png', alt: 'شعار شريك 3' },
    { src: '/images/partners/partner-4.png', alt: 'شعار شريك 4' },
    { src: '/images/partners/partner-5.png', alt: 'شعار شريك 5' }
  ];
  return (
    <section className="partners-section" aria-label="شركاؤنا فى النجاح">
      <div className="shell"><Reveal><SectionHeading kicker="شركاؤنا فى النجاح" title="شركاؤنا فى النجاح" number="08" /></Reveal></div>
      <div className="partner-marquee" aria-label="شعارات الشركاء">
        <div className="partner-track">
          {[...partnerLogos, ...partnerLogos].map((logo, index) => (
            <span className="partner-logo" key={`${logo.src}-${index}`}>
              <img src={logo.src} alt={logo.alt} loading="lazy" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle');
  const submit = (event) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) { setState('error'); return; }
    setState('success');
  };
  return (
    <section className="newsletter-section shell" id="newsletter">
      <div className="newsletter-shape" aria-hidden="true" />
      <Reveal className="newsletter-copy"><span className="newsletter-kicker">ابقَ على اتصال</span><h2>اشترك فى نشرتنا الإخبارية</h2><p>احصل على اخر الاخبار والفعاليات والعروض</p></Reveal>
      <Reveal delay={100} className="newsletter-form-wrap">
        <form className="newsletter-form" onSubmit={submit} noValidate>
          <label className="sr-only" htmlFor="newsletter-email">البريد الإلكتروني</label>
          <input id="newsletter-email" type="email" inputMode="email" autoComplete="email" placeholder="البريد الإلكتروني" value={email} onChange={(event) => { setEmail(event.target.value); setState('idle'); }} aria-invalid={state === 'error'} aria-describedby="newsletter-message" />
          <button type="submit">ارسل <ArrowIcon /></button>
        </form>
        <p id="newsletter-message" aria-live="polite" className={`form-message form-message--${state}`}>{state === 'error' ? 'يرجى إدخال بريد إلكتروني صحيح.' : state === 'success' ? 'تم التحقق من البريد. يلزم ربط خدمة النشرة لتفعيل الاشتراك.' : ' '}</p>
      </Reveal>
    </section>
  );
}

function IconMail() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.6" /><path d="m4.5 7.5 7.5 5.5 7.5-5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function IconPhone() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.7 3.8h2.5l1.3 3.6-1.8 1.4a12.4 12.4 0 0 0 5.6 5.6l1.4-1.8 3.6 1.3v2.5a2 2 0 0 1-2.2 2A15.8 15.8 0 0 1 4.7 6a2 2 0 0 1 2-2.2Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function IconPin() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s6.8-5.6 6.8-11a6.8 6.8 0 1 0-13.6 0C5.2 15.4 12 21 12 21Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.6" /></svg>;
}

function SocialMarks() {
  return (
    <div className="social-marks" aria-label="شبكات التواصل الاجتماعي">
      <a href="https://www.facebook.com/people/%D9%85%D9%86%D8%B5%D8%A9-%D8%A7%D9%84%D8%A7%D9%82%D8%AA%D8%B5%D8%A7%D8%AF-%D8%A7%D9%84%D8%A8%D8%B1%D8%AA%D9%82%D8%A7%D9%84%D9%8A-%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A/pfbid0ofMNYZzVnCUgjMpTaQo7KmfHFwiTqfkw2JNdWbCcjA6kbwiMYeb1GbZ74wYvx8nql/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13.8 20v-6.3h2.1l.3-2.5h-2.4V9.6c0-.7.2-1.2 1.2-1.2H16V6.1c-.2 0-.9-.1-1.8-.1-1.8 0-3 1.1-3 3.1v1.8H9v2.5h2.2V20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
      <a href="https://www.instagram.com/aoep.2025?igsh=MW56aHZ2cXFoZmtzcg==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="12" r="3.6" stroke="currentColor" strokeWidth="1.6" /><circle cx="16.5" cy="7.5" r="1" fill="currentColor" /></svg></a>
      <a href="https://x.com/aoep2025" target="_blank" rel="noopener noreferrer" aria-label="X" title="X"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 4.5h4l4.1 5.5 4.7-5.5h1.7l-5.6 6.6L20 19.5h-4l-4.4-5.9-5 5.9H4.9l6-7L5 4.5Z" fill="currentColor" /></svg></a>
      <a href="https://www.youtube.com/@%D8%A7%D9%84%D8%A7%D9%82%D8%AA%D8%B5%D8%A7%D8%AF%D8%A7%D9%84%D8%A8%D8%B1%D8%AA%D9%82%D8%A7%D9%84%D9%8A%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A" target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="4" stroke="currentColor" strokeWidth="1.6" /><path d="m10.3 9.4 4.4 2.6-4.4 2.6V9.4Z" fill="currentColor" /></svg></a>
    </div>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div className="footer-brand">
          <a className="footer-economy-logo" href="/" aria-label="الاقتصاد البرتقالي العربي - الرئيسية">
            <img src="/assets/economy-logo.svg" alt="شركة الاقتصاد البرتقالي العربي للابتكار والتكنولوجيا" />
          </a>
          <p>{siteDescription}</p>
        </div>
        <nav className="footer-links" aria-label="روابط سريعة">
          <span>روابط سريعة</span>
          {navigation.slice(0, 5).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="footer-contact">
          <span className="footer-contact__title">تواصل معنا</span>
          <a className="footer-contact__item" href="mailto:info@aoe-ar.com">
            <i aria-hidden="true"><IconMail /></i>
            <span><small>البريد الإلكتروني</small><b dir="ltr">info@aoe-ar.com</b></span>
          </a>
          <a className="footer-contact__item" href="tel:+966125620263">
            <i aria-hidden="true"><IconPhone /></i>
            <span><small>الهاتف</small><b dir="ltr">+966 1256 202 63</b></span>
          </a>
          <div className="footer-contact__item">
            <i aria-hidden="true"><IconPin /></i>
            <span><small>العنوان</small><b>جمهورية مصر العربية</b></span>
          </div>
        </div>
        <div className="footer-meta">
          <span>تابع رحلة الإبداع</span>
          <SocialMarks />
          <a href="#newsletter">النشرة الإخبارية <ArrowIcon /></a>
        </div>
      </div>
      <div className="shell footer-bottom"><span>جميع الحقوق محفوظة لشركة الاقتصاد البرتقالي العربي</span><span>الموقع متاح للإعلانات</span><a href="/">AOE ©</a></div>
    </footer>
  );
}

function HomePage() {
  return <><main id="main-content"><Hero /><CompaniesSection /><PressSection /><TechnologySection /><CultureSection /><OpinionsSection /><EventsSection /><BookShelfSection /><PartnersSection /><NewsletterSection /></main><Footer /></>;
}

function Breadcrumb({ title }) {
  return <div className="breadcrumb"><a href="/">الرئيسية</a><span>/</span><strong>{title}</strong></div>;
}

function PageHero({ title, kicker = 'الاقتصاد البرتقالي العربي', description }: { title: string; kicker?: string; description?: string }) {
  return <div className="page-hero shell"><Breadcrumb title={title} /><Reveal><span className="eyebrow">{kicker}</span><h1>{title}</h1>{description && <p>{description}</p>}</Reveal></div>;
}

function TechnologyPageHero({ title }: { title: string }) {
  return (
    <div className="page-hero page-hero--technology shell">
      <Breadcrumb title={title} />
      <Reveal>
        <div className="technology-page-hero__copy">
          <span className="eyebrow">الابتكار والتكنولوجيا</span>
          <h1>{title}</h1>
        </div>
      </Reveal>
    </div>
  );
}

function ArticleGrid({ items }: { items: Article[] }) {
  return <div className="inner-article-grid">{items.map((article, index) => <Reveal key={article.title} delay={(index % 3) * 70}><ArticleCard article={article} index={index} /></Reveal>)}</div>;
}

function TechnologyArticleGrid({ items }: { items: Article[] }) {
  return (
    <div className="technology-page-grid">
      {items.map((article, index) => (
        <Reveal key={article.title} className={`technology-page-grid__item technology-page-grid__item--${index + 1}`} delay={index * 80}>
          <ArticleCard article={article} index={index} />
        </Reveal>
      ))}
    </div>
  );
}

function InnerPage({ meta }: { meta: PageMeta }) {
  const title = meta.title;
  let body;
  if (meta.kind === 'companies') {
    body = <ArticleGrid items={technologyArticles} />;
  } else if (meta.kind === 'empty') {
    body = <div className="empty-content"><span className="empty-content__symbol">＋</span><h2>[TODO-CONTENT]</h2><p>لا توجد منشورات منشورة في صفحة شركاتنا حاليًا على الموقع الأصلي.</p></div>;
  } else if (meta.kind === 'press') {
    body = <ArticleGrid items={featuredArticles} />;
  } else if (meta.kind === 'technology') {
    body = <TechnologyArticleGrid items={technologyArticles} />;
  } else if (meta.kind === 'culture') {
    const items = culturePageArticles.map((title, index) => ({ title, href: '/الثقافة-والفن/', visual: ['art', 'ornament', 'book', 'idea'][index % 4] }));
    body = <CultureSlider items={items} />;
  } else if (meta.kind === 'opinions') {
    body = <Reveal variant="fade"><OpinionsBook /></Reveal>;
  } else if (meta.kind === 'events') {
    const eidEvents = [
      {
        title: 'افتتاح مشروع',
        photo: photos.performance
      },
      {
        title: 'حفل تدشين الشركة',
        photo: photos.event
      },
      {
        title: 'توقيع شراكة مع 3 هاند',
        photo: photos.conference
      }
    ];
    body = (
      <div className="inner-events inner-events--eid">
        {eidEvents.map((event, index) => (
          <Reveal key={event.title} delay={index * 80}>
            <a className="inner-event" href="/الفعاليات/" aria-label={`تفاصيل فعالية ${event.title}`}>
              <div className="inner-event__media">
                <PhotoImage className="inner-event__image" photo={event.photo} alt={`صورة رسمية لفعالية: ${event.title}`} sizes="(max-width: 760px) 90vw, 30vw" />
              </div>
              <div className="inner-event__body">
                <h2>{event.title}</h2>
                <div className="inner-event__footer">
                  <span>تفاصيل الفعالية</span>
                  <ArrowIcon />
                </div>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    );
  } else if (meta.kind === 'library') {
    body = <ArticleGrid items={libraryBooks.map((title, index) => ({ title, href: '/المكتبة-الرقمية/', visual: ['book', 'art', 'ornament'][index] }))} />;
  } else {
    body = (
      <div className="about-page">
        <Reveal variant="fade" className="about-page__intro">
          <div className="about-page__photo">
            <PhotoImage photo={photos.team} alt="صورة تعبيرية عن مبدعي الاقتصاد البرتقالي العربي" priority sizes="(max-width: 760px) 90vw, 34vw" />
            <span className="about-page__quote-mark" aria-hidden="true">”</span>
          </div>
          <div className="about-page__copy">
            <h1>من نحن</h1>
            <p><strong>شركة الاقتصاد البرتقالي العربي</strong> هي الكيان الأول الذي يسعى إلى إحياء القيمة الحقيقية للإبداع العربي، وتحويل الأفكار الإبداعية والابتكارات إلى قوة اقتصادية مستدامة ومؤثرة في السوق العربي والعالمي.</p>
            <p>نؤمن بعمق أن الأمة التي تمتلك العقول المبدعة لا تحتاج إلى الاعتماد على الاقتصادات التقليدية فقط؛ بل يمكنها أن تكون القوة الدافعة للابتكار والإبداع المستدام، وأن تحقق لأنفسها مكانة وازنة في الاقتصاد العالمي.</p>
            <p>تأسست الشركة برؤية طموحة وتسعى إلى خلق جسور بين العقول والابتكار والقدرات الإبداعية، لبناء اقتصاد عربي قائم على المعرفة والإبداع وثقافة الإبداع المستدامة.</p>
            <p>نحن نعمل كمشروع عربي يهدف إلى نشر ثقافة الاقتصاد الإبداعي، والإبداع الأفكار، وإبراز دور المبدعين والأفكار الإبداعية في بناء مستقبل اقتصادي عربي مزدهر.</p>
          </div>
        </Reveal>
        <div className="about-pillars">
          <Reveal delay={70} className="about-pillar">
            <span className="about-pillar__icon" aria-hidden="true">•••</span>
            <h2>رسالتنا</h2>
            <p>نؤمن أن الإبداع العربي هو المحرك الجديد للنمو، وأن الاستثمار في العقول هو الطريق إلى اقتصاد مستدام ومستقبل مزدهر.</p>
          </Reveal>
          <Reveal delay={140} className="about-pillar">
            <span className="about-pillar__icon about-pillar__icon--vision" aria-hidden="true">◉</span>
            <h2>رؤيتنا</h2>
            <p>أن نكون المرجع العربي الأول والمرتكز الاستراتيجي للأثر الاقتصادي العربي، وبناء الاقتصاد الإبداعي في العالم العربي والمجتمع العالمي.</p>
          </Reveal>
          <Reveal delay={210} className="about-pillar">
            <span className="about-pillar__icon about-pillar__icon--identity" aria-hidden="true">▣</span>
            <h2>هويتنا</h2>
            <p>الحاضنة العربية الأولى المختصة في الاستثمار وتطوير مجالات الإبداع والفكر والفنون والتكنولوجيا وتحويلها إلى رافد اقتصادي يخدم الإنسان والمجتمع.</p>
          </Reveal>
        </div>
      </div>
    );
  }
  if (meta.kind === 'about') {
    return <><main id="main-content"><div className="inner-page-content inner-page-content--about shell">{body}</div><NewsletterSection /></main><Footer /></>;
  }
  if (meta.kind === 'events') {
    return (
      <>
        <main id="main-content">
          <PageHero title={title} />
          <div className="inner-page-content inner-page-content--events shell">{body}</div>
          <NewsletterSection />
        </main>
        <Footer />
      </>
    );
  }
  if (meta.kind === 'technology') {
    return <><main id="main-content"><TechnologyPageHero title={title} /><div className="inner-page-content shell"><Reveal><div className="inner-page-topline"><span>AOE / {String(Object.keys(pageMeta).indexOf(decodeURI(window.location.pathname)) + 1).padStart(2, '0')}</span><span>{title}</span></div></Reveal>{body}</div><NewsletterSection /></main><Footer /></>;
  }
  return <><main id="main-content"><PageHero title={title} /><div className="inner-page-content shell"><Reveal><div className="inner-page-topline"><span>AOE / {String(Object.keys(pageMeta).indexOf(decodeURI(window.location.pathname)) + 1).padStart(2, '0')}</span><span>{title}</span></div></Reveal>{body}</div><NewsletterSection /></main><Footer /></>;
}

function ArticlePage() {
  const path = decodeURI(window.location.pathname);
  const all: Article[] = [...featuredArticles, ...technologyArticles, ...cultureArticles];
  const article: Article = all.find((item) => item.href === path) || { title: '[TODO-CONTENT]', category: 'الاقتصاد البرتقالي', href: path };
  return <><main id="main-content"><PageHero title={article.title} kicker={article.category || 'الاقتصاد البرتقالي'} /><div className="article-detail shell"><div className="article-detail__visual"><PhotoImage photo={visualPhotos[article.visual || 'orbit'] || photos.studio} alt={`صورة توضيحية عن ${article.title}`} sizes="(max-width: 760px) 90vw, 44vw" /></div><div className="article-detail__copy"><span className="eyebrow">{article.category || 'الاقتصاد البرتقالي'}</span><h2>{article.title}</h2><p>[TODO-CONTENT]</p><p>نص المقال الكامل يحتاج إلى نقله من المصدر الأصلي قبل النشر.</p><ButtonLink href="/صحافة-الاقتصاد-البرتقالي/" variant="outline">العودة إلى الصحافة</ButtonLink></div></div></main><Footer /></>;
}

function App() {
  useEffect(() => {
    const html = document.documentElement;
    html.dataset.theme = 'signature';
    html.dataset.mode = 'light';
  }, []);
  useEffect(() => {
    const link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const path = decodeURI(window.location.pathname);
    const meta = pageMeta[path];
    if (meta) document.title = `${meta.title} | الاقتصاد البرتقالي العربي`;
    else if (path !== '/') {
      const all: Article[] = [...featuredArticles, ...technologyArticles, ...cultureArticles];
      const article = all.find((item) => item.href === path);
      if (article) document.title = `${article.title} | الاقتصاد البرتقالي العربي`;
    }
    if (link) link.href = `https://aoe-ar.com${path}`;
  }, []);
  const path = decodeURI(window.location.pathname);
  const meta = pageMeta[path];
  const isHome = path === '/';
  const isArticle = !isHome && !meta;
  return <div className={`app-shell ${isHome ? 'app-shell--home' : 'app-shell--interior'} ${meta?.kind === 'about' ? 'app-shell--about' : ''}`}><Header />{isHome ? <HomePage /> : meta ? <InnerPage meta={meta} /> : isArticle ? <ArticlePage /> : <HomePage />}</div>;
}

export default App;
