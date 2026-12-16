import { ArrowUpRight, Github, MapPin } from "lucide-react";

const Contact = () => (
  <section id="contact" className="contact-section">
    <div className="contact-inner section-wrap">
      <div className="section-label"><span>05</span> / OPEN TO WHAT’S NEXT</div>
      <div className="contact-layout">
        <div>
          <p className="eyebrow contact-eyebrow"><span className="status-dot" /> Let’s connect</p>
          <h2>Have a question<br />or an idea?<br /><span className="serif-italic">I’d love to hear it.</span></h2>
        </div>
        <div className="contact-aside">
          <p>I’m always glad to connect with people who care about data, thoughtful technology, and what we can learn from both.</p>
          <a className="button button-light" href="https://github.com/Abi-Success" target="_blank" rel="noreferrer">
            <Github size={17} /> Connect on GitHub <ArrowUpRight size={16} />
          </a>
          <span className="contact-location"><MapPin size={15} /> Accra, Ghana</span>
        </div>
      </div>
      <div className="contact-decoration" aria-hidden="true">✳</div>
    </div>
  </section>
);

export default Contact;
