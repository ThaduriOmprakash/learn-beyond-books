"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDown, ArrowRight, Atom, BookOpen, Check, Menu, Pencil, Play, Sparkles, X,
} from "lucide-react";

function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

function Brand() {
  return (
    <Link className="public-brand" href="/#top" aria-label="Learn Beyond Books home">
      <span className="brand-symbol" aria-hidden="true"><BookOpen size={19} strokeWidth={2.2} /></span>
      <span>learn beyond<span className="brand-second-line">books<span className="brand-period">.</span></span></span>
    </Link>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="public-header">
      <div className="nav-inner">
        <Brand />
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="public-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="public-navigation" className={`public-nav${menuOpen ? " nav-open" : ""}`} aria-label="Main navigation">
          <Link href="/#visual-learning" onClick={closeMenu}>Explore learning</Link>
          <Link href="/mathematics" onClick={closeMenu}>Mathematics</Link>
          <Link href="/#maths-tricks" onClick={closeMenu}>Maths tricks</Link>
          <Link href="/#store" onClick={closeMenu}>Digital store</Link>
          <Link href="/#why-us" onClick={closeMenu}>About</Link>
          <Link className="nav-cta" href="/mathematics" onClick={closeMenu}>Start learning <ArrowRight size={15} /></Link>
        </nav>
      </div>
    </header>
  );
}

