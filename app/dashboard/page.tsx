"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight, Atom, BookOpen, BrainCircuit, Check, ChevronDown,
  CircleHelp, FlaskConical, GraduationCap, Languages, Menu, Play,
  Sparkles, Star, Target, TrendingUp, X, Zap
} from "lucide-react";

type Subject = "all" | "maths" | "science";

const lessons = [
  {
    id: 1, subject: "maths", className: "CLASS 8 · MATHEMATICS",
    title: "Understanding Algebra", description: "Discover how letters can represent numbers.",
    icon: "x", tone: "lavender", duration: "12 min", progress: 72,
    href: "/mathematics", actionLabel: "Browse Mathematics",
  },
  {
    id: 2, subject: "science", className: "CLASS 8 · SCIENCE",
    title: "Force & Pressure", description: "Explore how forces change the world around us.",
    icon: "atom", tone: "mint", duration: "15 min", progress: 35,
    href: "/#visual-learning", actionLabel: "Explore visual learning",
  },
  {
    id: 3, subject: "maths", className: "CLASS 8 · MATHEMATICS",
    title: "Area of Plane Figures", description: "Understand area with shapes you can explore.",
    icon: "shape", tone: "peach", duration: "10 min", progress: 0,
    href: "/mathematics/basic-geometry", actionLabel: "Explore geometry",
  },
];

const languages = ["English", "తెలుగు", "हिन्दी", "தமிழ்", "ಕನ್ನಡ", "മലയാളം", "বাংলা", "मराठी"];

