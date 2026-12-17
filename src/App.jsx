import { useEffect, useRef, useState } from "react";
import "./App.css";

export { LegacyApp };

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [caseStudy, setCaseStudy] = useState(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const sections = [...document.querySelectorAll("main section[id]")];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -65%", threshold: [0.05, 0.2, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  useEffect(() => {
    if (!caseStudy) return;

    closeButtonRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") setCaseStudy(null);
    };

    document.body.classList.add("modal-open");
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [caseStudy]);

  const featuredProjects = [
    {
      name: "PlaceBack",
      image: null,
      imageLabel: "PlaceBack",
      alt: "PlaceBack application screenshot placeholder",
      summary: "A full-stack object management and reminder application designed to help users keep track of physical items and associated reminders.",
      problem: "Users need a clear way to record objects, locate their information, and associate time-sensitive reminders with them.",
      contribution: "Led a six-member Agile team as Project Manager and Scrum Master while contributing to backend integration and reminder functionality.",
      decisions: "REST API endpoints connect the React frontend to the Node.js and Express.js backend, with SQLite used for persistent object and reminder data.",
      tech: ["React", "Node.js", "Express.js", "SQLite", "REST APIs", "Vitest"],
      github: "https://github.com/HillaryAdovlo04/PlaceBack",
      needsScreenshot: "PlaceBack application screenshot",
    },
    {
      name: "Event Planner",
      image: "/screenshots/event-planner.svg",
      alt: "Event Planner application interface",
      summary: "A full-stack application for creating and managing events, guests, RSVPs, schedules, and personalized event details.",
      problem: "Planning an event often requires coordinating event details, guest responses, and schedules across disconnected tools.",
      contribution: "Implemented event creation and management flows, guest and RSVP functionality, calendar organization, and customizable event settings.",
      decisions: "Used React and Vite for the frontend with Zustand for state management and Spring Boot with H2 for the backend data layer.",
      tech: ["React", "Vite", "Zustand", "Spring Boot", "H2"],
      github: "https://github.com/HillaryAdovlo04/Event-planning",
    },
    {
      name: "Course Scheduling with Graph Coloring",
      image: null,
      imageLabel: "Graph Coloring",
      alt: "Graph coloring course scheduling visualization placeholder",
      summary: "An algorithmic scheduling solution that models course conflicts and assigns time slots using graph coloring techniques.",
      problem: "Courses with shared instructors or overlapping constraints cannot be assigned the same time slot.",
      contribution: "Built the conflict graph and implemented greedy coloring, DSatur, exact backtracking, and automated test validation.",
      decisions: "Adjacency sets represent conflicts, making the graph structure explicit and supporting duplicate-conflict, empty-graph, and triangle-graph checks.",
      tech: ["Python", "Graph Algorithms", "Data Structures"],
      github: "https://github.com/HillaryAdovlo04/Graph-Coloring-Visualizer",
      needsScreenshot: "Course scheduling graph visualization or results comparison",
    },
  ];

  const navItems = [
    ["projects", "Projects"],
    ["experience", "Experience"],
    ["about", "About"],
    ["skills", "Skills"],
    ["contact", "Contact"],
  ];

  return (
    <div className="portfolio redesign">
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <header className="navbar redesign-navbar">
        <a className="logo" href="#hero" aria-label="Hillary Adovlo, back to top">Hillary Adovlo</a>

        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span><span></span><span></span>
        </button>

        <nav id="primary-navigation" className={menuOpen ? "open" : ""} aria-label="Primary navigation">
          {navItems.map(([id, label]) => (
            <a
              key={id}
              className={activeSection === id ? "active" : ""}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main id="main-content">
        <section className="hero redesign-hero" id="hero">
          <div className="hero-copy">
            <p className="intro">Hi, I'm Hillary Adovlo.</p>
            <h1>Full-Stack Developer <span>with a focus on Artificial Intelligence.</span></h1>
            <p className="hero-description">
              I'm a Computer Science student at the University of Nebraska at Omaha and a former FNBO Technology Intern,
              passionate about developing intuitive, reliable software.
            </p>
            <div className="hero-buttons">
              <a className="primary-button" href="#projects">Explore My Work</a>
              <a className="secondary-button" href="/resume.pdf" target="_blank" rel="noreferrer">View Resume</a>
            </div>
            <div className="hero-links">
              <a href="https://github.com/HillaryAdovlo04" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
              <a href="https://www.linkedin.com/in/hillary-adovlo-468047284" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            </div>
          </div>

          <div className="hero-facts" aria-label="Professional highlights">
            <div><span>Experience</span><strong>Former FNBO Technology Intern</strong></div>
            <div><span>Focus</span><strong>Full-Stack Development</strong></div>
            <div><span>Graduation</span><strong>December 2027</strong></div>
          </div>
        </section>

        <section className="projects-section redesign-section" id="projects">
          <div className="section-heading">
            <p className="section-label">Selected Work</p>
            <h2>Featured projects</h2>
          </div>

          <div className="featured-project-list">
            {featuredProjects.map((project) => (
              <article className="featured-project-row" key={project.name}>
                {project.image ? (
                  <div className="project-image">
                    <img src={project.image} alt={project.alt} loading="lazy" />
                  </div>
                ) : (
                  <div className="project-fallback" role="img" aria-label={project.alt}>
                    <span>{project.imageLabel}</span>
                    <p>Application preview placeholder</p>
                    <small>Needs screenshot: {project.needsScreenshot}</small>
                  </div>
                )}

                <div className="project-content">
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.summary}</p>
                  <div className="project-detail-grid">
                    <div><strong>Problem</strong><p>{project.problem}</p></div>
                    <div><strong>My contribution</strong><p>{project.contribution}</p></div>
                    <div><strong>Technical decisions</strong><p>{project.decisions}</p></div>
                  </div>
                  <div className="technology-tags">
                    {project.tech.map((technology) => <span key={technology}>{technology}</span>)}
                  </div>
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer">View GitHub <span aria-hidden="true">↗</span></a>
                    <button type="button" onClick={() => setCaseStudy(project)}>View Case Study</button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="additional-projects">
            <div className="section-heading compact-heading">
              <p className="section-label">More Work</p>
              <h2>Additional projects</h2>
            </div>
            <div className="additional-project-grid">
              <article className="additional-project-card">
                <h3>Bank Tycoon</h3>
                <p>A browser-based bank management game focused on interactive decisions, growth, and customer satisfaction.</p>
                <div className="technology-tags"><span>React</span><span>Vite</span><span>JavaScript</span></div>
                <a href="https://github.com/HillaryAdovlo04/Bank-Tycoon-bank" target="_blank" rel="noreferrer">View GitHub ↗</a>
              </article>
              <article className="additional-project-card">
                <h3>Portfolio Website</h3>
                <p>A responsive React portfolio for presenting projects, experience, skills, and downloadable resume support.</p>
                <div className="technology-tags"><span>React</span><span>Vite</span><span>CSS</span></div>
                <a href="https://github.com/HillaryAdovlo04/hillary-portfolio" target="_blank" rel="noreferrer">View GitHub ↗</a>
              </article>
            </div>
          </div>
        </section>

        <section className="experience-section redesign-section" id="experience">
          <div className="section-heading">
            <p className="section-label">Experience</p>
            <h2>Professional experience</h2>
          </div>

          <article className="experience-feature">
            <div className="experience-meta"><span>May 2026 – August 2026</span><strong>Completed</strong></div>
            <div className="experience-main">
              <p className="company-name">First National Bank of Omaha</p>
              <h3>Technology Intern</h3>
              <div className="experience-subsections">
                <div><h4>Production Development</h4><p>Contributed to development stories for FNBO's public website that were reviewed and deployed to production. Worked with engineers on CI/CD flows, story deployment, and monitoring for live features.</p></div>
                <div><h4>Savings Goal Tracker</h4><p>Designed and developed interactive savings goal UI and business logic for multiple personalized goals across savings accounts. Implemented progress calculations that capped goal completion at 100%.</p></div>
                <div><h4>Debt Consolidation Platform</h4><p>Collaborated with an intern team on a React and Vite debt consolidation experience with a Python backend and chatbot functionality. The solution was hosted with AWS and presented to stakeholders.</p></div>
              </div>
              <div className="technology-tags"><span>React</span><span>JavaScript</span><span>AWS</span><span>CI/CD</span><span>Python</span></div>
            </div>
          </article>

          <div className="compact-experience-grid">
            <article><span>March 2026 – Present</span><h3>UNO Ambassador</h3><p>University of Nebraska at Omaha · Lead campus tours and support admissions events for prospective students and families.</p></article>
            <article><span>June 2022 – May 2026</span><h3>Walmart Associate</h3><p>Assisted customers with product questions and issue resolution in a fast-paced retail environment.</p></article>
          </div>
        </section>

        <section className="about-section redesign-section" id="about">
          <div className="section-heading">
            <p className="section-label">About Me</p>
            <h2>Building with purpose.</h2>
          </div>
          <div className="about-layout">
            <div className="about-copy">
              <p>I'm a Computer Science student at the University of Nebraska at Omaha, specializing in Artificial Intelligence. I'm passionate about developing intuitive, reliable software and exploring how technology can improve everyday experiences.</p>
              <p>My experience includes full-stack development, backend integration, and Agile software development. Through my internship at FNBO and various software engineering projects, I've gained hands-on experience building applications, collaborating with development teams, and turning ideas into functional products.</p>
              <p>As I work toward graduating in December 2027, I'm continuing to expand my expertise in software engineering and artificial intelligence, with a particular interest in creating technology that is both innovative and accessible.</p>
            </div>
            <dl className="about-details">
              <div><dt>Education</dt><dd>Bachelor of Science in Computer Science at UNO</dd></div>
              <div><dt>Concentration</dt><dd>Artificial Intelligence</dd></div>
              <div><dt>Graduation</dt><dd>December 2027</dd></div>
            </dl>
          </div>
        </section>

        <section className="skills-section redesign-section" id="skills">
          <div className="section-heading">
            <p className="section-label">Technical Skills</p>
            <h2>Tools I use to build.</h2>
          </div>
          <div className="skills-grid">
            <article><h3>Programming Languages</h3><div className="skill-list"><span>Python</span><span>Java</span><span>JavaScript</span><span>C</span><span>SQL</span></div></article>
            <article><h3>Frontend Development</h3><div className="skill-list"><span>React</span><span>HTML</span><span>CSS</span><span>Vite</span><span>TypeScript <small>(learning)</small></span></div></article>
            <article><h3>Backend & Databases</h3><div className="skill-list"><span>Node.js</span><span>Express.js</span><span>REST APIs</span><span>SQLite</span><span>Spring Boot</span></div></article>
            <article><h3>Cloud, Testing & Tools</h3><div className="skill-list"><span>AWS</span><span>Vitest</span><span>JUnit</span><span>Git</span><span>GitHub</span><span>Maven</span><span>Vercel</span></div></article>
            <article><h3>Software Engineering</h3><div className="skill-list"><span>Agile/Scrum</span><span>Object-Oriented Programming</span><span>Data Structures</span><span>Algorithms</span></div></article>
          </div>
        </section>

        <section className="contact-section redesign-section" id="contact">
          <div className="contact-card">
            <p className="section-label">Contact</p>
            <h2>Let's connect.</h2>
            <p>I'm interested in software engineering, full-stack development, and artificial intelligence opportunities. I expect to graduate in December 2027 and am open to discussing internships and future full-time opportunities.</p>
            <div className="contact-links">
              <a className="primary-button" href="mailto:hillaryadovlo@gmail.com">Email</a>
              <a className="secondary-button" href="https://www.linkedin.com/in/hillary-adovlo-468047284" target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="secondary-button" href="https://github.com/HillaryAdovlo04" target="_blank" rel="noreferrer">GitHub</a>
              <a className="secondary-button" href="/resume.pdf" target="_blank" rel="noreferrer">Resume</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer"><p>© 2026 Hillary Adovlo</p></footer>

      {caseStudy && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setCaseStudy(null);
        }}>
          <section className="case-study-modal" role="dialog" aria-modal="true" aria-labelledby="case-study-title">
            <button ref={closeButtonRef} className="modal-close" type="button" aria-label="Close case study" onClick={() => setCaseStudy(null)}>×</button>
            <p className="section-label">Case Study</p>
            <h2 id="case-study-title">{caseStudy.name}</h2>
            <div className="modal-grid">
              <div><h3>Problem</h3><p>{caseStudy.problem}</p></div>
              <div><h3>My contribution</h3><p>{caseStudy.contribution}</p></div>
              <div><h3>Technical decisions</h3><p>{caseStudy.decisions}</p></div>
            </div>
            <div className="technology-tags">{caseStudy.tech.map((technology) => <span key={technology}>{technology}</span>)}</div>
            <a className="primary-button modal-link" href={caseStudy.github} target="_blank" rel="noreferrer">View GitHub <span aria-hidden="true">↗</span></a>
          </section>
        </div>
      )}
    </div>
  );
}

function LegacyApp() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [caseStudy, setCaseStudy] = useState(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const sections = [...document.querySelectorAll("main section[id]")];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -65%", threshold: [0.05, 0.2, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  useEffect(() => {
    if (!caseStudy) return;

    closeButtonRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") setCaseStudy(null);
    };

    document.body.classList.add("modal-open");
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [caseStudy]);

  const featuredProjects = [
    {
      name: "PlaceBack",
      image: null,
      imageLabel: "PlaceBack",
      alt: "PlaceBack application screenshot placeholder",
      summary: "A full-stack object management and reminder application designed to help users keep track of physical items and associated reminders.",
      problem: "Users need a clear way to record objects, locate their information, and associate time-sensitive reminders with them.",
      contribution: "Led a six-member Agile team as Project Manager and Scrum Master while contributing to backend integration and reminder functionality.",
      decisions: "REST API endpoints connect the React frontend to the Node.js and Express.js backend, with SQLite used for persistent object and reminder data.",
      tech: ["React", "Node.js", "Express.js", "SQLite", "REST APIs", "Vitest"],
      github: "https://github.com/HillaryAdovlo04/PlaceBack",
      needsScreenshot: "PlaceBack application screenshot",
    },
    {
      name: "Event Planner",
      image: "/screenshots/event-planner.svg",
      alt: "Event Planner application interface",
      summary: "A full-stack application for creating and managing events, guests, RSVPs, schedules, and personalized event details.",
      problem: "Planning an event often requires coordinating event details, guest responses, and schedules across disconnected tools.",
      contribution: "Implemented event creation and management flows, guest and RSVP functionality, calendar organization, and customizable event settings.",
      decisions: "Used React and Vite for the frontend with Zustand for state management and Spring Boot with H2 for the backend data layer.",
      tech: ["React", "Vite", "Zustand", "Spring Boot", "H2"],
      github: "https://github.com/HillaryAdovlo04/Event-planning",
    },
    {
      name: "Course Scheduling with Graph Coloring",
      image: null,
      imageLabel: "Graph Coloring",
      alt: "Graph coloring course scheduling visualization placeholder",
      summary: "An algorithmic scheduling solution that models course conflicts and assigns time slots using graph coloring techniques.",
      problem: "Courses with shared instructors or overlapping constraints cannot be assigned the same time slot.",
      contribution: "Built the conflict graph and implemented greedy coloring, DSatur, exact backtracking, and automated test validation.",
      decisions: "Adjacency sets represent conflicts, making the graph structure explicit and supporting duplicate-conflict, empty-graph, and triangle-graph checks.",
      tech: ["Python", "Graph Algorithms", "Data Structures"],
      github: "https://github.com/HillaryAdovlo04/Graph-Coloring-Visualizer",
      needsScreenshot: "Course scheduling graph visualization or results comparison",
    },
  ];

  const navItems = [
    ["projects", "Projects"],
    ["experience", "Experience"],
    ["about", "About"],
    ["skills", "Skills"],
    ["contact", "Contact"],
  ];

  return (
    <div className="portfolio redesign">
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <header className="navbar redesign-navbar">
        <a className="logo" href="#hero" aria-label="Hillary Adovlo, back to top">Hillary Adovlo</a>

        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span><span></span><span></span>
        </button>

        <nav id="primary-navigation" className={menuOpen ? "open" : ""} aria-label="Primary navigation">
          {navItems.map(([id, label]) => (
            <a
              key={id}
              className={activeSection === id ? "active" : ""}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main id="main-content">
        <section className="hero redesign-hero" id="hero">
          <div className="hero-copy">
            <p className="intro">Hi, I'm Hillary Adovlo.</p>
            <h1>Full-Stack Developer <span>with a focus on Artificial Intelligence.</span></h1>
            <p className="hero-description">
              I'm a Computer Science student at the University of Nebraska at Omaha and a former FNBO Technology Intern,
              passionate about developing intuitive, reliable software.
            </p>
            <div className="hero-buttons">
              <a className="primary-button" href="#projects">Explore My Work</a>
              <a className="secondary-button" href="/resume.pdf" target="_blank" rel="noreferrer">View Resume</a>
            </div>
            <div className="hero-links">
              <a href="https://github.com/HillaryAdovlo04" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
              <a href="https://www.linkedin.com/in/hillary-adovlo-468047284" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            </div>
          </div>

          <div className="hero-facts" aria-label="Professional highlights">
            <div><span>Experience</span><strong>Former FNBO Technology Intern</strong></div>
            <div><span>Focus</span><strong>Full-Stack Development</strong></div>
            <div><span>Graduation</span><strong>December 2027</strong></div>
          </div>
        </section>

        <section className="projects-section redesign-section" id="projects">
          <div className="section-heading">
            <p className="section-label">Selected Work</p>
            <h2>Featured projects</h2>
          </div>

          <div className="featured-project-list">
            {featuredProjects.map((project) => (
              <article className="featured-project-row" key={project.name}>
                {project.image ? (
                  <div className="project-image">
                    <img src={project.image} alt={project.alt} loading="lazy" />
                  </div>
                ) : (
                  <div className="project-fallback" role="img" aria-label={project.alt}>
                    <span>{project.imageLabel}</span>
                    <p>Application preview placeholder</p>
                    <small>Needs screenshot: {project.needsScreenshot}</small>
                  </div>
                )}

                <div className="project-content">
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.summary}</p>
                  <div className="project-detail-grid">
                    <div><strong>Problem</strong><p>{project.problem}</p></div>
                    <div><strong>My contribution</strong><p>{project.contribution}</p></div>
                    <div><strong>Technical decisions</strong><p>{project.decisions}</p></div>
                  </div>
                  <div className="technology-tags">
                    {project.tech.map((technology) => <span key={technology}>{technology}</span>)}
                  </div>
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer">View GitHub <span aria-hidden="true">↗</span></a>
                    <button type="button" onClick={() => setCaseStudy(project)}>View Case Study</button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="additional-projects">
            <div className="section-heading compact-heading">
              <p className="section-label">More Work</p>
              <h2>Additional projects</h2>
            </div>
            <div className="additional-project-grid">
              <article className="additional-project-card">
                <h3>Bank Tycoon</h3>
                <p>A browser-based bank management game focused on interactive decisions, growth, and customer satisfaction.</p>
                <div className="technology-tags"><span>React</span><span>Vite</span><span>JavaScript</span></div>
                <a href="https://github.com/HillaryAdovlo04/Bank-Tycoon-bank" target="_blank" rel="noreferrer">View GitHub ↗</a>
              </article>
              <article className="additional-project-card">
                <h3>Portfolio Website</h3>
                <p>A responsive React portfolio for presenting projects, experience, skills, and downloadable resume support.</p>
                <div className="technology-tags"><span>React</span><span>Vite</span><span>CSS</span></div>
                <a href="https://github.com/HillaryAdovlo04/hillary-portfolio" target="_blank" rel="noreferrer">View GitHub ↗</a>
              </article>
            </div>
          </div>
        </section>

        <section className="experience-section redesign-section" id="experience">
          <div className="section-heading">
            <p className="section-label">Experience</p>
            <h2>Professional experience</h2>
          </div>

          <article className="experience-feature">
            <div className="experience-meta"><span>May 2026 – August 2026</span><strong>Completed</strong></div>
            <div className="experience-main">
              <p className="company-name">First National Bank of Omaha</p>
              <h3>Technology Intern</h3>
              <div className="experience-subsections">
                <div><h4>Production Development</h4><p>Contributed to development stories for FNBO's public website that were reviewed and deployed to production. Worked with engineers on CI/CD flows, story deployment, and monitoring for live features.</p></div>
                <div><h4>Savings Goal Tracker</h4><p>Designed and developed interactive savings goal UI and business logic for multiple personalized goals across savings accounts. Implemented progress calculations that capped goal completion at 100%.</p></div>
                <div><h4>Debt Consolidation Platform</h4><p>Collaborated with an intern team on a React and Vite debt consolidation experience with a Python backend and chatbot functionality. The solution was hosted with AWS and presented to stakeholders.</p></div>
              </div>
              <div className="technology-tags"><span>React</span><span>JavaScript</span><span>AWS</span><span>CI/CD</span><span>Python</span></div>
            </div>
          </article>

          <div className="compact-experience-grid">
            <article><span>March 2026 – Present</span><h3>UNO Ambassador</h3><p>University of Nebraska at Omaha · Lead campus tours and support admissions events for prospective students and families.</p></article>
            <article><span>June 2022 – May 2026</span><h3>Walmart Associate</h3><p>Assisted customers with product questions and issue resolution in a fast-paced retail environment.</p></article>
          </div>
        </section>

        <section className="about-section redesign-section" id="about">
          <div className="section-heading">
            <p className="section-label">About Me</p>
            <h2>Building with purpose.</h2>
          </div>
          <div className="about-layout">
            <div className="about-copy">
              <p>I'm a Computer Science student at the University of Nebraska at Omaha, specializing in Artificial Intelligence. I'm passionate about developing intuitive, reliable software and exploring how technology can improve everyday experiences.</p>
              <p>My experience includes full-stack development, backend integration, and Agile software development. Through my internship at FNBO and various software engineering projects, I've gained hands-on experience building applications, collaborating with development teams, and turning ideas into functional products.</p>
              <p>As I work toward graduating in December 2027, I'm continuing to expand my expertise in software engineering and artificial intelligence, with a particular interest in creating technology that is both innovative and accessible.</p>
            </div>
            <dl className="about-details">
              <div><dt>Education</dt><dd>Bachelor of Science in Computer Science at UNO</dd></div>
              <div><dt>Concentration</dt><dd>Artificial Intelligence</dd></div>
              <div><dt>Graduation</dt><dd>December 2027</dd></div>
            </dl>
          </div>
        </section>

        <section className="skills-section redesign-section" id="skills">
          <div className="section-heading">
            <p className="section-label">Technical Skills</p>
            <h2>Tools I use to build.</h2>
          </div>
          <div className="skills-grid">
            <article><h3>Programming Languages</h3><div className="skill-list"><span>Python</span><span>Java</span><span>JavaScript</span><span>C</span><span>SQL</span></div></article>
            <article><h3>Frontend Development</h3><div className="skill-list"><span>React</span><span>HTML</span><span>CSS</span><span>Vite</span><span>TypeScript <small>(learning)</small></span></div></article>
            <article><h3>Backend & Databases</h3><div className="skill-list"><span>Node.js</span><span>Express.js</span><span>REST APIs</span><span>SQLite</span><span>Spring Boot</span></div></article>
            <article><h3>Cloud, Testing & Tools</h3><div className="skill-list"><span>AWS</span><span>Vitest</span><span>JUnit</span><span>Git</span><span>GitHub</span><span>Maven</span><span>Vercel</span></div></article>
            <article><h3>Software Engineering</h3><div className="skill-list"><span>Agile/Scrum</span><span>Object-Oriented Programming</span><span>Data Structures</span><span>Algorithms</span></div></article>
          </div>
        </section>

        <section className="contact-section redesign-section" id="contact">
          <div className="contact-card">
            <p className="section-label">Contact</p>
            <h2>Let's connect.</h2>
            <p>I'm interested in software engineering, full-stack development, and artificial intelligence opportunities. I expect to graduate in December 2027 and am open to discussing internships and future full-time opportunities.</p>
            <div className="contact-links">
              <a className="primary-button" href="mailto:hillaryadovlo@gmail.com">Email</a>
              <a className="secondary-button" href="https://www.linkedin.com/in/hillary-adovlo-468047284" target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="secondary-button" href="https://github.com/HillaryAdovlo04" target="_blank" rel="noreferrer">GitHub</a>
              <a className="secondary-button" href="/resume.pdf" target="_blank" rel="noreferrer">Resume</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer"><p>© 2026 Hillary Adovlo</p></footer>

      {caseStudy && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setCaseStudy(null);
        }}>
          <section className="case-study-modal" role="dialog" aria-modal="true" aria-labelledby="case-study-title">
            <button ref={closeButtonRef} className="modal-close" type="button" aria-label="Close case study" onClick={() => setCaseStudy(null)}>×</button>
            <p className="section-label">Case Study</p>
            <h2 id="case-study-title">{caseStudy.name}</h2>
            <div className="modal-grid">
              <div><h3>Problem</h3><p>{caseStudy.problem}</p></div>
              <div><h3>My contribution</h3><p>{caseStudy.contribution}</p></div>
              <div><h3>Technical decisions</h3><p>{caseStudy.decisions}</p></div>
            </div>
            <div className="technology-tags">{caseStudy.tech.map((technology) => <span key={technology}>{technology}</span>)}</div>
            <a className="primary-button modal-link" href={caseStudy.github} target="_blank" rel="noreferrer">View GitHub <span aria-hidden="true">↗</span></a>
          </section>
        </div>
      )}
    </div>
  );
}