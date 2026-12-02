import type { Metadata, Viewport } from 'next'

export const metadata: Metadata = {
  title: { absolute: 'استوديو إبداعي رقمي | R2 - PLATFORM' },
  description:
    'استوديو R2 - PLATFORM للعلامات الطموحة: تصميم وتطوير المواقع، إبداعات إعلانية، وحضور رقمي مميز.',
  openGraph: {
    title: 'استوديو إبداعي رقمي | R2 - PLATFORM',
    description: 'استوديو رقمي للعلامات الطموحة. لنبنِ حضورك.',
    siteName: 'R2 - PLATFORM',
    type: 'website',
    locale: 'ar_DZ',
  },
}

export const viewport: Viewport = {
  themeColor: '#f2efe8',
}

// ✏️ المحتوى قابل للتعديل من هنا — اسم رابط التواصل فقط.
const email = 'hello@r2platform.com'
const emailHref = `mailto:${email}?subject=${encodeURIComponent('مشروع جديد مع R2 PLATFORM')}`

const services = [
  {
    n: '01',
    title: 'تصميم المواقع',
    titleB: 'وتطويرها',
    desc: 'نصمّم ونطوّر مواقع عصرية تعبّر عن هويتك، تعرض ما تقدّمه بوضوح، وتصنع تجربة رقمية يتذكرها الزائر.',
    items: ['مواقع الأعمال', 'صفحات الهبوط', 'مواقع البورتفوليو', 'مواقع المطاعم', 'المتاجر الإلكترونية'],
  },
  {
    n: '02',
    title: 'الإبداع',
    titleB: 'الإعلاني',
    desc: 'نصنع تصاميم إعلانية تلفت الانتباه، توصل قيمة منتجك، وتجعل علامتك تقدّم عرضها بثقة.',
    items: ['إعلانات المنتجات', 'التصاميم الترويجية', 'إبداعات السوشيال ميديا', 'الصور التجارية', 'تصاميم الحملات'],
  },
]

const audience = ['الشركات', 'الشركات الناشئة', 'رواد الأعمال', 'علامات المنتجات', 'المؤسسات']

const marquee = ['تصميم المواقع', 'الإبداع الإعلاني', 'الحضور الرقمي', 'علامات طموحة']

