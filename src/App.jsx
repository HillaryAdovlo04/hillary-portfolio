import { useEffect } from "react";
import "./App.css";
import {
  FaJava,
  FaReact,
  FaPython,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
  FaCheckCircle,
} from "react-icons/fa";

import {
  SiJavascript,
  SiC,
  SiJunit5,
} from "react-icons/si";
function App() {
  useEffect(() => {
  const elements = document.querySelectorAll(".reveal, .reveal-card");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  elements.forEach((element) => observer.observe(element));

  return () => {
    elements.forEach((element) => observer.unobserve(element));
  };
}, []);
  return (
    <div className="portfolio">
      <header className="navbar">
        <h2 className="logo">Hillary Adovlo</h2>

        <nav>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <p className="intro">Hi, I’m Hillary.</p>

          <h1>
            Software Engineer passionate about building intelligent, intuitive, and impactful digital experiences.
          </h1>

          <p className="hero-description">
            Computer Science at UNO
          </p>

          <div className="hero-tech-badges reveal-card" style={{ marginTop: 12 }}>
            <span className="tech-badge">Java</span>
            <span className="tech-badge">React</span>
            <span className="tech-badge">Python</span>
            <span className="tech-badge">JavaScript</span>
            <span className="tech-badge">Node.js</span>
            <span className="tech-badge">SQLite</span>
          </div>

          <div className="hero-buttons reveal-card">
            <a className="primary-button" href="#projects" aria-label="View projects">
              View My Projects
            </a>

            <a className="secondary-button" href="/resume.pdf" target="_blank" rel="noreferrer" download aria-label="Download resume">
              Download Resume
            </a>
          </div>

          <div className="hero-links reveal-card">
            <a className="secondary-button" href="https://github.com/HillaryAdovlo04" target="_blank" rel="noreferrer" aria-label="Open GitHub profile">
              GitHub
            </a>
            <a className="secondary-button" href="https://www.linkedin.com/in/hillary-adovlo-468047284" target="_blank" rel="noreferrer" aria-label="Open LinkedIn profile">
              LinkedIn
            </a>
          </div>
        </section>

        <section className="about-section reveal" id="about">
          <div className="section-heading">
            <p className="section-label">About Me</p>
            <h2>Building thoughtful software with purpose.</h2>
          </div>

          <div className="about-grid">
            <div className="about-card reveal-card main-about-card">
              <p>
                I'm a Computer Science student at the University of Nebraska at Omaha, specializing in Artificial Intelligence. 
                I'm passionate about developing intuitive, reliable software and exploring how technology can improve everyday experiences. 
                My experience includes full-stack development, backend integration, and Agile software development. 
                Through my internship at FNBO and various software engineering projects, I've gained hands-on experience building applications, 
                collaborating with development teams, and turning ideas into functional products.
              </p>

              <p>
                As I work toward graduating in December 2027, 
                I'm continuing to expand my expertise in software engineering and artificial intelligence, 
                with a particular interest in creating technology that is both innovative and accessible.
              </p>
            </div>

            <div className="about-card reveal-card detail-card">
              <span className="detail-number">01</span>
              <h3>Education</h3>
              <p>Bachelor of Science in gitComputer Science at UNO</p>
            </div>

            <div className="about-card reveal-card detail-card">
              <span className="detail-number">02</span>
              <h3>Focus</h3>
              <p>Software Engineering and AI concentration</p>
            </div>

            <div className="about-card reveal-card detail-card">
              <span className="detail-number">03</span>
              <h3>Experience</h3>
              <p>Technology Internship at FNBO</p>
            </div>

            <div className="about-card reveal-card detail-card">
              <span className="detail-number">04</span>
              <h3>Graduation</h3>
              <p>May 2027</p>
            </div>
          </div>
        </section>
        <section className="experience-section reveal" id="experience">
  <div className="section-heading">
    <p className="section-label">Experience</p>
    <h2>Where I’ve grown and made an impact.</h2>
  </div>

  <div className="experience-list">
    <article className="experience-card reveal-card featured-experience">
      <div className="experience-date">
        <span>2026</span>
      </div>

      <div className="experience-content">
        <div className="experience-header">
          <div>
            <p className="company-name">First National Bank of Omaha</p>
            <h3>Technology Intern</h3>
          </div>

          <span className="experience-badge">Featured</span>
        </div>

        <p className="experience-description">
          A multifaceted internship where I contributed to production development,
          led an individual feature project, and collaborated on an intern
          innovation project deployed to AWS.
        </p>

        <h4>Production Development</h4>
        <p className="experience-description">
          Contributed to development stories for FNBO's public website that were
          reviewed and deployed to production. Worked with engineers on CI/CD
          flows, story deployment, and monitoring for live features.
        </p>

        <h4>Individual Project — Savings Goal Tracker</h4>
        <p className="experience-description">
          Designed and developed an interactive Savings Goal Tracker that lets
          customers create, manage, and monitor multiple savings goals. Built
          UI components, progress calculations, and client-side validation.
        </p>

        <h4>Intern Innovation Project — Debt Consolidation Platform</h4>
        <p className="experience-description">
          Collaborated with an intern team to design and develop a debt
          consolidation web experience. We built, hosted, and presented the
          solution; the project used AWS for hosting and CI/CD pipelines.
        </p>

        <ul className="experience-details">
          <li>Implemented feature work that reached production releases.</li>
          <li>Built interactive UI and business logic for Savings Goal Tracker.</li>
          <li>Worked on an intern team project hosted on AWS and presented to stakeholders.</li>
          <li>Followed FNBO coding standards and collaborated with cross-functional teams.</li>
        </ul>

        <div className="technology-tags">
          <span>JavaScript</span>
          <span>React</span>
          <span>AWS</span>
          <span>CI/CD</span>
          <span>Product Development</span>
        </div>
      </div>
    </article>

    <article className="experience-card reveal-card">
      <div className="experience-date">
        <span>March 2026–Present</span>
      </div>

      <div className="experience-content">
        <div className="experience-header">
          <div>
            <p className="company-name">
              University of Nebraska at Omaha
            </p>
            <h3>UNO Ambassador</h3>
          </div>
        </div>

        <p className="experience-description">
          Represent UNO by assisting with campus events, engaging with prospective
          students and families, and helping visitors learn more about the
          university and campus experience.
        </p>

        <div className="technology-tags">
          <span>Leadership</span>
          <span>Communication</span>
          <span>Public Speaking</span>
          <span>Teamwork</span>
        </div>
      </div>
    </article>

    <article className="experience-card reveal-card">
      <div className="experience-date">
        <span>June 2022–May 2026</span>
      </div>

      <div className="experience-content">
        <div className="experience-header">
          <div>
            <p className="company-name">Walmart</p>
            <h3>Associate</h3>
          </div>
        </div>

        <p className="experience-description">
          Developed strong communication, teamwork, problem-solving, and time
          management skills while working in a fast-paced, customer-focused
          environment.
        </p>

        <div className="technology-tags">
          <span>Communication</span>
          <span>Teamwork</span>
          <span>Problem Solving</span>
          <span>Time Management</span>
        </div>
      </div>
    </article>
  </div>
</section>
<section className="projects-section reveal" id="projects">
  <div className="section-heading">
    <p className="section-label">Projects</p>
    <h2>Projects that show how I solve problems.</h2>
  </div>

  <div className="projects-grid">
    <article className="project-card reveal-card featured-project">
      <div className="project-image">
        <img src="/screenshots/bank-tycoon.svg" alt="Bank Tycoon screenshot" />
        <span>Game</span>
      </div>

      <div className="project-content">
        <p className="project-number">01</p>
        <h3>Bank Tycoon — React management game</h3>

        <p className="project-description">
          A browser-based bank management simulation where players build a bank brand,
          respond to daily decisions, hire staff, decorate branches, and balance growth
          with trust, security, and customer satisfaction.
        </p>

        <div className="technology-tags">
          <span>React</span>
          <span>Vite</span>
          <span>JavaScript</span>
          <span>Local Storage</span>
        </div>

        <div className="project-links">
          <a href="https://github.com/HillaryAdovlo04/Bank-Tycoon-bank" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </article>

    <article className="project-card reveal-card">
      <div className="project-image">
        <img src="/screenshots/event-planner.svg" alt="Event Planner dashboard screenshot" />
        <span>Full Stack</span>
      </div>

      <div className="project-content">
        <p className="project-number">03</p>
        <h3>Event Planner — personalized event management</h3>

        <p className="project-description">
          A full-stack event planning app for creating events, managing guests, sharing RSVP links,
          and organizing schedules with a customizable calendar and theme system.
        </p>

        <div className="technology-tags">
          <span>React</span>
          <span>Vite</span>
          <span>Zustand</span>
          <span>Spring Boot</span>
          <span>H2</span>
        </div>

        <div className="project-links">
          <a href="https://github.com/HillaryAdovlo04/Event-planning" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </article>

    <article className="project-card reveal-card">
      <div className="project-image">
        <img src="/screenshots/portfolio-website.svg" alt="Portfolio website screenshot" />
        <span>Portfolio</span>
      </div>

      <div className="project-content">
        <p className="project-number">02</p>
        <h3>Portfolio Website — personal brand site</h3>

        <p className="project-description">
          A portfolio website built in React to present my experience, skills, and projects,
          with a polished layout focused on readability and personal branding.
        </p>

        <div className="technology-tags">
          <span>React</span>
          <span>Vite</span>
          <span>CSS</span>
        </div>

        <div className="project-links">
          <a href="https://github.com/HillaryAdovlo04/hillary-portfolio" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </article>

    <article className="project-card reveal-card">
      <div className="project-image">
        <img src="/screenshots/pizza-ordering-system.svg" alt="Pizza Rush screenshot" />
        <span>Upgrade</span>
      </div>

      <div className="project-content">
        <p className="project-number">04</p>
        <h3>Pizza Rush — Java / OOP project</h3>

        <p className="project-description">
          A Java-based interactive restaurant-management simulation showcasing object-oriented
          design, unit testing, and application logic. Planning an upgrade to add gameplay
          and UX polish.
        </p>

        <div className="technology-tags">
          <span>Java</span>
          <span>JUnit</span>
          <span>Maven</span>
        </div>

        <div className="project-links">
          <a href="https://github.com/HillaryAdovlo04/Pizza-Ordering-System" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </article>

    <article className="project-card reveal-card">
      <div className="project-image">
        <img src="/screenshots/placeback-screenshot.png" alt="PlaceBack screenshot" />
        <span>App</span>
      </div>

      <div className="project-content">
        <p className="project-number">04</p>
        <h3>PlaceBack — physical object management</h3>

        <p className="project-description">
          An Agile team project for tracking physical objects and associated reminders. I led a
          six-member team as Project Manager and Scrum Master while supporting backend integration,
          REST API workflows, SQLite data access, and Vitest validation tests.
        </p>

        <div className="technology-tags">
          <span>React</span>
          <span>Node.js</span>
          <span>Express.js</span>
          <span>SQLite</span>
          <span>Vitest</span>
        </div>

        <div className="project-links">
          <a href="https://github.com/HillaryAdovlo04/PlaceBack" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </article>

    <article className="project-card reveal-card">
      <div className="project-image">
        <img src="/screenshots/graph-coloring-screenshot.png" alt="Graph Coloring screenshot" />
        <span>Algorithm</span>
      </div>

      <div className="project-content">
        <p className="project-number">05</p>
        <h3>Course Scheduling with Graph Coloring</h3>

        <p className="project-description">
          A Python graph algorithm project that models course conflicts with adjacency sets,
          including shared-instructor conflicts. Implemented greedy coloring, DSatur, exact
          backtracking, and automated validation for duplicate conflicts and edge cases.
        </p>

        <div className="technology-tags">
          <span>Python</span>
          <span>Graph Algorithms</span>
          <span>Data Structures</span>
        </div>

        <div className="project-links">
          <a href="https://github.com/HillaryAdovlo04/Graph-Coloring-Visualizer" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </article>
  </div>
</section>
<section className="skills-section reveal" id="skills">
  <div className="section-heading">
    <p className="section-label">Skills</p>
    <h2>Tools and technologies I’m growing with.</h2>
  </div>

  <div className="skills-grid">
    <article className="skill-card reveal-card">
      <p className="skill-number">01</p>
      <h3>Languages</h3>

      <div className="skill-list">
        <div className="skill-pill"><FaJava /><span>Java</span></div>
        <div className="skill-pill"><SiJavascript /><span>JavaScript</span></div>
        <div className="skill-pill"><FaPython /><span>Python</span></div>
        <div className="skill-pill"><SiC /><span>C</span></div>
        <div className="skill-pill"><span>TypeScript (learning)</span></div>
      </div>
    </article>

    <article className="skill-card reveal-card">
      <p className="skill-number">02</p>
      <h3>Frontend</h3>

      <div className="skill-list">
        <div className="skill-pill"><FaReact /><span>React</span></div>
        <div className="skill-pill"><FaHtml5 /><span>HTML</span></div>
        <div className="skill-pill"><FaCss3Alt /><span>CSS</span></div>
        <div className="skill-pill"><FaCheckCircle /><span>Responsive Design</span></div>
      </div>
    </article>

    <article className="skill-card reveal-card">
      <p className="skill-number">03</p>
      <h3>Backend & Databases</h3>

      <div className="skill-list">
        <div className="skill-pill"><span>Node.js</span></div>
        <div className="skill-pill"><span>Express.js</span></div>
        <div className="skill-pill"><span>REST APIs</span></div>
        <div className="skill-pill"><span>SQLite</span></div>
        <div className="skill-pill"><span>SQL</span></div>
      </div>
    </article>

    <article className="skill-card reveal-card">
      <p className="skill-number">04</p>
      <h3>Cloud, DevOps & Testing</h3>

      <div className="skill-list">
        <div className="skill-pill"><span>Vite</span></div>
        <div className="skill-pill"><span>Vercel</span></div>
        <div className="skill-pill"><span>Vitest</span></div>
        <div className="skill-pill"><SiJunit5 /><span>JUnit</span></div>
        <div className="skill-pill"><FaGitAlt /><span>Git</span></div>
      </div>
    </article>
  </div>
</section>
<section className="contact-section reveal" id="contact">
  <div className="contact-card">
    <p className="section-label">Contact</p>

    <h2>Let’s build something meaningful.</h2>

    <p className="contact-description">
      I’m currently seeking 2027 new-grad software engineering opportunities and am open to relocation.
    </p>

    <div className="contact-links">
      <a
        className="primary-button"
        href="mailto:hillaryadovlo@gmail.com"
        aria-label="Send email"
      >
        Email Me
      </a>

      <a
        className="secondary-button"
        href="/resume.pdf"
        target="_blank"
        rel="noreferrer"
        aria-label="View resume"
      >
        View Resume
      </a>

      <a
        className="secondary-button"
        href="https://www.linkedin.com/in/hillary-adovlo-468047284"
        target="_blank"
        rel="noreferrer"
        aria-label="Open LinkedIn profile"
      >
        LinkedIn
      </a>

      <a
        className="secondary-button"
        href="https://github.com/HillaryAdovlo04"
        target="_blank"
        rel="noreferrer"
        aria-label="Open GitHub profile"
      >
        GitHub
      </a>
    </div>
  </div>
</section>

<footer className="footer">
  <p>Designed and built by Hillary Adovlo.</p>
</footer>
      </main>
    </div>
  );
}

export default App;