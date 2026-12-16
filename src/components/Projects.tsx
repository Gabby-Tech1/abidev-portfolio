import { BarChart3, Code2, Database, Search } from "lucide-react";

const projects = [
  {
    number: "01", type: "DATA ANALYSIS", title: "Finding the signal",
    description: "A data analysis project using SQL, Python, and web scraping to explore a dataset and draw out useful insights.",
    tools: ["SQL", "Python", "Web scraping"], icon: Search, tone: "project-sand",
  },
  {
    number: "02", type: "WEB DEVELOPMENT", title: "Missing Grade Report System",
    description: "A responsive reporting website designed to make missing grade information easier to follow and manage.",
    tools: ["HTML", "CSS", "JavaScript"], icon: Code2, tone: "project-lilac",
  },
  {
    number: "03", type: "DATA VISUALISATION", title: "From rows to relationships",
    description: "A Tableau dashboard project exploring data trends and presenting findings in a way that supports decisions.",
    tools: ["Tableau", "Data visualisation"], icon: BarChart3, tone: "project-blue",
  },
  {
    number: "04", type: "DATABASE DESIGN", title: "Front-end Grading Report",
    description: "A grading report management project built around organising, retrieving, and protecting information.",
    tools: ["React Native", "MySQL"], icon: Database, tone: "project-peach",
  },
];

const Projects = () => (
  <section id="projects" className="projects-section section-block">
    <div className="section-wrap">
      <div className="section-label"><span>03</span> / SELECTED WORK</div>
      <div className="section-intro projects-intro">
        <h2>Small steps.<br /><span className="serif-italic">Real questions.</span></h2>
        <p>Projects that have helped me connect analysis, technology, and the people who use the results.</p>
      </div>
      <div className="project-grid">
        {projects.map(({ number, type, title, description, tools, icon: Icon, tone }) => (
          <article className={`project-card ${tone}`} key={number}>
            <div className="project-card-top"><span>{number} / {type}</span></div>
            <div className="project-art" aria-hidden="true">
              <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
              <div className="art-icon"><Icon size={34} strokeWidth={1.35} /></div>
              <span className="art-cross cross-one">✳</span><span className="art-cross cross-two">✳</span>
            </div>
            <div className="project-content">
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="project-tools">{tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
