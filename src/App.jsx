import { useEffect } from "react";
import "./App.css";
import {
  FaJava,
  FaReact,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaLinkedin,
  FaCheckCircle,
} from "react-icons/fa";

import {
  SiJavascript,
  SiC,
  SiJunit5,
  SiApachemaven,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";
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
            Software Engineer building full-stack applications that solve real problems.
          </h1>

          <p className="hero-description">
            Computer Science @ UNO · Software Engineering Concentration · FNBO Technology Intern · Graduating May 2027
          </p>

          <div className="hero-tech-badges reveal-card" style={{ marginTop: 12 }}>
            <span className="tech-badge">Java</span>
            <span className="tech-badge">React</span>
            <span className="tech-badge">AWS</span>
            <span className="tech-badge">JavaScript</span>
            <span className="tech-badge">Spring Boot</span>
            <span className="tech-badge">PostgreSQL</span>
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
                I’m a full-stack engineer-in-training who enjoys building user-focused
                applications, especially in fintech and cloud-backed services. I like
                shipping product features, learning systems-level backend work, and
                improving developer workflows.
              </p>

              <p>
                I’m focused on full-stack engineering, cloud development (AWS), and
                building accessible, reliable products that solve real financial pain
                points for users. Currently completing a technology internship at FNBO
                and graduating May 2027.
              </p>
            </div>

            <div className="about-card reveal-card detail-card">
              <span className="detail-number">01</span>
              <h3>Education</h3>
              <p>Computer Science at UNO</p>
            </div>

            <div className="about-card reveal-card detail-card">
              <span className="detail-number">02</span>
              <h3>Focus</h3>
              <p>Software Engineering</p>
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
        <img src="/screenshots/personal-finance-dashboard.svg" alt="MoneyMap screenshot" />
        <span>Flagship Project</span>
      </div>

      <div className="project-content">
        <p className="project-number">01</p>
        <h3>MoneyMap — Full-stack fintech platform</h3>

        <p className="project-description">
          A full-stack financial management platform for tracking budgets, expenses,
          savings goals, and debt. Built with a React frontend and a Java/Spring Boot backend,
          deployed to AWS with PostgreSQL persistence.
        </p>

        <div className="technology-tags">
          <span>React</span>
          <span>TypeScript</span>
          <span>Spring Boot</span>
          <span>PostgreSQL</span>
          <span>AWS</span>
        </div>

        <div className="project-links">
          <a href="#" aria-label="MoneyMap case study">Case Study</a>
          <a href="#" aria-label="MoneyMap live demo">Live Demo</a>
          <a href="#" aria-label="MoneyMap GitHub">GitHub</a>
        </div>
      </div>
    </article>

    <article className="project-card reveal-card">
      <div className="project-image">
        <img src="/screenshots/bank-tycoon.svg" alt="Bank Tycoon screenshot" />
        <span>Game</span>
      </div>

      <div className="project-content">
        <p className="project-number">02</p>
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
        <img src="/screenshots/pizza-ordering-system.svg" alt="Pizza Rush screenshot" />
        <span>Upgrade</span>
      </div>

      <div className="project-content">
        <p className="project-number">03</p>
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
        <img src="/screenshots/portfolio-website.svg" alt="CampusConnect screenshot" />
        <span>Build</span>
      </div>

      <div className="project-content">
        <p className="project-number">04</p>
        <h3>CampusConnect — Cloud/full-stack app</h3>

        <p className="project-description">
          A cloud-based platform to connect students with campus opportunities. Planned stack: React + Spring Boot + PostgreSQL + AWS.
        </p>

        <div className="technology-tags">
          <span>React</span>
          <span>Spring Boot</span>
          <span>AWS</span>
        </div>

        <div className="project-links">
          <span>Planned</span>
        </div>
      </div>
    </article>

    <article className="project-card reveal-card future-project">
      <div className="project-image">
        <img src="/screenshots/ai-feature.svg" alt="AI feature screenshot" />
        <span>Build</span>
      </div>

      <div className="project-content">
        <p className="project-number">04</p>
        <h3>AI Financial Insights — API/ML feature</h3>

        <p className="project-description">
          Research and prototype an AI-driven insights feature that surfaces personalized financial tips and trends.
        </p>

        <div className="technology-tags">
          <span>Python</span>
          <span>APIs</span>
          <span>ML</span>
        </div>

        <div className="project-links">
          <span>Planning</span>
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
        <div className="skill-pill"><span>Spring Boot</span></div>
        <div className="skill-pill"><span>REST APIs</span></div>
        <div className="skill-pill"><span>PostgreSQL</span></div>
        <div className="skill-pill"><span>SQL</span></div>
      </div>
    </article>

    <article className="skill-card reveal-card">
      <p className="skill-number">04</p>
      <h3>Cloud, DevOps & Testing</h3>

      <div className="skill-list">
        <div className="skill-pill"><span>AWS</span></div>
        <div className="skill-pill"><span>Docker</span></div>
        <div className="skill-pill"><span>GitHub Actions</span></div>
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