function HeroIllustration() {
  return (
    <div className="hero-illustration" role="img" aria-label="A visual lesson showing how a circle can be understood in parts">
      <div className="hero-note note-top"><Pencil size={13} /> a little at a time</div>
      <div className="hero-orbit orbit-left" />
      <div className="hero-orbit orbit-right" />
      <div className="hero-sun"><span>ideas<br />in motion</span></div>
      <div className="hero-paper">
        <div className="paper-label">TODAY&apos;S LITTLE DISCOVERY</div>
        <div className="circle-diagram" aria-hidden="true">
          <div className="circle-sector" />
          <span className="circle-line line-one" />
          <span className="circle-line line-two" />
          <span className="circle-line line-three" />
          <span className="circle-center" />
        </div>
        <div className="paper-caption">One whole, seen in parts.</div>
        <div className="paper-equation">¼ + ¼ + ¼ + ¼ = 1</div>
      </div>
      <div className="hero-sticker"><Sparkles size={14} /> LOOK CLOSER</div>
      <div className="hero-doodle" aria-hidden="true">↗</div>
      <div className="hero-small-card"><span className="mini-card-icon"><Atom size={17} /></span><span>Wonder leads<br /><strong>somewhere.</strong></span></div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  children,
  centered = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading-public${centered ? " heading-centered" : ""}`}>
      <div className="section-eyebrow-public"><span />{eyebrow}</div>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

function Footer() {
  return (
    <footer className="public-footer">
      <div className="footer-main">
        <div className="footer-about">
          <Brand />
          <p>Learn visually. Understand deeply.<br />Go beyond textbooks.</p>
        </div>
        <div className="footer-links">
          <span className="footer-label">FIND YOUR NEXT IDEA</span>
          <Link href="/#visual-learning">Visual learning</Link>
          <Link href="/mathematics">Mathematics</Link>
          <Link href="/#maths-tricks">Maths Tricks Lab</Link>
          <Link href="/#store">Digital store</Link>
        </div>
        <div className="footer-links">
          <span className="footer-label">YOUR SPACE</span>
          <Link href="/dashboard">Student dashboard <ArrowRight size={13} /></Link>
          <Link href="/#why-us">About the platform</Link>
          <Link href="/mathematics">Start exploring</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Learn Beyond Books</span>
        <span>Made for curious minds, everywhere. <span aria-hidden="true">✳</span></span>
      </div>
    </footer>
  );
}

export default function Home() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    document.documentElement.classList.add("reveal-enabled");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="public-site" id="top">
      <Header />
      <section className="public-hero paper-grid">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow-tag"><span className="eyebrow-star">✳</span> A NEW WAY TO SEE WHAT YOU LEARN</div>
            <h1>Learning becomes clearer when you can <em>see it.</em></h1>
            <p className="hero-description">Explore mathematics and science through visual explanations, interactive experiences and practical learning resources.</p>
            <div className="hero-actions">
              <Link className="button-primary" href="/#visual-learning">Explore learning <ArrowRight size={17} /></Link>
              <Link className="button-text" href="/#maths-tricks">Discover Maths Tricks <span className="circle-arrow"><ArrowDown size={15} /></span></Link>
            </div>
            <div className="hero-footnote"><span className="footnote-line" />For curious learners in Classes 6–10</div>
          </div>
          <Reveal className="hero-art-wrap">
            <HeroIllustration />
          </Reveal>
        </div>
        <Link className="scroll-cue" href="/#why-us"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></Link>
      </section>

      <section className="why-section section-pad" id="why-us">
        <div className="section-container">
          <Reveal>
            <SectionHeading eyebrow="A BETTER WAY TO MAKE SENSE OF IT" title={<>Don&apos;t just read it.<br /><em>Understand it.</em></>}>
              Hard ideas don&apos;t have to stay hard. When students can see how a concept works, every piece starts to click into place.
            </SectionHeading>
          </Reveal>
          <div className="comparison-grid">
            <Reveal className="comparison-card traditional-card">
              <div className="comparison-topline"><span className="comparison-index">01</span><span>THE USUAL WAY</span></div>
              <h3>A formula on a page.</h3>
              <div className="traditional-visual">
                <span className="formula-label">AREA OF A CIRCLE</span>
                <div className="formula-big">A = πr<sup>2</sup></div>
                <div className="formula-underlines"><span /><span /><span /></div>
                <span className="scribble-question">But why? <b>↗</b></span>
              </div>
              <p>Definitions can tell you <em>what</em>. It can be harder to picture the why.</p>
            </Reveal>
            <div className="comparison-connector" aria-hidden="true"><ArrowRight size={19} /></div>
            <Reveal className="comparison-card visual-card">
              <div className="comparison-topline"><span className="comparison-index">02</span><span>THE LBB WAY</span></div>
              <h3>A concept you can see.</h3>
              <div className="visual-compare-art">
                <div className="compare-orbit" />
                <div className="compare-circle"><span className="radius-line" /><span className="radius-label">r</span></div>
                <div className="compare-sticky">Watch each<br />piece add up.</div>
                <span className="compare-arrow">↗</span>
              </div>
              <p>Watch the pieces fit together, then build understanding that lasts.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="learning-section-public section-pad paper-grid" id="visual-learning">
        <div className="section-container">
          <Reveal>
            <SectionHeading eyebrow="VISUAL LEARNING" title={<>Turn difficult concepts into<br /><em>visual experiences.</em></>}>
              Step inside an idea. Explore carefully drawn explanations, guided examples and activities that invite you to think.
            </SectionHeading>
          </Reveal>
          <div className="learning-showcase">
            <Reveal className="showcase-main">
              <div className="showcase-copy">
                <span className="showcase-kicker"><span className="showcase-dot" /> MATHS, MADE VISIBLE</span>
                <h3>See how shapes<br />share their space.</h3>
                <p>A visual peek at geometry: compare a rectangle with the triangles inside it and see why the area formula makes sense.</p>
                <Link className="showcase-link" href="/mathematics">Explore Mathematics <ArrowRight size={15} /></Link>
              </div>
              <div className="area-demo" role="img" aria-label="A rectangle of width w and height h split into two equal triangles, each with area one-half w times h, together totaling w times h">
                <span className="demo-caption">SAME SPACE, TWO WAYS</span>
                <div className="demo-rectangle"><span className="triangle-a" /><span className="triangle-b" /><span className="demo-diagonal" /><span className="demo-side side-height">h</span><span className="demo-side side-width">w</span></div>
                <div className="demo-equation"><span>½ × w × h</span><b>=</b><span>½ × w × h</span></div>
                <div className="demo-total">Together: <strong>w × h</strong></div>
              </div>
              <span className="demo-only-tag"><Play size={11} /> ILLUSTRATIVE PREVIEW</span>
            </Reveal>
            <div className="learning-points">
              <Reveal className="learning-point point-blue">
                <span className="point-icon"><Atom size={19} /></span>
                <div><h4>Science you can picture</h4><p>Diagrams and demonstrations make invisible processes easier to imagine.</p></div>
              </Reveal>
              <Reveal className="learning-point point-yellow">
                <span className="point-icon"><Pencil size={18} /></span>
                <div><h4>Worked through, step by step</h4><p>Follow the thinking behind an answer—not only the final result.</p></div>
              </Reveal>
              <Reveal className="learning-point point-green">
                <span className="point-icon"><Check size={18} /></span>
                <div><h4>Practice that builds confidence</h4><p>Activities and quizzes help you check what makes sense to you.</p></div>
              </Reveal>
            </div>
          </div>
          <p className="preview-disclaimer">Illustrations on this page are previews of our visual learning style, not interactive lesson simulations.</p>
        </div>
      </section>

      <section className="maths-section section-pad" id="maths-tricks">
        <div className="section-container maths-layout">
          <Reveal className="maths-copy">
            <div className="section-eyebrow-public"><span />MATHS TRICKS LAB</div>
            <h2>Make numbers your <em>playground.</em></h2>
            <p>Useful shortcuts can make mental maths feel less like a chore and more like a satisfying little puzzle.</p>
            <div className="trick-list">
              <span><Check size={14} /> Multiplication shortcuts</span>
              <span><Check size={14} /> Division techniques</span>
              <span><Check size={14} /> Squares, roots & percentages</span>
              <span><Check size={14} /> Mental maths challenges</span>
            </div>
            <Link className="button-dark" href="/#explore">Explore the three pillars <ArrowRight size={16} /></Link>
          </Reveal>
          <Reveal className="maths-board-wrap">
            <div className="maths-board">
              <div className="board-top"><span><span className="board-led" /> A SHORTCUT TO TRY</span><span className="board-stamp">MATHS / 01</span></div>
              <div className="sum-prompt">Try this one in your head.</div>
              <div className="sum-main">48 × 52 <span>= ?</span></div>
              <div className="sum-rule"><span>THE IDEA</span><span className="rule-line" /></div>
              <p className="sum-explanation">Both numbers are 2 away from 50. Use the difference of squares:</p>
              <div className="sum-step"><span className="step-number">1</span><span>(50 − 2)(50 + 2)</span><span className="step-note">rewrite around 50</span></div>
              <div className="sum-step"><span className="step-number">2</span><span>50<sup>2</sup> − 2<sup>2</sup></span><span className="step-note">a² − b²</span></div>
              <div className="sum-answer"><span>2500 − 4</span><b>=</b><strong>2496</strong></div>
              <div className="board-foot"><span>Because (a − b)(a + b) = a² − b²</span><span className="hand-check">that&apos;s it! <b>↗</b></span></div>
            </div>
            <div className="maths-sparkle sparkle-one">✳</div><div className="maths-sparkle sparkle-two">+</div>
          </Reveal>
        </div>
      </section>

      <section className="store-section section-pad paper-grid" id="store">
        <div className="section-container">
          <Reveal className="store-intro">
            <SectionHeading eyebrow="THE DIGITAL EDUCATIONAL STORE" title={<>Learning resources<br /><em>worth keeping.</em></>}>
              Thoughtful materials for curious students, supportive parents and busy teachers—all together in one growing catalogue.
            </SectionHeading>
            <div className="coming-note"><span className="coming-dot" /> CATALOGUE PREVIEW <span className="note-divider" /> Purchasing is coming soon</div>
          </Reveal>
          <div className="product-grid">
            <Reveal className="product-card">
              <div className="product-art workbook-art">
                <div className="mock-cover cover-maths"><span className="cover-kicker">LEARN BY SEEING</span><strong>Maths,<br /><em>unlocked.</em></strong><span className="cover-doodle">x² + y²</span><i className="cover-corner" /></div>
                <span className="product-type">WORKBOOK</span>
              </div>
              <div className="product-info"><span>FOR STUDENTS · CLASSES 6–10</span><h3>Maths workbooks</h3><p>Practice pages for exploring number, pattern and problem solving.</p></div>
            </Reveal>
            <Reveal className="product-card">
              <div className="product-art science-art">
                <div className="mock-sheet"><span className="sheet-heading">THE LIVING WORLD</span><span className="sheet-line" /><div className="leaf-drawing"><i /><b /><span /></div><span className="sheet-label">observe • wonder • learn</span><span className="sheet-question">What do you notice?</span></div>
                <span className="product-type">WORKSHEET</span>
              </div>
              <div className="product-info"><span>FOR STUDENTS · SCIENCE</span><h3>Science worksheets</h3><p>Guided observations and clear diagrams to bring topics to life.</p></div>
            </Reveal>
            <Reveal className="product-card">
              <div className="product-art guide-art">
                <div className="mock-guide"><span className="guide-kicker">KEEP THIS HANDY</span><div className="guide-pi">π</div><strong>Formula<br />field guide</strong><span className="guide-rule" /><span className="guide-note">A quick reference for curious minds</span></div>
                <span className="product-type">STUDENT EBOOK</span>
              </div>
              <div className="product-info"><span>FOR LEARNERS & TEACHERS</span><h3>Guides & lesson plans</h3><p>Formula guides, eBooks, teacher lesson plans and period plans in the works.</p></div>
            </Reveal>
          </div>
          <div className="store-bottom"><BookOpen size={17} /><span>Product previews are illustrative. This catalogue is not yet available for purchase.</span><span className="coming-soon-pill">COMING SOON</span></div>
        </div>
      </section>

      <section className="pillars-section section-pad" id="explore">
        <div className="section-container">
          <Reveal><SectionHeading eyebrow="ONE PLATFORM, MANY WAYS TO LEARN" title={<>Find the way that makes<br /><em>it click for you.</em></>} centered>
            Three thoughtfully connected ways to go beyond the textbook.
          </SectionHeading></Reveal>
          <div className="pillars-grid">
            <Reveal className="pillar-card pillar-visual">
              <div className="pillar-number">01 / SEE IT</div>
              <div className="pillar-art visual-pillar-art"><span className="pillar-shape shape-a" /><span className="pillar-shape shape-b" /><span className="pillar-pencil">↗</span><span className="pillar-art-label">idea → aha!</span></div>
              <h3>Visual learning</h3><p>Maths and science explanations that help make the abstract feel tangible.</p><Link href="/#visual-learning">Take a look <ArrowRight size={15} /></Link>
            </Reveal>
            <Reveal className="pillar-card pillar-maths">
              <div className="pillar-number">02 / TRY IT</div>
              <div className="pillar-art maths-pillar-art"><span>48</span><i>×</i><span>52</span><b>= 2496</b><span className="pillar-squiggle">shortcuts, not shortcuts in thinking</span></div>
              <h3>Maths Tricks Lab</h3><p>Handy strategies for multiplication, division and mental mathematics.</p><Link href="/#maths-tricks">Try a trick <ArrowRight size={15} /></Link>
            </Reveal>
            <Reveal className="pillar-card pillar-store">
              <div className="pillar-number">03 / KEEP IT</div>
              <div className="pillar-art store-pillar-art"><div className="pillar-book book-back" /><div className="pillar-book book-front"><span>IDEAS<br />TO KEEP</span><i>✳</i></div><span className="pillar-book-caption">a growing library</span></div>
              <h3>Digital store</h3><p>Workbooks, eBooks and teaching resources, coming to a catalogue near you.</p><Link href="/#store">See the catalogue <ArrowRight size={15} /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="final-cta paper-grid">
        <Reveal className="cta-content">
          <div className="cta-doodle cta-doodle-left">✳</div><div className="cta-doodle cta-doodle-right">↙</div>
          <div className="eyebrow-tag"><span className="eyebrow-star">✳</span> YOUR CURIOSITY LOOKS GOOD ON YOU</div>
          <h2>Your next learning discovery <em>starts here.</em></h2>
          <p>Pick a subject, follow a question, and see where it takes you.</p>
          <Link className="button-primary" href="/mathematics">Start exploring <ArrowRight size={17} /></Link>
        </Reveal>
      </section>
      <Footer />
    </main>
  );
}
