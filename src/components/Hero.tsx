import { ArrowDown, ArrowUpRight } from "lucide-react";
import Me from "@/assets/me.jpg";

const Hero = () => (
  <section id="home" className="hero section-wrap">
    <div className="hero-copy">
      <p className="eyebrow"><span className="status-dot" /> Aspiring data analyst · Accra, Ghana</p>
      <h1>Making data<br />make <span className="highlight-word">sense.</span></h1>
      <p className="hero-description">
        Hi, I’m Abigail Afful. I explore data, find the story within it, and turn
        useful patterns into clear, thoughtful insights.
      </p>
      <div className="hero-actions">
        <a className="button button-primary" href="#projects">Explore my work <ArrowDown size={16} /></a>
        <a className="text-link" href="https://github.com/Abi-Success" target="_blank" rel="noreferrer">
          GitHub profile <ArrowUpRight size={15} />
        </a>
      </div>
      <div className="hero-footnote"><span className="footnote-line" /> Curious by nature. Driven by evidence.</div>
    </div>

    <div className="hero-visual" aria-label="Portrait of Abigail Afful">
      <div className="portrait-frame">
        <img src={Me} alt="Abigail Afful outdoors" />
        <div className="portrait-note"><span className="note-spark">✳</span><span>Curiosity<br />in practice</span></div>
      </div>
      <div className="visual-index">PORTFOLIO&nbsp; / &nbsp;2026</div>
      <div className="visual-number">01<span>—</span>06</div>
    </div>
    <div className="hero-orb" aria-hidden="true" />
  </section>
);

export default Hero;
