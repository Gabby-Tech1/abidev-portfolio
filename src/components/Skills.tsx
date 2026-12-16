import { BarChart3, Braces, Database } from "lucide-react";

const groups = [
  { number: "01", title: "Analysis", icon: BarChart3, items: ["Python", "Excel", "Data visualisation", "Tableau"] },
  { number: "02", title: "Databases", icon: Database, items: ["SQL", "MySQL", "Data organisation", "Web scraping"] },
  { number: "03", title: "Development", icon: Braces, items: ["HTML", "CSS", "JavaScript", "React Native"] },
];

const Skills = () => (
  <section id="skills" className="section-wrap section-block skills-section">
    <div className="section-label"><span>02</span> / MY TOOLKIT</div>
    <div className="section-intro">
      <h2>Tools I use<br />to <span className="serif-italic">find the thread.</span></h2>
      <p>A practical toolkit shaped by coursework, certificates, and project work—always growing with every new question.</p>
    </div>
    <div className="skill-grid">
      {groups.map(({ number, title, icon: Icon, items }) => (
        <article className="skill-card" key={title}>
          <div className="skill-card-top"><span>{number}</span><Icon size={21} strokeWidth={1.6} /></div>
          <h3>{title}</h3>
          <div className="skill-tags">{items.map((item) => <span key={item}>{item}</span>)}</div>
        </article>
      ))}
    </div>
  </section>
);

export default Skills;