export default function R2StudioPage() {
  return (
    <div className="off" id="top" dir="rtl" lang="ar">
      <style>{`
        html:has(.off), body:has(.off) { background: #f2efe8; }
        html:has(.off) { scroll-padding-top: 5.75rem; }
        .off {
          --paper: #f2efe8;
          --paper-2: #e8e3d8;
          --cream: #f7f4ed;
          --ink: #0f0f0e;
          --muted: #5f5b52;
          --dim: #6b675e;
          --line: #d6d0c3;
          --line-soft: #e1dcd1;
          --signal: #ff4a1c;
          --signal-ink: #cc360d;
          --font-ar: var(--font-arabic), var(--font-latin), system-ui, sans-serif;
          --font-en: var(--font-latin), ui-sans-serif, system-ui, sans-serif;
          position: relative;
          min-height: 100vh;
          overflow-x: clip;
          background: var(--paper);
          color: var(--ink);
          font-family: var(--font-ar);
          font-feature-settings: "kern" 1, "liga" 1, "calt" 1;
          -webkit-font-smoothing: antialiased;
        }
        .off *, .off *::before, .off *::after { box-sizing: border-box; }
        .off ::selection { background: var(--signal); color: var(--ink); }
        .off a { text-decoration: none; }
        .off h1, .off h2, .off h3, .off p, .off ul { margin: 0; }
        .off ul { padding: 0; list-style: none; }
        .off em { font-style: normal; }
        .off :focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }
        .off-studio :focus-visible { outline-color: var(--cream); }
        .off-sr {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0 0 0 0);
          white-space: nowrap;
          border: 0;
        }
        .off-shell { width: min(1240px, calc(100% - clamp(2rem, 5.5vw, 4.5rem))); margin-inline: auto; }
        .off-num { font-family: var(--font-en); font-variant-numeric: tabular-nums; }
        .off-micro { font-size: 0.78rem; font-weight: 500; color: var(--muted); }

        .off-skip {
          position: fixed;
          top: 0.75rem;
          inset-inline-start: 0.75rem;
          z-index: 100;
          transform: translateY(-220%);
          padding: 0.65rem 1rem;
          background: var(--ink);
          color: var(--cream);
          font-size: 0.85rem;
          font-weight: 500;
          transition: transform 0.2s ease;
        }
        .off-skip:focus { transform: none; }

        /* Header — solid, no blur, one bar */
        .off-header {
          position: sticky;
          top: 0;
          z-index: 50;
          border-bottom: 1px solid var(--line-soft);
          background: var(--paper);
        }
        .off-header-in { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; min-height: 76px; }
        .off-logo { display: inline-flex; align-items: center; gap: 0.5rem; font-family: var(--font-en); font-size: 1.02rem; font-weight: 600; letter-spacing: -0.02em; }
        .off-logo-b { color: var(--signal-ink); }
        .off-logo-mark { width: 0.42rem; height: 0.42rem; background: var(--signal); display: inline-block; flex: none; }
        .off-nav { display: flex; align-items: center; gap: clamp(1.2rem, 2.4vw, 2.2rem); }
        .off-nav a {
          position: relative;
          display: inline-flex;
          align-items: center;
          min-height: 44px;
          font-size: 0.9rem;
          color: var(--muted);
          transition: color 0.2s ease;
        }
        .off-nav a::after {
          content: "";
          position: absolute;
          inset-inline-start: 0;
          bottom: 0.55rem;
          width: 0;
          height: 1px;
          background: var(--ink);
          transition: width 0.25s ease;
        }
        .off-nav a:hover { color: var(--ink); }
        .off-nav a:hover::after { width: 100%; }
        .off-header-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          min-height: 44px;
          padding: 0.55rem 1rem;
          border: 1px solid var(--ink);
          font-size: 0.85rem;
          font-weight: 500;
          white-space: nowrap;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .off-header-cta span { transition: transform 0.2s ease; }
        .off-header-cta:hover { background: var(--ink); color: var(--cream); }
        .off-header-cta:hover span { transform: translateX(-2px); }
        .off-mobile-nav { display: none; border-top: 1px solid var(--line-soft); }
        .off-mobile-nav-in { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
        .off-mobile-nav a {
          display: inline-flex;
          align-items: center;
          min-height: 44px;
          font-size: 0.84rem;
          color: var(--muted);
        }
        .off-mobile-nav a:hover { color: var(--ink); }

        /* Hero — the wordmark is the first thing painted */
        .off-hero { padding-block: clamp(1.6rem, 3vw, 2.6rem) 0; }
        .off-hero-top {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--line);
          font-size: 0.8rem;
          color: var(--muted);
        }
        .off-word {
          padding-top: clamp(1.1rem, 2.4vw, 2.1rem);
          font-family: var(--font-en);
          font-size: clamp(2.5rem, 14vw, 12rem);
          font-weight: 500;
          line-height: 0.9;
          letter-spacing: -0.04em;
          text-align: right;
          white-space: nowrap;
          text-shadow: -0.018em 0.018em 0 var(--signal);
          transition: text-shadow 0.5s cubic-bezier(0.2, 0.7, 0.2, 1);
        }
        .off-word:hover { text-shadow: -0.036em 0.036em 0 var(--signal); }
        .off-hero-bottom {
          display: grid;
          grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
          align-items: end;
          gap: clamp(2rem, 5vw, 5rem);
          padding-block: clamp(1.7rem, 3.4vw, 2.6rem) clamp(2.2rem, 4vw, 3.2rem);
          border-top: 1px solid var(--line);
        }
        .off-tagline { font-size: clamp(2.1rem, 4.2vw, 3.5rem); font-weight: 500; line-height: 1.3; }
        .off-tagline span { color: var(--signal-ink); }
        .off-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.9rem 1.5rem; margin-top: 1.6rem; }
        .off-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          min-height: 48px;
          padding: 0.85rem 1.35rem;
          background: var(--ink);
          color: var(--cream);
          font-size: 0.9rem;
          font-weight: 500;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .off-btn span { transition: transform 0.2s ease; }
        .off-btn:hover { background: var(--signal); color: var(--ink); }
        .off-btn:hover span { transform: translateX(-3px); }
        .off-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          min-height: 44px;
          font-size: 0.9rem;
          color: var(--muted);
          border-bottom: 1px solid transparent;
          transition: color 0.2s ease, border-color 0.2s ease;
        }
        .off-link:hover { color: var(--ink); border-color: var(--ink); }
        .off-hero-side p { max-width: 44ch; font-size: 1rem; line-height: 1.95; color: var(--muted); }
        .off-hero-note { display: inline-flex; align-items: center; gap: 0.55rem; margin-top: 1.15rem; font-size: 0.78rem; font-weight: 500; color: var(--dim); }
        .off-hero-note::before { content: ""; width: 0.35rem; height: 0.35rem; background: var(--signal); flex: none; }

        /* Marquee — one orange band between the hero and the work */
        .off-marquee { overflow: hidden; border-block: 1px solid var(--ink); background: var(--signal); color: var(--ink); direction: ltr; }
        .off-marquee-track { display: flex; width: max-content; animation: off-slide 34s linear infinite; }
        .off-marquee:hover .off-marquee-track { animation-play-state: paused; }
        .off-marquee-group { display: flex; align-items: center; }
        .off-marquee-item { display: inline-flex; align-items: center; gap: 1.5rem; padding: 0.95rem 1.45rem; font-size: 0.85rem; font-weight: 500; white-space: nowrap; }
        .off-marquee-item::after { content: ""; width: 0.38rem; height: 0.38rem; background: var(--ink); transform: rotate(45deg); flex: none; }
        @keyframes off-slide { to { transform: translateX(-50%); } }

        /* Sections */
        .off-section { padding-block: clamp(4.5rem, 8vw, 7rem); }
        .off-sec-head {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr) auto;
          align-items: end;
          gap: 1rem 2.5rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--line);
        }
        .off-eyebrow { display: inline-flex; align-items: center; gap: 0.55rem; font-size: 0.8rem; font-weight: 500; color: var(--muted); }
        .off-eyebrow::before { content: ""; width: 0.38rem; height: 0.38rem; background: var(--signal); flex: none; }
        .off-h2 { font-size: clamp(2.4rem, 4.8vw, 4.2rem); font-weight: 500; line-height: 1.16; text-wrap: balance; }
        .off-sec-note { max-width: 28ch; font-size: 0.95rem; line-height: 1.8; color: var(--muted); text-align: end; }

        /* Services */
        .off-service {
          display: grid;
          grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
          align-items: center;
          gap: clamp(2rem, 5vw, 5rem);
          padding-block: clamp(2.6rem, 4.5vw, 3.8rem);
          border-bottom: 1px solid var(--line);
        }
        .off-service-rev .off-stage { order: -1; }
        .off-service-top { display: flex; flex-direction: column; gap: 0.6rem; }
        .off-index { font-family: var(--font-en); font-size: 0.72rem; font-weight: 500; letter-spacing: 0.08em; color: var(--muted); }
        .off-service h3 { font-size: clamp(1.9rem, 3vw, 2.9rem); font-weight: 500; line-height: 1.25; }
        .off-service-desc { max-width: 48ch; margin-top: 1rem; font-size: 1rem; line-height: 1.9; color: var(--muted); }
        .off-list { display: grid; grid-template-columns: 1fr 1fr; gap: 0 2rem; margin-top: 1.6rem; border-top: 1px solid var(--line); }
        .off-list li { display: flex; align-items: center; gap: 0.6rem; padding-block: 0.85rem; border-bottom: 1px solid var(--line-soft); font-size: 0.98rem; }
        .off-list li::before { content: ""; width: 0.3rem; height: 0.3rem; background: var(--signal-ink); flex: none; }

        .off-stage {
          position: relative;
          display: grid;
          place-items: center;
          min-height: clamp(20rem, 30vw, 26rem);
          padding: clamp(1.5rem, 3vw, 2.4rem);
          overflow: hidden;
          background: var(--paper-2);
        }
        .off-stage::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgb(15 15 14 / 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgb(15 15 14 / 0.05) 1px, transparent 1px);
          background-size: 40px 40px;
          -webkit-mask-image: radial-gradient(72% 72% at 50% 50%, #000 20%, transparent 82%);
          mask-image: radial-gradient(72% 72% at 50% 50%, #000 20%, transparent 82%);
        }

        /* Website mock — sharp edges, hard offset shadow */
        .off-browser {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 24rem;
          overflow: hidden;
          background: var(--ink);
          box-shadow: -10px 10px 0 var(--signal);
          transform: rotate(-1.2deg);
          transition: transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1), box-shadow 0.45s ease;
        }
        .off-service:hover .off-browser { transform: none; box-shadow: -13px 13px 0 var(--signal); }
        .off-browser-bar { display: flex; align-items: center; gap: 0.35rem; padding: 0.65rem 0.8rem; border-bottom: 1px solid rgb(247 244 237 / 0.12); direction: ltr; }
        .off-browser-bar i { width: 0.36rem; height: 0.36rem; border-radius: 50%; background: rgb(247 244 237 / 0.3); }
        .off-browser-bar i:first-child { background: var(--signal); }
        .off-browser-bar span { margin-inline: auto; font-family: var(--font-en); font-size: 0.48rem; letter-spacing: 0.12em; color: rgb(247 244 237 / 0.55); }
        .off-browser-body { padding: 1.2rem 1.25rem 1.35rem; background: var(--cream); }
        .off-mock-kicker { display: block; font-size: 0.68rem; font-weight: 500; color: var(--muted); }
        .off-mock-word { display: block; margin-top: 0.45rem; font-family: var(--font-en); font-size: 1.75rem; font-weight: 600; line-height: 0.9; letter-spacing: -0.04em; white-space: nowrap; }
        .off-mock-line { display: block; height: 1px; margin-top: 0.9rem; background: var(--line); }
        .off-mock-line.short { width: 62%; margin-top: 0.45rem; }
        .off-mock-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.4rem; margin-top: 1rem; }
        .off-mock-grid span { display: block; aspect-ratio: 4 / 3; background: #dcd6c8; }
        .off-mock-grid span:nth-child(2) { background: var(--signal); }
        .off-mock-btn { display: inline-block; margin-top: 1rem; padding: 0.45rem 0.7rem; background: var(--ink); color: var(--cream); font-size: 0.72rem; font-weight: 500; }

        /* Advertising posters — printed matter, not browser cards */
        .off-posters { position: relative; z-index: 1; width: min(100%, 22rem); aspect-ratio: 1 / 1; }
        .off-poster {
          position: absolute;
          width: 54%;
          aspect-ratio: 4 / 5;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 0.95rem;
          box-shadow: -8px 8px 0 rgb(15 15 14 / 0.88);
          transition: transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1);
        }
        .off-poster small { font-size: 0.7rem; font-weight: 500; opacity: 0.62; }
        .off-poster strong { font-size: clamp(1.65rem, 2.8vw, 2.3rem); font-weight: 600; line-height: 1.15; }
        .off-poster-a { left: 44%; top: 15%; transform: rotate(-8deg); background: var(--signal); color: var(--ink); }
        .off-poster-b { left: 22%; top: 6%; transform: rotate(1.5deg); background: var(--ink); color: var(--cream); }
        .off-poster-b strong { color: var(--signal); }
        .off-poster-c { left: 0; top: 16%; transform: rotate(9deg); background: var(--cream); color: var(--ink); }
        .off-service:hover .off-poster-a { transform: rotate(-11deg) translate(4px, -4px); }
        .off-service:hover .off-poster-b { transform: rotate(0deg) translateY(-7px); }
        .off-service:hover .off-poster-c { transform: rotate(12deg) translate(-4px, -2px); }
        .off-poster-dot { display: block; width: 1.5rem; height: 1.5rem; border-radius: 50%; background: var(--signal); }

        /* Studio — one dark field, no ornament */
        .off-studio { background: var(--ink); color: var(--cream); }
        .off-studio-in { padding-block: clamp(4.5rem, 8vw, 7rem); }
        .off-studio .off-eyebrow { color: rgb(247 244 237 / 0.7); }
        .off-studio .off-eyebrow::before { background: var(--signal); }
        .off-studio-top {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem 1.5rem;
          padding-bottom: 1.2rem;
          border-bottom: 1px solid rgb(247 244 237 / 0.18);
          font-size: 0.8rem;
          color: rgb(247 244 237 / 0.68);
        }
        .off-quote {
          max-width: 24ch;
          margin-top: clamp(2rem, 4vw, 3rem);
          font-size: clamp(2.3rem, 5vw, 4.8rem);
          font-weight: 500;
          line-height: 1.18;
          text-wrap: balance;
        }
        .off-quote em { color: var(--signal); }
        .off-studio-grid { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr); align-items: start; gap: clamp(2rem, 5vw, 5rem); margin-top: clamp(2.5rem, 5vw, 4rem); }
        .off-studio-copy { max-width: 48ch; font-size: 1.02rem; line-height: 1.95; color: rgb(247 244 237 / 0.74); }
        .off-audience .off-micro { color: rgb(247 244 237 / 0.62); font-size: 0.8rem; }
        .off-audience ul { margin-top: 0.9rem; border-top: 1px solid rgb(247 244 237 / 0.18); }
        .off-audience li { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-block: 0.8rem; border-bottom: 1px solid rgb(247 244 237 / 0.18); font-size: 1rem; }
        .off-audience li::after { content: ""; width: 0.35rem; height: 0.35rem; background: var(--signal); flex: none; }

        /* Contact — the page ends on the signal colour */
        .off-contact { background: var(--signal); color: var(--ink); }
        .off-contact-in { padding-block: clamp(4rem, 8vw, 6.5rem) clamp(2rem, 4vw, 3.2rem); }
        .off-contact-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem 1.5rem; padding-bottom: 1.2rem; border-bottom: 1px solid rgb(15 15 14 / 0.28); }
        .off-contact .off-eyebrow { color: rgb(15 15 14 / 0.75); }
        .off-contact .off-eyebrow::before { background: var(--ink); }
        .off-contact-top .off-micro { color: rgb(15 15 14 / 0.75); }
        .off-contact-title { margin-top: clamp(2rem, 4vw, 3rem); font-size: clamp(2.9rem, 8.5vw, 8rem); font-weight: 500; line-height: 1.1; }
        .off-contact-title em { text-decoration: underline; text-decoration-thickness: 0.045em; text-underline-offset: 0.12em; }
        .off-contact-bottom { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 1.5rem 3rem; margin-top: clamp(2.4rem, 5vw, 4rem); padding-top: 1.5rem; border-top: 1px solid rgb(15 15 14 / 0.28); }
        .off-contact-note { max-width: 38ch; font-size: 1rem; line-height: 1.9; color: rgb(15 15 14 / 0.82); }
        .off-mail {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          max-width: 100%;
          padding-block: 0.35rem 0.45rem;
          border-bottom: 1px solid var(--ink);
          font-family: var(--font-en);
          font-size: clamp(1.3rem, 2.6vw, 2.1rem);
          font-weight: 500;
          letter-spacing: -0.02em;
          overflow-wrap: anywhere;
          direction: ltr;
        }
        .off-mail span { transition: transform 0.2s ease; }
        .off-mail:hover span { transform: translate(-3px, -3px); }
        .off-footer { background: var(--signal); color: var(--ink); border-top: 1px solid rgb(15 15 14 / 0.28); }
        .off-footer-in { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.7rem 1.5rem; padding-block: 1.4rem; font-size: 0.8rem; }
        .off-footer a { display: inline-flex; align-items: center; gap: 0.4rem; min-height: 44px; }
        .off-footer a span { transition: transform 0.2s ease; }
        .off-footer a:hover span { transform: translateY(-2px); }

        /* Motion — visible first paint, reveals only below the fold */
        @keyframes off-enter { from { transform: translateY(14px); } to { transform: none; } }
        .off-enter { animation: off-enter 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
        @keyframes off-rise { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: no-preference) {
          @supports (animation-timeline: view()) {
            .off-reveal { animation: off-rise linear both; animation-timeline: view(); animation-range: entry 3% entry 32%; }
          }
        }
        @media (prefers-reduced-motion: reduce) {
          html:has(.off) { scroll-behavior: auto; }
          .off *, .off *::before, .off *::after { animation-duration: 0.001ms !important; animation-delay: 0s !important; transition-duration: 0.001ms !important; }
          .off-enter, .off-reveal { animation: none !important; }
          .off-marquee-track { animation: none !important; }
        }

        /* Responsive */
        @media (max-width: 1080px) {
          .off-service { grid-template-columns: 1fr; gap: 2rem; }
          .off-service-rev .off-stage { order: 0; }
          .off-stage { min-height: 24rem; }
          .off-studio-grid { grid-template-columns: 1fr; gap: 2.5rem; }
          .off-quote { max-width: 28ch; }
          .off-sec-head { grid-template-columns: 1fr; gap: 0.9rem; }
          .off-sec-note { max-width: 46ch; text-align: start; }
        }
        @media (max-width: 900px) {
          .off-hero-bottom { grid-template-columns: 1fr; gap: 2rem; }
          .off-hero-side { max-width: 44rem; }
        }
        @media (max-width: 820px) {
          .off-quote { max-width: none; }
        }
        @media (max-width: 640px) {
          .off-nav { display: none; }
          .off-mobile-nav { display: block; }
        }
        @media (max-width: 560px) {
          .off-header-in { min-height: 64px; }
          .off-header-cta { padding: 0.5rem 0.8rem; font-size: 0.8rem; }
          .off-hero { padding-top: 1.4rem; }
          .off-hero-top { font-size: 0.72rem; }
          .off-word { font-size: clamp(4.2rem, 24vw, 6rem); }
          .off-tagline { font-size: 2rem; }
          .off-actions { gap: 0.8rem 1rem; }
          .off-list { grid-template-columns: 1fr; }
          .off-stage { min-height: 19rem; padding: 1.2rem; }
          .off-posters { width: 19rem; max-width: 100%; }
          .off-contact-title { font-size: clamp(2.8rem, 13vw, 4rem); }
          .off-contact-bottom { flex-direction: column; align-items: flex-start; }
          .off-footer-in { font-size: 0.72rem; flex-wrap: nowrap; }
          .off-footer-note { display: none; }
        }
      `}</style>

      <a className="off-skip" href="#main">
        تخطَّ إلى المحتوى
      </a>

      <header className="off-header">
        <div className="off-shell off-header-in">
          <a className="off-logo" href="#top" aria-label="R2 PLATFORM — الرئيسية">
            <span lang="en" dir="ltr">R2 <span className="off-logo-b">PLATFORM</span></span>
            <span className="off-logo-mark" aria-hidden="true" />
          </a>

          <nav className="off-nav" aria-label="التنقل الرئيسي">
            <a href="#services">الخدمات</a>
            <a href="#studio">الاستوديو</a>
            <a href="#contact">تواصل</a>
          </nav>

          <a className="off-header-cta" href="#contact">
            ابدأ مشروعك <span aria-hidden="true">←</span>
          </a>
        </div>
      </header>

      <nav className="off-mobile-nav" aria-label="التنقل السريع">
        <div className="off-shell off-mobile-nav-in">
          <a href="#services">الخدمات</a>
          <a href="#studio">الاستوديو</a>
          <a href="#contact">تواصل</a>
        </div>
      </nav>

      <main id="main" tabIndex={-1}>
        <section className="off-hero" aria-labelledby="off-title">
          <div className="off-shell">
            <div className="off-hero-top off-enter">
              <span>استوديو إبداعي رقمي مستقل</span>
              <span>تصميم مواقع · إبداع إعلاني</span>
            </div>

            <h1 className="off-word" id="off-title" lang="en" dir="ltr">
              <span className="off-sr" lang="ar">R2 PLATFORM — استوديو إبداعي رقمي</span>
              <span aria-hidden="true">R2 PLATFORM</span>
            </h1>

            <div className="off-hero-bottom">
              <div className="off-hero-lead off-enter" style={{ animationDelay: '0.08s' }}>
                <p className="off-tagline">
                  لنبنِ <span>حضورك.</span>
                </p>
                <div className="off-actions">
                  <a className="off-btn" href="#contact">
                    ابدأ مشروعك <span aria-hidden="true">←</span>
                  </a>
                  <a className="off-link" href="#services">
                    اكتشف خدماتنا <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>

              <div className="off-hero-side off-enter" style={{ animationDelay: '0.14s' }}>
                <p>
                  <bdi>R2 PLATFORM</bdi> استوديو إبداعي رقمي يعمل مع العلامات الطموحة. نجمع تصميم المواقع
                  الاحترافي مع الإبداع الإعلاني، لنمنح نشاطك حضورًا واضحًا يصعب تجاهله.
                </p>
                <span className="off-hero-note">مواقع · إبداعات إعلانية · حضور رقمي</span>
              </div>
            </div>
          </div>
        </section>

        <div className="off-marquee" aria-hidden="true">
          <div className="off-marquee-track">
            {[0, 1].map((group) => (
              <div className="off-marquee-group" key={group}>
                {marquee.map((item) => (
                  <span className="off-marquee-item" key={`${group}-${item}`}>
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="off-section" id="services" aria-labelledby="off-services-title">
          <div className="off-shell">
            <div className="off-sec-head off-reveal">
              <span className="off-eyebrow">
                <span className="off-num">01</span> — الخدمات
              </span>
              <h2 className="off-h2" id="off-services-title">
                ما نصنعه.
              </h2>
              <p className="off-sec-note">تخصصان، لعلامة لا تُنسى.</p>
            </div>

            <article className="off-service off-reveal">
              <div className="off-service-copy">
                <div className="off-service-top">
                  <span className="off-index">01</span>
                  <h3>
                    {services[0].title}
                    <br />
                    {services[0].titleB}
                  </h3>
                </div>
                <p className="off-service-desc">{services[0].desc}</p>
                <ul className="off-list">
                  {services[0].items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="off-stage" aria-hidden="true">
                <div className="off-browser">
                  <div className="off-browser-bar" dir="ltr">
                    <i />
                    <i />
                    <i />
                    <span>R2 PLATFORM</span>
                  </div>
                  <div className="off-browser-body">
                    <span className="off-mock-kicker">استوديو إبداعي رقمي</span>
                    <span className="off-mock-word">R2 PLATFORM</span>
                    <span className="off-mock-line" />
                    <span className="off-mock-line short" />
                    <div className="off-mock-grid">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span className="off-mock-btn">ابدأ مشروعك</span>
                  </div>
                </div>
              </div>
            </article>

            <article className="off-service off-service-rev off-reveal">
              <div className="off-service-copy">
                <div className="off-service-top">
                  <span className="off-index">02</span>
                  <h3>
                    {services[1].title}
                    <br />
                    {services[1].titleB}
                  </h3>
                </div>
                <p className="off-service-desc">{services[1].desc}</p>
                <ul className="off-list">
                  {services[1].items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="off-stage" aria-hidden="true">
                <div className="off-posters">
                  <div className="off-poster off-poster-a">
                    <small>إعلان</small>
                    <strong>لافت</strong>
                  </div>
                  <div className="off-poster off-poster-b">
                    <small>حملة</small>
                    <span className="off-poster-dot" />
                    <strong>صدى</strong>
                  </div>
                  <div className="off-poster off-poster-c">
                    <small>إبداع</small>
                    <strong>حضور.</strong>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="off-studio" id="studio" aria-labelledby="off-studio-title">
          <div className="off-shell off-studio-in">
            <div className="off-studio-top off-reveal">
              <span className="off-eyebrow">
                <span className="off-num">02</span> — الاستوديو
              </span>
              <span>استوديو رقمي للعلامات الطموحة</span>
            </div>

            <h2 className="off-quote off-reveal" id="off-studio-title">
              كل علامة طموحة تستحق حضورًا <em>مميزًا</em>.
            </h2>

            <div className="off-studio-grid off-reveal">
              <p className="off-studio-copy">
                يجمع <bdi>R2 PLATFORM</bdi> بين تصميم المواقع والإبداع الإعلاني، لمساعدة العلامات على تقديم
                نفسها باحترافية والتميّز. الهدف بسيط: حضور رقمي يشبه علامتك، يخدم نشاطك، ويجعل الناس
                يلتفتون مرة أخرى.
              </p>

              <div className="off-audience">
                <span className="off-micro">نعمل مع</span>
                <ul>
                  {audience.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="off-contact" id="contact" aria-labelledby="off-contact-title">
          <div className="off-shell off-contact-in">
            <div className="off-contact-top off-reveal">
              <span className="off-eyebrow">
                <span className="off-num">03</span> — تواصل
              </span>
              <span className="off-micro">مشروعك القادم يبدأ هنا</span>
            </div>

            <h2 className="off-contact-title off-reveal" id="off-contact-title">
              لنبنِ <em>حضورك</em>.
            </h2>

            <div className="off-contact-bottom off-reveal">
              <p className="off-contact-note">
                لديك مشروع في ذهنك؟ لنصنع شيئًا استثنائيًا معًا. تواصل مع <bdi>R2 PLATFORM</bdi> لمناقشة
                مشروعك القادم.
              </p>
              <a className="off-mail" href={emailHref} lang="en" aria-label="أرسل بريدًا إلى R2 PLATFORM">
                {email} <span aria-hidden="true">↖</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="off-footer">
        <div className="off-shell off-footer-in">
          <span>© 2026 R2 - PLATFORM — جميع الحقوق محفوظة.</span>
          <span className="off-footer-note">استوديو رقمي للعلامات الطموحة.</span>
          <a href="#top">
            إلى الأعلى <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </div>
  )
}
