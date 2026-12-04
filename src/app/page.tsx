import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Activity,
  BadgeCheck,
  BellRing,
  Check,
  ChevronRight,
  ClipboardList,
  HeartPulse,
  MapPin,
  Menu,
  Pill,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Store,
  UsersRound,
} from "lucide-react";

const features = [
  {
    icon: ScanLine,
    title: "Prescription intelligence",
    description:
      "Turn a prescription into a clear, organized medicine list—with every detail ready for your review.",
    color: "mint",
  },
  {
    icon: Store,
    title: "A smarter pharmacy network",
    description:
      "Discover nearby pharmacies and compare demo availability in one connected experience.",
    color: "blue",
  },
  {
    icon: HeartPulse,
    title: "Care that stays connected",
    description:
      "Keep medication routines, appointments, and health records together, wherever you are.",
    color: "lavender",
  },
];

const steps = [
  ["01", "Capture", "Add a prescription or health record."],
  ["02", "Review", "Check every detail and make it your own."],
  ["03", "Connect", "Find nearby care and pharmacy options."],
  ["04", "Manage", "Stay on top of medicines and visits."],
];

export default function Home() {
  return (
    <main>
      <header className="marketing-nav">
        <Link href="/" className="brand-lockup" aria-label="SwasthyaSetu home">
          <span className="brand-mark">
            <HeartPulse size={19} strokeWidth={2.5} />
          </span>
          <span>
            <strong>SwasthyaSetu</strong>
            <small>স্বাস্থ্যসেতু</small>
          </span>
        </Link>
        <nav className="marketing-links" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#features">Platform</a>
          <a href="#impact">Our impact</a>
        </nav>
        <div className="nav-actions">
          <Link className="language-toggle" href="/patient/assistant" aria-label="Open language options in the demo">
            EN <span>⌄</span>
          </Link>
          <Link className="button button-quiet" href="/signin">
            Sign in
          </Link>
          <Link className="button button-dark" href="/patient/dashboard">
            Explore <span>demo</span> <ArrowRight size={16} />
          </Link>
          <details className="marketing-mobile-menu">
            <summary aria-label="Open navigation menu">
              <Menu size={18} />
            </summary>
            <nav className="marketing-mobile-panel" aria-label="Mobile marketing navigation">
              <a href="#how-it-works">How it works <ChevronRight size={15} /></a>
              <a href="#features">Platform <ChevronRight size={15} /></a>
              <a href="#impact">Our impact <ChevronRight size={15} /></a>
              <div className="marketing-mobile-divider" />
              <Link href="/signin">Sign in <ArrowRight size={15} /></Link>
              <Link href="/patient/assistant">Language (EN / বাং) <ChevronRight size={15} /></Link>
            </nav>
          </details>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> HEALTHCARE, CONNECTED</div>
          <h1>Better care, <em>within reach.</em></h1>
          <p>
            One thoughtful platform for prescriptions, medicine access, and
            everyday health—built around the people who need it most.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary button-large" href="/patient/dashboard">
              Explore the platform <ArrowRight size={17} />
            </Link>
            <a className="text-link" href="#how-it-works">
              See how it works <ArrowDown size={15} />
            </a>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true">
              <span>R</span><span>M</span><span>A</span><span>+</span>
            </div>
            <div><strong>Care, made more connected</strong><small>Patients · Pharmacies · Providers</small></div>
          </div>
        </div>

        <div className="hero-art" aria-label="SwasthyaSetu patient dashboard preview">
          <div className="art-glow" />
          <div className="floating-pill float-one"><span className="tiny-icon mint-icon"><Pill size={16} /></span><span><b>Medicine routine</b><small>2 of 3 today</small></span><span className="mini-progress"><i /></span></div>
          <div className="floating-pill float-two"><span className="tiny-icon blue-icon"><MapPin size={16} /></span><span><b>Care nearby</b><small>Explore your area</small></span><ChevronRight size={16} /></div>
          <div className="dashboard-preview">
            <div className="preview-topbar"><div className="preview-brand"><span className="brand-mark small"><HeartPulse size={13} /></span><b>SwasthyaSetu</b></div><div className="preview-avatar">S</div></div>
            <div className="preview-greeting"><small>MONDAY, 12 MAY 2025</small><h3>Good morning, Samira <span>✦</span></h3><p>Your health, at a glance.</p></div>
            <div className="preview-stats">
              <div><span className="preview-stat-icon mint-icon"><Pill size={15} /></span><small>Active medicines</small><b>03</b><span className="stat-caption">All on track</span></div>
              <div><span className="preview-stat-icon peach-icon"><BellRing size={15} /></span><small>Next reminder</small><b>12:30 <small>PM</small></b><span className="stat-caption">Metformin · after lunch</span></div>
            </div>
            <div className="preview-routine">
              <div className="preview-section-title"><b>Today&apos;s routine</b><Link href="/patient/medications">See all <ArrowUpRight size={12} /></Link></div>
              <div className="routine-line"><span className="routine-time">08:00</span><span className="routine-dot done"><Check size={10} /></span><span className="routine-name"><b>Vitamin D3</b><small>1 tablet · after breakfast</small></span><span className="routine-status">Taken</span></div>
              <div className="routine-line"><span className="routine-time">12:30</span><span className="routine-dot upcoming"><Pill size={10} /></span><span className="routine-name"><b>Metformin 500 mg</b><small>1 tablet · after lunch</small></span><span className="routine-next">In 2h</span></div>
            </div>
          </div>
          <div className="art-caption"><span><span className="caption-dot" /> A clearer picture of your health</span><span>DEMO PREVIEW</span></div>
        </div>

        <div className="hero-bottom-note"><span>DESIGNED FOR EVERYDAY CARE</span><span>SCROLL TO EXPLORE <ArrowDown size={13} /></span></div>
      </section>

      <section className="trust-strip">
        <span>ONE PLATFORM. A MORE CONNECTED CARE JOURNEY.</span>
        <div><span><ShieldCheck size={15} /> Built with privacy in mind</span><span><UsersRound size={15} /> Designed for communities</span><span><BadgeCheck size={15} /> Human-reviewed by design</span></div>
      </section>

      <section className="section-block feature-section" id="features">
        <div className="section-heading">
          <div><div className="eyebrow">THE SWASTHYASETU ECOSYSTEM</div><h2>Small moments of care.<br /><em>One connected experience.</em></h2></div>
          <p>From understanding a prescription to keeping up with a care routine, we bring the pieces of everyday healthcare closer together.</p>
        </div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, description, color }, index) => (
            <article className="feature-card" key={title}>
              <div className={`feature-icon ${color}`}><Icon size={20} /></div>
              <span className="feature-number">0{index + 1}</span>
              <h3>{title}</h3><p>{description}</p>
              <Link href={index === 0 ? "/patient/prescriptions" : index === 1 ? "/patient/pharmacies" : "/patient/health"}>Explore feature <ArrowRight size={14} /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="journey-section" id="how-it-works">
        <div className="journey-intro">
          <div className="eyebrow">A JOURNEY THAT MAKES SENSE</div>
          <h2>Care shouldn&apos;t feel<br />like a <em>puzzle.</em></h2>
          <p>Bring your everyday health steps into one simple, familiar place.</p>
          <Link className="button button-dark" href="/patient/prescriptions">Try prescription demo <ArrowRight size={15} /></Link>
        </div>
        <div className="journey-steps">
          {steps.map(([number, title, description], index) => (
            <div className="journey-step" key={number}>
              <div className={`journey-marker ${index === 0 ? "active" : ""}`}>{index === 0 ? <ScanLine size={17} /> : number}</div>
              <div><span>STEP {number}</span><h3>{title}</h3><p>{description}</p></div>
            </div>
          ))}
        </div>
        <div className="journey-decoration"><Activity size={20} /><span>Every step, a little simpler.</span><div className="journey-wave" /></div>
      </section>

      <section className="impact-section" id="impact">
        <div className="impact-copy"><div className="eyebrow light-eyebrow">TECHNOLOGY WITH PURPOSE</div><h2>Better access is<br />a <em>shared mission.</em></h2><p>We believe a more connected healthcare journey can support a healthier, more resilient Bangladesh.</p><Link className="impact-link" href="/health-worker/maternal">See community care in action <ArrowRight size={15} /></Link></div>
        <div className="impact-cards">
          <article><span>SDG 3.8</span><HeartPulse size={21} /><h3>Care for everyone</h3><p>Supporting more accessible, connected pathways to essential health services.</p></article>
          <article><span>SDG 3.1</span><UsersRound size={21} /><h3>Stronger maternal care</h3><p>Helping community health workers keep visits and follow-ups in view.</p></article>
          <article><span>SDG 3.4</span><Activity size={21} /><h3>Health, over time</h3><p>Making routines and personal health tracking easier to stay connected to.</p></article>
        </div>
      </section>

      <section className="business-section">
        <div><div className="eyebrow">A MODEL BUILT TO LAST</div><h2>Good care can be<br /><em>good business, too.</em></h2><p>Sustainable tools for the people who make local care possible.</p></div>
        <div className="business-points"><span><Store size={17} /> Pharmacy SaaS</span><span><Stethoscope size={17} /> Clinic subscriptions</span><span><ClipboardList size={17} /> Institutional licensing</span><span><Sparkles size={17} /> Pharmacy analytics</span></div>
      </section>

      <footer className="marketing-footer"><Link href="/" className="brand-lockup"><span className="brand-mark"><HeartPulse size={19} /></span><span><strong>SwasthyaSetu</strong><small>স্বাস্থ্যসেতু</small></span></Link><span>Bridging every Bangladeshi to better healthcare.</span><span>© 2025 SwasthyaSetu · Prototype for Aethermind 2026</span></footer>
    </main>
  );
}
