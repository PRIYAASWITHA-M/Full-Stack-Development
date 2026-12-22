
import React from "react";
import "./Portfolio.css";

function Portfolio() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">PORTFOLIO<span>.</span></h2>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* HOME SECTION */}
      <section className="hero" id="home">

        <div className="hero-content">
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Priyaaswitha</span>
          </h1>

          <h2>Computer Science Student</h2>

          <p className="hero-description">
            Passionate about Cybersecurity, Data Analysis
            and Technology. I love learning new skills
            and building creative projects.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn">
              Explore My Work
            </a>

            <a href="#contact" className="btn outline">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="profile-circle">
            <span>PS</span>
          </div>
        </div>

      </section>

      {/* ABOUT SECTION */}
      <section className="section" id="about">

        <p className="section-label">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>

        <p className="about-text">
          I am a Bachelor of Science in Computer Science
          student at Krishnammal College for Women.

          I am interested in Cybersecurity and Data Analysis.
          I enjoy exploring technology, developing projects
          and continuously improving my technical skills.

          My goal is to build a successful career in the
          technology field.
        </p>

      </section>

      {/* SKILLS SECTION */}
      <section className="section" id="skills">

        <p className="section-label">WHAT I KNOW</p>
        <h2>My <span>Skills</span></h2>

        <div className="skills-container">

          <div className="skill-card">Java</div>
          <div className="skill-card">Python</div>
          <div className="skill-card">SQL</div>
          <div className="skill-card">HTML</div>
          <div className="skill-card">CSS</div>
          <div className="skill-card">Excel</div>
          <div className="skill-card">Canva</div>
          <div className="skill-card">Cybersecurity</div>

        </div>

      </section>

      {/* PROJECTS SECTION */}
      <section className="section" id="projects">

        <p className="section-label">MY RECENT WORK</p>
        <h2>My <span>Projects</span></h2>

        <div className="projects-container">

          <div className="project-card">
            <h3>MedScope AI</h3>
            <p>
              An AI-powered healthcare project designed
              to provide document-based medical information
              with source references.
            </p>
            <span>AI / Healthcare</span>
          </div>

          <div className="project-card">
            <h3>ZeroLeak</h3>
            <p>
              A security-focused project exploring
              vulnerability scanning and DevSecOps concepts.
            </p>
            <span>Cybersecurity / DevSecOps</span>
          </div>

          <div className="project-card">
            <h3>OmniMind AI</h3>
            <p>
              An AI-based project focused on exploring
              intelligent technology solutions.
            </p>
            <span>Artificial Intelligence</span>
          </div>

          <div className="project-card">
            <h3>ThreatLens</h3>
            <p>
              A machine learning-based network intrusion
              detection project using cybersecurity datasets.
            </p>
            <span>Cybersecurity / Machine Learning</span>
            <small>Currently in progress</small>
          </div>

          <div className="project-card">
            <h3>Dry Snap Clip</h3>
            <p>
              A creative website project based on an
              innovative clothes-drying clip concept.
            </p>
            <span>Web Development</span>
          </div>

        </div>

      </section>

      {/* CONTACT SECTION */}
      <section className="section contact" id="contact">

        <p className="section-label">LET'S CONNECT</p>
        <h2>Contact <span>Me</span></h2>

        <p>
          Interested in connecting or collaborating?
          Feel free to visit my profiles.
        </p>

        <div className="contact-links">
          <a
            href="https://github.com/PRIYAASWITHA-M"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/priyaaswitha-m-74560b377"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>

      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2026 Priyaaswitha | Personal Portfolio</p>
      </footer>

    </div>
  );
}

export default Portfolio;
