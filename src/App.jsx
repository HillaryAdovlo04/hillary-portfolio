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
            Hillary Adovlo — Software Engineer & Computer Science Student
          </h1>

          <p className="hero-description">
            I’m a Computer Science student at the University of Nebraska at
            Omaha focused on building polished web apps and Java tools that
            solve real-world problems for people.
          </p>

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
                I’m a Computer Science student at the University of Nebraska at
                Omaha with a concentration in Software Engineering. I’m
                interested in creating applications that are practical,
                user-friendly, and meaningful.
              </p>

              <p>
                Through my coursework and internship experience at FNBO, I’ve
                gained experience working with software development,
                problem-solving, collaboration, and user-focused design. I’m
                always looking for new ways to strengthen my skills and grow as
                a developer.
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
              <h3>Location</h3>
              <p>Omaha, Nebraska</p>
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
          Designed and developed a Savings Goal Tracker feature for FNBO’s
          banking application, helping customers create and track personalized
          savings goals.
        </p>

        <ul className="experience-details">
          <li>
            Built dynamic progress bars and percentage calculations that update
            as savings increase.
          </li>

          <li>
            Added support for multiple savings accounts and multiple savings
            goals.
          </li>

          <li>
            Created business logic that caps goal completion at 100%.
          </li>

          <li>
            Used FNBO’s internal UI design system to create a consistent user
            experience.
          </li>

          <li>
            Collaborated with developers, mentors, and business stakeholders.
          </li>
        </ul>

        <div className="technology-tags">
          <span>JavaScript</span>
          <span>React</span>
          <span>UI Development</span>
          <span>Agile</span>
          <span>GitHub</span>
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
        <img src="/screenshots/pizza-ordering-system.svg" alt="Pizza Ordering System screenshot" />
        <span>Featured Project</span>
      </div>

      <div className="project-content">
        <p className="project-number">01</p>
        <h3>Pizza Ordering System</h3>

        <p className="project-description">
          An object-oriented Java app that manages menu items, customer orders,
          pricing, and pizza customization with reusable business logic.
        </p>

        <div className="technology-tags">
          <span>Java</span>
          <span>JUnit</span>
          <span>Maven</span>
          <span>Object-Oriented Programming</span>
        </div>

        <div className="project-links">
          <a href="https://github.com/HillaryAdovlo04/Pizza-Ordering-System" target="_blank" rel="noreferrer" aria-label="View Pizza Ordering System on GitHub">
            GitHub
          </a>
        </div>
      </div>
    </article>

    <article className="project-card reveal-card">
      <div className="project-image">
        <img src="/screenshots/javafx-contact-application.svg" alt="JavaFX Contact Application screenshot" />
        <span>Desktop Application</span>
      </div>

      <div className="project-content">
        <p className="project-number">02</p>
        <h3>JavaFX Contact Application</h3>

        <p className="project-description">
          A JavaFX desktop app for entering, organizing, and displaying contact
          details through an interactive GUI with search and filtering.
        </p>

        <div className="technology-tags">
          <span>Java</span>
          <span>JavaFX</span>
          <span>Event Handling</span>
          <span>GUI Development</span>
        </div>

        <div className="project-links">
          <a href="https://github.com/HillaryAdovlo04/JavaFX-Contact-Application" target="_blank" rel="noreferrer" aria-label="View JavaFX Contact Application on GitHub">
            GitHub
          </a>
        </div>
      </div>
    </article>

    <article className="project-card reveal-card">
      <div className="project-image">
        <img src="/screenshots/portfolio-website.svg" alt="Portfolio website screenshot" />
        <span>Portfolio</span>
      </div>

      <div className="project-content">
        <p className="project-number">03</p>
        <h3>Portfolio Website</h3>

        <p className="project-description">
          A modern portfolio built with React and Vite to showcase projects,
          experience, and a clear path to connect with recruiters.
        </p>

        <div className="technology-tags">
          <span>React</span>
          <span>Vite</span>
          <span>Responsive Design</span>
          <span>Accessibility</span>
        </div>

        <div className="project-links">
          <a href="https://github.com/HillaryAdovlo04/hillary-portfolio" target="_blank" rel="noreferrer" aria-label="View portfolio website on GitHub">
            GitHub
          </a>
          <a href="/" target="_blank" rel="noreferrer" aria-label="View portfolio live site">
            Live Site
          </a>
        </div>
      </div>
    </article>

    <article className="project-card reveal-card future-project">
      <div className="project-image">
        <img src="/screenshots/personal-finance-dashboard.svg" alt="Personal Finance Dashboard concept screenshot" />
        <span>Planning Phase</span>
      </div>

      <div className="project-content">
        <p className="project-number">04</p>
        <h3>Personal Finance Dashboard</h3>

        <p className="project-description">
          A planned full-stack dashboard for tracking budgets, expenses,
          savings goals, and monthly financial progress.
        </p>

        <div className="technology-tags">
          <span>React</span>
          <span>JavaScript</span>
          <span>API Development</span>
          <span>Data Visualization</span>
        </div>

        <div className="project-links">
          <span>In Development</span>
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
      <h3>Programming Languages</h3>

      <div className="skill-list">
        <div className="skill-pill">
          <FaJava />
          <span>Java</span>
        </div>

        <div className="skill-pill">
          <SiJavascript />
          <span>JavaScript</span>
        </div>

        <div className="skill-pill">
          <FaPython />
          <span>Python</span>
        </div>

        <div className="skill-pill">
          <SiC />
          <span>C</span>
        </div>
      </div>
    </article>

    <article className="skill-card reveal-card">
      <p className="skill-number">02</p>
      <h3>Frontend Development</h3>

      <div className="skill-list">
        <div className="skill-pill">
          <FaReact />
          <span>React</span>
        </div>

        <div className="skill-pill">
          <FaHtml5 />
          <span>HTML</span>
        </div>

        <div className="skill-pill">
          <FaCss3Alt />
          <span>CSS</span>
        </div>

        <div className="skill-pill">
          <FaCheckCircle />
          <span>Responsive Design</span>
        </div>
      </div>
    </article>

    <article className="skill-card reveal-card">
      <p className="skill-number">03</p>
      <h3>Development Tools</h3>

      <div className="skill-list">
        <div className="skill-pill">
          <FaGitAlt />
          <span>Git</span>
        </div>

        <div className="skill-pill">
          <FaGithub />
          <span>GitHub</span>
        </div>

        <div className="skill-pill">
          <VscVscode />
          <span>VS Code</span>
        </div>

        <div className="skill-pill">
          <SiApachemaven />
          <span>Maven</span>
        </div>

        <div className="skill-pill">
          <SiJunit5 />
          <span>JUnit</span>
        </div>
      </div>
    </article>

    <article className="skill-card reveal-card">
      <p className="skill-number">04</p>
      <h3>Professional Strengths</h3>

      <div className="skill-list">
        <div className="skill-pill">
          <FaCheckCircle />
          <span>Problem Solving</span>
        </div>
        <div className="skill-pill">
          <FaCheckCircle />
          <span>Communication</span>
        </div>
        <div className="skill-pill">
          <FaCheckCircle />
          <span>Teamwork</span>
        </div>
        <div className="skill-pill">
          <FaCheckCircle />
          <span>Leadership</span>
        </div>
        <div className="skill-pill">
          <FaCheckCircle />
          <span>Time Management</span>
        </div>
      </div>
    </article>
  </div>
</section>
<section className="contact-section reveal" id="contact">
  <div className="contact-card">
    <p className="section-label">Contact</p>

    <h2>Let’s build something meaningful.</h2>

    <p className="contact-description">
      I’m currently growing my experience in software engineering and open to
      internships, early-career opportunities, and professional connections.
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