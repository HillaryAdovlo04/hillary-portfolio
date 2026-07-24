import "./App.css";

function App() {
  return (
    <div className="portfolio">
      <header className="navbar">
        <h2 className="logo">Hillary Adovlo</h2>

        <nav>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <a href="#skills">Skills</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <p className="intro">Hi, I’m Hillary.</p>

          <h1>
            Computer Science Student and Aspiring Software Engineer
          </h1>

          <p className="hero-description">
            I’m a Computer Science student at the University of Nebraska at
            Omaha with a concentration in Software Engineering. I enjoy
            building practical, user-focused applications and continuing to
            grow as a developer.
          </p>

          <div className="hero-buttons">
            <a className="primary-button" href="#projects">
              View My Projects
            </a>

            <a className="secondary-button" href="#contact">
              Contact Me
            </a>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-heading">
            <p className="section-label">About Me</p>
            <h2>Building thoughtful software with purpose.</h2>
          </div>

          <div className="about-grid">
            <div className="about-card main-about-card">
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

            <div className="about-card detail-card">
              <span className="detail-number">01</span>
              <h3>Education</h3>
              <p>Computer Science at UNO</p>
            </div>

            <div className="about-card detail-card">
              <span className="detail-number">02</span>
              <h3>Focus</h3>
              <p>Software Engineering</p>
            </div>

            <div className="about-card detail-card">
              <span className="detail-number">03</span>
              <h3>Experience</h3>
              <p>Technology Internship at FNBO</p>
            </div>

            <div className="about-card detail-card">
              <span className="detail-number">04</span>
              <h3>Location</h3>
              <p>Omaha, Nebraska</p>
            </div>
          </div>
        </section>
        <section className="experience-section" id="experience">
  <div className="section-heading">
    <p className="section-label">Experience</p>
    <h2>Where I’ve grown and made an impact.</h2>
  </div>

  <div className="experience-list">
    <article className="experience-card featured-experience">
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

    <article className="experience-card">
      <div className="experience-date">
        <span>2022–Present</span>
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
          management skills while working in a fast-paced customer-focused
          environment.
        </p>

        <div className="technology-tags">
          <span>Communication</span>
          <span>Teamwork</span>
          <span>Problem Solving</span>
          <span>Leadership</span>
        </div>
      </div>
    </article>
  </div>
</section>
<section className="projects-section" id="projects">
  <div className="section-heading">
    <p className="section-label">Projects</p>
    <h2>Projects that show how I solve problems.</h2>
  </div>

  <div className="projects-grid">
    <article className="project-card featured-project">
      <div className="project-image">
        <span>Featured Project</span>
      </div>

      <div className="project-content">
        <p className="project-number">01</p>
        <h3>Pizza Ordering System</h3>

        <p className="project-description">
          An object-oriented Java application that manages menu items, customer
          orders, pricing, and different pizza types.
        </p>

        <div className="technology-tags">
          <span>Java</span>
          <span>JUnit</span>
          <span>Maven</span>
          <span>Object-Oriented Programming</span>
        </div>

        <div className="project-links">
          <a href="https://github.com/HillaryAdovlo04/Pizza-Ordering-System" aria-label="View Pizza Ordering System on GitHub">
            GitHub
          </a>
        </div>
      </div>
    </article>

    <article className="project-card">
      <div className="project-image">
        <span>Desktop Application</span>
      </div>

      <div className="project-content">
        <p className="project-number">02</p>
        <h3>JavaFX Contact Application</h3>

        <p className="project-description">
          A desktop application that allows users to enter, organize, and
          display contact information through an interactive interface.
        </p>

        <div className="technology-tags">
          <span>Java</span>
          <span>JavaFX</span>
          <span>Event Handling</span>
          <span>GUI Development</span>
        </div>

        <div className="project-links">
          <a href="https://github.com/HillaryAdovlo04/JavaFX-Contact-Application" aria-label="View JavaFX Contact Application on GitHub">
            GitHub
          </a>
        </div>
      </div>
    </article>

    <article className="project-card future-project">
      <div className="project-image">
        <span>Coming Soon</span>
      </div>

      <div className="project-content">
        <p className="project-number">03</p>
        <h3>Personal Finance Dashboard</h3>

        <p className="project-description">
          A planned full-stack application for tracking budgets, expenses,
          savings goals, and monthly financial progress.
        </p>

        <div className="technology-tags">
          <span>React</span>
          <span>JavaScript</span>
          <span>API Development</span>
          <span>Database</span>
        </div>

        <div className="project-links">
          <span>In Development</span>
        </div>
      </div>
    </article>
  </div>
</section>
<section className="skills-section" id="skills">
  <div className="section-heading">
    <p className="section-label">Skills</p>
    <h2>Tools and technologies I’m growing with.</h2>
  </div>

  <div className="skills-grid">
    <article className="skill-card">
      <p className="skill-number">01</p>
      <h3>Programming Languages</h3>

      <div className="skill-list">
        <span>Java</span>
        <span>JavaScript</span>
        <span>Python</span>
        <span>C</span>
      </div>
    </article>

    <article className="skill-card">
      <p className="skill-number">02</p>
      <h3>Frontend Development</h3>

      <div className="skill-list">
        <span>React</span>
        <span>HTML</span>
        <span>CSS</span>
        <span>Responsive Design</span>
      </div>
    </article>

    <article className="skill-card">
      <p className="skill-number">03</p>
      <h3>Development Tools</h3>

      <div className="skill-list">
        <span>Git</span>
        <span>GitHub</span>
        <span>Maven</span>
        <span>VS Code</span>
        <span>JUnit</span>
      </div>
    </article>

    <article className="skill-card">
      <p className="skill-number">04</p>
      <h3>Professional Strengths</h3>

      <div className="skill-list">
        <span>Problem Solving</span>
        <span>Communication</span>
        <span>Teamwork</span>
        <span>Leadership</span>
        <span>Time Management</span>
      </div>
    </article>
  </div>
</section>
<section className="contact-section" id="contact">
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
      >
        Email Me
      </a>

      <a
        className="secondary-button"
        href="https://www.linkedin.com/in/hillary-adovlo-468047284"
        target="_blank"
        rel="noreferrer"
      >
        LinkedIn
      </a>

      <a
        className="secondary-button"
        href="#"
        target="_blank"
        rel="noreferrer"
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