export default function Home() {
  const [subject, setSubject] = useState<Subject>("all");
  const [language, setLanguage] = useState("English");
  const [languageOpen, setLanguageOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeNotice, setActiveNotice] = useState<{ message: string; href: string; actionLabel: string } | null>(null);
  const [activeNav, setActiveNav] = useState("Overview");
  const [dialogClosing, setDialogClosing] = useState(false);
  const dialogCloseTimer = useRef<number | null>(null);

  const filteredLessons = lessons.filter((lesson) => subject === "all" || lesson.subject === subject);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".app-shell");
    if (!root) return;

    const targets = root.querySelectorAll<HTMLElement>(".dashboard-reveal");
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
      || !("IntersectionObserver" in window)
    ) {
      targets.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    root.classList.add("dashboard-motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" },
    );

    const observeNewTargets = () => {
      root.querySelectorAll<HTMLElement>(".dashboard-reveal:not([data-dashboard-observed])")
        .forEach((element) => {
          element.dataset.dashboardObserved = "true";
          observer.observe(element);
        });
    };

    observeNewTargets();
    const mutations = new MutationObserver(observeNewTargets);
    mutations.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      root.classList.remove("dashboard-motion-ready");
    };
  }, []);

  useEffect(() => () => {
    if (dialogCloseTimer.current !== null) {
      window.clearTimeout(dialogCloseTimer.current);
    }
  }, []);

  const openNotice = (message: string, href: string, actionLabel: string) => {
    if (dialogCloseTimer.current !== null) {
      window.clearTimeout(dialogCloseTimer.current);
      dialogCloseTimer.current = null;
    }
    setDialogClosing(false);
    setActiveNotice({ message, href, actionLabel });
  };

  const closeNotice = () => {
    if (dialogCloseTimer.current !== null) return;

    setDialogClosing(true);
    dialogCloseTimer.current = window.setTimeout(() => {
      setActiveNotice(null);
      setDialogClosing(false);
      dialogCloseTimer.current = null;
    }, 170);
  };

  const navigate = (name: string) => {
    setActiveNav(name);
    setMobileMenu(false);
    if (name === "AI Teacher") {
      openNotice(
        "The AI Teacher is still in development. Explore our visual learning examples in the meantime.",
        "/#visual-learning",
        "Explore visual learning",
      );
    } else if (name === "Explore") {
      document.getElementById("learning-path")?.scrollIntoView({ behavior: "smooth" });
    } else if (name === "My progress") {
      document.getElementById("progress")?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <Link className="brand" href="/" aria-label="Learn Beyond Books home">
          <span className="brand-mark"><BrainCircuit size={23} strokeWidth={2.2} /></span>
          <span className="brand-name">learn beyond<span>books.</span></span>
        </Link>
        <div className="sidebar-label">LEARNING SPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {[
            { name: "Overview", icon: <BookOpen size={18} /> },
            { name: "AI Teacher", icon: <BrainCircuit size={18} /> },
            { name: "Explore", icon: <GraduationCap size={18} /> },
            { name: "My progress", icon: <TrendingUp size={18} /> },
          ].map((item) => (
            <button key={item.name} className={`nav-link ${activeNav === item.name ? "active" : ""}`} onClick={() => navigate(item.name)}>
              {item.icon}<span>{item.name}</span>
              {item.name === "AI Teacher" && <span className="nav-new">SOON</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><CircleHelp size={18} /></div>
            <strong>Need a little help?</strong>
            <p>Your learning journey is easier when you ask questions.</p>
            <button type="button" onClick={() => openNotice(
              "Our dedicated help centre is not available yet. Learn how the platform makes concepts visible.",
              "/#why-us",
              "About the platform",
            )}>Visit help centre <ArrowRight size={14} /></button>
          </div>
          <div className="profile-mini">
            <div className="avatar">S</div>
            <div><strong>Student account</strong><span>Class 8 · Learner</span></div>
            <ChevronDown size={16} className="muted-icon" />
          </div>
        </div>
      </aside>

      {mobileMenu && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setMobileMenu(false)} />}

      <section className="main-area">
        <header className="topbar">
          <button className="mobile-menu-button" aria-label="Open menu" onClick={() => setMobileMenu(true)}><Menu size={21} /></button>
          <div className="breadcrumb">Learning space <span>/</span> <strong>{activeNav}</strong></div>
          <div className="top-actions">
            <div className="language-wrap">
              <button className="language-button" aria-expanded={languageOpen} aria-controls="language-menu" onClick={() => setLanguageOpen(!languageOpen)}>
                <Languages size={17} /><span>{language}</span><ChevronDown size={14} />
              </button>
              <div id="language-menu" className={`language-menu${languageOpen ? " language-menu-open" : ""}`} aria-hidden={!languageOpen}>
                {languages.map((item) => (
                  <button
                    key={item}
                    type="button"
                    disabled={item !== "English"}
                    aria-label={item === "English" ? "English, current language" : `${item}, translation coming soon`}
                    onClick={() => { setLanguage(item); setLanguageOpen(false); }}
                  >
                    {item}
                    {language === item ? <Check size={14} /> : <small className="language-soon">SOON</small>}
                  </button>
                ))}
              </div>
            </div>
            <div className="top-avatar">S</div>
          </div>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-dot" /> YOUR PERSONAL LEARNING SPACE</div>
              <h1 className="dashboard-reveal welcome-title">Make today a <span>bright</span><br className="desktop-break" /> learning day.</h1>
              <p className="welcome-copy dashboard-reveal welcome-support">Every big idea starts with a little curiosity. What will you discover today?</p>
            </div>
            <div className="date-chip"><span className="date-sparkle">✳</span> Your journey, your pace</div>
          </section>

          <section className="hero-card dashboard-reveal dashboard-banner-reveal">
            <div className="hero-copy">
              <div className="hero-kicker"><Sparkles size={14} /> MEET YOUR LEARNING COMPANION</div>
              <h2>Curiosity has a<br /><em>new classroom.</em></h2>
              <p>The AI learning companion is in development. Explore visual examples and guided explanations while it takes shape.</p>
              <button className="primary-button" type="button" onClick={() => openNotice(
                "The AI Teacher is still in development. Explore our visual learning examples in the meantime.",
                "/#visual-learning",
                "Explore visual learning",
              )}>Explore visual learning <ArrowRight size={17} /></button>
              <div className="hero-footnote"><span className="tiny-stars">✦ ✦ ✦</span> Learn at your own pace, one idea at a time.</div>
            </div>
            <div className="hero-art" aria-label="Illustration of a learning planet and orbiting science symbols">
              <div className="orbit orbit-one" /><div className="orbit orbit-two" />
              <div className="planet"><div className="planet-shine" /><span>Lb</span></div>
              <div className="float-card float-card-top"><Atom size={21} /><span>Explore<br /><b>Science</b></span></div>
              <div className="float-card float-card-bottom"><span className="math-symbol">∑</span><span>Think<br /><b>Mathematically</b></span></div>
              <div className="tiny-orb orb-a" /><div className="tiny-orb orb-b" /><div className="tiny-orb orb-c" />
            </div>
          </section>

          <section className="stats-grid" id="progress">
            <div className="stat-card dashboard-reveal"><div className="stat-icon violet"><Target size={19} /></div><div><span className="stat-label">Learning streak</span><strong>4 <small>days</small></strong><span className="stat-note">Keep your spark alive</span></div></div>
            <div className="stat-card dashboard-reveal"><div className="stat-icon yellow"><BookOpen size={19} /></div><div><span className="stat-label">Lessons explored</span><strong>12</strong><span className="stat-note">You are making progress</span></div></div>
            <div className="stat-card dashboard-reveal"><div className="stat-icon green"><Zap size={19} /></div><div><span className="stat-label">Concept confidence</span><strong>76<small>%</small></strong><span className="stat-note">A great start!</span></div></div>
          </section>

          <section className="learning-section" id="learning-path">
            <div className="section-heading dashboard-reveal">
              <div><div className="section-eyebrow">PICK UP WHERE YOU LEFT OFF</div><h2>Your learning path</h2><p>Small steps today. Big discoveries tomorrow.</p></div>
              <button className="text-button" onClick={() => setSubject("all")}>View all lessons <ArrowRight size={16} /></button>
            </div>
            <div className="filter-row" role="group" aria-label="Filter lessons">
              {[{id:"all",label:"All subjects"},{id:"maths",label:"Mathematics"},{id:"science",label:"Science"}].map((item) => (
                <button key={item.id} className={`filter-pill ${subject === item.id ? "selected" : ""}`} onClick={() => setSubject(item.id as Subject)}>{item.label}</button>
              ))}
            </div>
            <div className="lesson-grid">
              {filteredLessons.map((lesson) => (
                <article className="lesson-card dashboard-reveal" key={lesson.id}>
                  <div className={`lesson-art ${lesson.tone}`}>
                    {lesson.icon === "atom" ? <Atom size={46} strokeWidth={1.5} /> : lesson.icon === "shape" ? <div className="shape-art"><span /><i /><b /></div> : <span className="algebra-art">x + y</span>}
                    <span className="lesson-duration"><Play size={11} fill="currentColor" /> {lesson.duration}</span>
                  </div>
                  <div className="lesson-body">
                    <div className="lesson-category">{lesson.className}</div>
                    <h3>{lesson.title}</h3>
                    <p>{lesson.description}</p>
                    <div className="lesson-progress-row"><span>{lesson.progress ? "Your progress" : "Ready to begin"}</span><strong>{lesson.progress ? `${lesson.progress}%` : "New lesson"}</strong></div>
                    <div className="progress-track"><span style={{ width: `${lesson.progress}%` }} /></div>
                    <Link className="lesson-button" href={lesson.href}>{lesson.actionLabel} <ArrowRight size={15} /></Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="bottom-banner dashboard-reveal">
            <div className="banner-icon"><FlaskConical size={23} /></div>
            <div><strong>Learning is better when you experiment.</strong><p>Our interactive Maths and Science labs are taking shape.</p></div>
            <button type="button" onClick={() => openNotice(
              "Interactive labs are in development. Try the Maths Tricks demonstration while they take shape.",
              "/#maths-tricks",
              "Visit Maths Tricks Lab",
            )}>Discover the labs <ArrowRight size={15} /></button>
          </section>

          <footer className="footer"><Link className="footer-brand" href="/">learn beyond<span>books.</span></Link><span>Made for curious minds. © 2026 Learn Beyond Books.</span><span>Learn visually. Understand deeply.</span></footer>
        </div>
      </section>

      {activeNotice && <div className={`modal-backdrop${dialogClosing ? " is-closing" : ""}`} role="presentation" onClick={closeNotice}>
        <div className={`notice-modal${dialogClosing ? " is-closing" : ""}`} role="dialog" aria-modal="true" aria-labelledby="notice-title" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" aria-label="Close" onClick={closeNotice}><X size={19} /></button>
          <div className="modal-icon"><Star size={24} /></div>
          <h2 id="notice-title">A new discovery is coming!</h2>
          <p>{activeNotice.message}</p>
          <Link className="primary-button modal-action" href={activeNotice.href}>{activeNotice.actionLabel} <ArrowRight size={16} /></Link>
        </div>
      </div>}
    </main>
  );
}
