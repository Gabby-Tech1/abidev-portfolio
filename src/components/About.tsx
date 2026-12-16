import { ArrowUpRight } from "lucide-react";

const About = () => (
  <section id="about" className="section-wrap section-block about-section">
    <div className="section-label"><span>01</span> / A LITTLE ABOUT ME</div>
    <div className="about-layout">
      <h2>Good questions<br />lead to <span className="serif-italic">better</span><br />answers.</h2>
      <div className="about-copy">
        <p className="lead-copy">My background is in Information Technology at the University of Ghana, with a growing focus on data analytics.</p>
        <p>I enjoy working through the details: preparing data, asking the right questions, and making results easier to understand. My learning so far includes the Google Data Analytics Certificate and hands-on work with Python, SQL, and data visualisation.</p>
        <a className="inline-link" href="#projects">A look at what I’ve been working on <ArrowUpRight size={16} /></a>
      </div>
    </div>
    <div className="about-stamp" aria-hidden="true">AA<span>✳</span></div>
  </section>
);

export default About;
