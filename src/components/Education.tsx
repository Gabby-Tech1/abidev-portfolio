import { ArrowUpRight, GraduationCap, Sparkles } from "lucide-react";

const Education = () => (
  <section id="education" className="section-wrap section-block journey-section">
    <div className="section-label"><span>04</span> / THE LEARNING SO FAR</div>
    <div className="section-intro journey-intro">
      <h2>A foundation<br />for <span className="serif-italic">what’s next.</span></h2>
      <p>Every new skill starts with a willingness to learn, experiment, and keep asking better questions.</p>
    </div>
    <div className="journey-list">
      <article className="journey-item">
        <div className="journey-icon"><GraduationCap size={23} /></div>
        <div className="journey-main"><span className="journey-kicker">2022 — 2026 · ACCRA, GHANA</span><h3>Bachelor of Science, Information Technology</h3><p>University of Ghana · Focus on information systems and data analytics</p></div>
        <span className="journey-index">01</span>
      </article>
      <article className="journey-item">
        <div className="journey-icon"><Sparkles size={21} /></div>
        <div className="journey-main"><span className="journey-kicker">PROFESSIONAL CERTIFICATE</span><h3>Google Data Analytics Certificate</h3><p>Training in data analysis, visualisation, Linux, MySQL, and Python</p></div>
        <span className="journey-index">02</span>
      </article>
    </div>
    <a className="inline-link" href="https://github.com/Abi-Success" target="_blank" rel="noreferrer">More about my work on GitHub <ArrowUpRight size={16} /></a>
  </section>
);

export default Education;
