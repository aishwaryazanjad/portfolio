import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className="portfolio">

      {/* ================= NAVBAR ================= */}
      <nav className="navbar">

        <div className="logo">
          Aishwarya<span>.</span>
        </div>

        {/* Desktop Navigation */}
        <div className={`nav-links ${menuOpen ? "mobile-open" : ""}`}>

          <a href="#home" onClick={closeMenu}>
            Home
          </a>

          <a href="#about" onClick={closeMenu}>
            About
          </a>

          <a href="#skills" onClick={closeMenu}>
            Skills
          </a>

          <a href="#experience" onClick={closeMenu}>
            Experience
          </a>

          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>

          <a href="#education" onClick={closeMenu}>
            Education
          </a>

          <a href="#achievements" onClick={closeMenu}>
            Achievements
          </a>

          <a href="#resume" onClick={closeMenu}>
            Resume
          </a>

          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>

        </div>

        {/* Let's Talk */}
        <a
          href="#contact"
          className="nav-button"
          onClick={closeMenu}
        >
          Let's Talk
        </a>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </nav>


      {/* ================= HERO ================= */}
      <section className="hero" id="home">

        <div className="hero-left">

          <div className="hero-tag">
            <span></span>
            AVAILABLE FOR OPPORTUNITIES
          </div>

          <h1>
            Hi, I'm
            <br />
            <span>Aishwarya</span>
            <br />
            <span>Zanjad.</span>
          </h1>

          <h2>
            Full Stack Developer & IT Student
          </h2>

          <p className="hero-description">
            Information Technology student skilled in Java, JavaScript,
            React.js, Node.js, Express.js, SQL, and MongoDB.
            Experienced in full-stack development, REST APIs,
            and database-driven applications.
          </p>

          <div className="hero-buttons">

            <a
              href="#projects"
              className="primary-button"
            >
              View My Work ↗
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button"
            >
              View Resume ↗
            </a>

          </div>

          <div className="social-links">

            <a
              href="https://github.com/aishwaryazanjad"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/aishwarya-zanjad-344b00293"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>

            <a href="mailto:aishwaryazanjad800@gmail.com">
              Email ↗
            </a>

          </div>

        </div>


        {/* ================= CODE CARD ================= */}
        <div className="hero-right">

          <div className="code-card">

            <div className="code-top">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="code-content">

              <p>
                <span className="purple">const</span>{" "}
                <span className="blue">developer</span> = {"{"}
              </p>

              <p className="indent">
                name:{" "}
                <span className="green">
                  "Aishwarya Zanjad"
                </span>,
              </p>

              <p className="indent">
                role:{" "}
                <span className="green">
                  "Full Stack Developer"
                </span>,
              </p>

              <p className="indent">
                field:{" "}
                <span className="green">
                  "Information Technology"
                </span>,
              </p>

              <p className="indent">
                skills: [
              </p>

              <p className="indent2">
                <span className="green">
                  "Java"
                </span>
                ,{" "}
                <span className="green">
                  "JavaScript"
                </span>,
              </p>

              <p className="indent2">
                <span className="green">
                  "React.js"
                </span>
                ,{" "}
                <span className="green">
                  "Node.js"
                </span>,
              </p>

              <p className="indent2">
                <span className="green">
                  "MongoDB"
                </span>
              </p>

              <p className="indent">
                ]
              </p>

              <p>
                {"}"}
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= ABOUT ================= */}
      <section className="section about" id="about">

        <div className="section-heading">
          <span>01</span>
          <h2>About Me</h2>
        </div>

        <div className="about-grid">

          <div className="about-title">
            <h3>
              Turning ideas into
              <br />
              <span>working solutions.</span>
            </h3>
          </div>

          <div className="about-text">

            <p>
              I am an Information Technology student with a strong
              interest in software development and modern web
              technologies.
            </p>

            <p>
              I am skilled in{" "}
              <strong>Java</strong>,{" "}
              <strong>JavaScript</strong>,{" "}
              <strong>React.js</strong>,{" "}
              <strong>Node.js</strong>,{" "}
              <strong>Express.js</strong>,{" "}
              <strong>SQL</strong>, and{" "}
              <strong>MongoDB</strong>.
            </p>

            <p>
              I have gained practical experience through full-stack
              projects and my internship, working with REST APIs,
              database-driven applications, frontend development,
              and backend development.
            </p>

          </div>

        </div>

      </section>


      {/* ================= SKILLS ================= */}
      <section className="section skills-section" id="skills">

        <div className="section-heading">
          <span>02</span>
          <h2>Technical Skills</h2>
        </div>

        <div className="skills-grid">

          <div className="skill-card">
            <div className="skill-number">
              01
            </div>

            <h3>
              Programming Languages
            </h3>

            <p>
              Java, JavaScript
            </p>
          </div>


          <div className="skill-card">
            <div className="skill-number">
              02
            </div>

            <h3>
              Frontend Technologies
            </h3>

            <p>
              HTML5, CSS3, Bootstrap, Tailwind CSS,
              React.js
            </p>
          </div>


          <div className="skill-card">
            <div className="skill-number">
              03
            </div>

            <h3>
              Backend Technologies
            </h3>

            <p>
              Node.js, Express.js, REST APIs
            </p>
          </div>


          <div className="skill-card">
            <div className="skill-number">
              04
            </div>

            <h3>
              Database Systems
            </h3>

            <p>
              MySQL, MongoDB
            </p>
          </div>


          <div className="skill-card">
            <div className="skill-number">
              05
            </div>

            <h3>
              Core CS
            </h3>

            <p>
              Data Structures & Algorithms,
              OOP, DBMS
            </p>
          </div>


          <div className="skill-card">
            <div className="skill-number">
              06
            </div>

            <h3>
              Tools
            </h3>

            <p>
              Git, GitHub, VS Code
            </p>
          </div>

        </div>

      </section>


      {/* ================= EXPERIENCE ================= */}
      <section className="section" id="experience">

        <div className="section-heading">
          <span>03</span>
          <h2>Experience</h2>
        </div>

        <div className="experience-card">

          <div>
            <div className="experience-date">
              DEC 2025 – JAN 2026
            </div>
          </div>

          <div>

            <div className="experience-type">
              INTERNSHIP
            </div>

            <h3>
              Full Stack Developer Intern
            </h3>

            <h4>
              Cognifyz Technologies
            </h4>

            <p>
              Developed responsive web applications using HTML,
              CSS, JavaScript, Node.js, and Express.js.
            </p>

            <p>
              Developed and integrated RESTful APIs for efficient
              frontend-backend communication.
            </p>

            <p>
              Collaborated on real-world web development projects
              while following industry best practices.
            </p>

            <div className="experience-tags">

              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>Node.js</span>
              <span>Express.js</span>
              <span>REST APIs</span>

            </div>

          </div>

        </div>

      </section>


      {/* ================= PROJECTS ================= */}
      <section
        className="section projects-section"
        id="projects"
      >

        <div className="section-heading">
          <span>04</span>
          <h2>Projects</h2>
        </div>

        <p className="section-intro">
          Full-stack and web development projects built using
          modern technologies, REST APIs, authentication,
          databases, and practical application features.
        </p>


        <div className="projects-grid">

          {/* PROJECT 1 */}
          <div className="project-card featured">

            <div className="project-number">
              PROJECT 01
            </div>

            <div className="project-content">

              <div className="project-label">
                FULL STACK APPLICATION
              </div>

              <h3>
                Zerodha Clone
              </h3>

              <p>
                Developed a full-stack stock trading platform
                inspired by Zerodha using React.js, Node.js,
                Express.js, and MongoDB.
              </p>

              <p>
                Implemented user authentication including
                Sign Up, Login, and Logout with MongoDB
                integration.
              </p>

              <p>
                Developed RESTful APIs for managing users,
                holdings, positions, and orders.
              </p>

              <div className="project-tech">

                <span>React.js</span>
                <span>Node.js</span>
                <span>Express.js</span>
                <span>MongoDB</span>
                <span>REST APIs</span>

              </div>

            </div>

          </div>


          {/* PROJECT 2 */}
          <div className="project-card">

            <div className="project-number">
              PROJECT 02
            </div>

            <div className="project-content">

              <div className="project-label">
                FULL STACK APPLICATION
              </div>

              <h3>
                Blood Bank Management System
              </h3>

              <p>
                Developed a Blood Bank Management System with
                CRUD operations for donor and inventory
                management.
              </p>

              <p>
                Integrated a Machine Learning model for
                blood-demand prediction using historical data.
              </p>

              <div className="project-tech">

                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>Node.js</span>
                <span>MongoDB</span>
                <span>Machine Learning</span>

              </div>

            </div>

          </div>


          {/* PROJECT 3 */}
          <div className="project-card">

            <div className="project-number">
              PROJECT 03
            </div>

            <div className="project-content">

              <div className="project-label">
                FULL STACK APPLICATION
              </div>

              <h3>
                Hyperlocal Marketplace
              </h3>

              <p>
                Developed a location-based marketplace with
                authentication, product listing, and search
                features.
              </p>

              <p>
                Built RESTful APIs and implemented database
                operations using MongoDB.
              </p>

              <div className="project-tech">

                <span>React.js</span>
                <span>Node.js</span>
                <span>Express.js</span>
                <span>MongoDB</span>
                <span>REST APIs</span>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= ACHIEVEMENTS ================= */}
      <section
        className="section"
        id="achievements"
      >

        <div className="section-heading">
          <span>05</span>
          <h2>Achievements</h2>
        </div>

        <div className="achievement-grid">

          <div className="achievement-card">

            <strong>
              01
            </strong>

            <h3>
              Infosys Springboard Pragati
            </h3>

            <p>
              Selected for Infosys Springboard Pragati –
              Path to Future, Cohort 7.
            </p>

          </div>


          <div className="achievement-card">

            <strong>
              02
            </strong>

            <h3>
              90+ DSA Problems
            </h3>

            <p>
              Solved 90+ Data Structures and Algorithms
              problems on LeetCode.
            </p>

          </div>


          <div className="achievement-card">

            <strong>
              03
            </strong>

            <h3>
              Top 15 Hackathon
            </h3>

            <p>
              Secured a Top 15 position in the CodeLite 2.0
              Hackathon.
            </p>

          </div>

        </div>

      </section>


      {/* ================= EDUCATION ================= */}
      <section
        className="section education"
        id="education"
      >

        <div className="section-heading">
          <span>06</span>
          <h2>Education</h2>
        </div>

        <div className="education-timeline">

          <div className="education-item">

            <span>
              AUG 2023 – JUN 2027
            </span>

            <div>

              <h3>
                Information Technology
              </h3>

              <p>
                Jayawantrao Sawant College of Engineering,
                Pune
              </p>

              <strong>
                CGPA: 9.06
              </strong>

            </div>

          </div>


          <div className="education-item">

            <span>
              2023
            </span>

            <div>

              <h3>
                XII
              </h3>

              <p>
                Residential Junior College, Ahilyanagar
              </p>

              <strong>
                66.67%
              </strong>

            </div>

          </div>


          <div className="education-item">

            <span>
              2021
            </span>

            <div>

              <h3>
                X
              </h3>

              <p>
                Shri.Chhatrapati Shivaji Madhyamik
                Vidyalaya, Deolali Pravara
              </p>

              <strong>
                97%
              </strong>

            </div>

          </div>

        </div>

      </section>


      {/* ================= CERTIFICATES ================= */}
      <section className="section">

        <div className="section-heading">
          <span>07</span>
          <h2>Certificates</h2>
        </div>

        <div className="certificate-list">

          <div>
            Infosys: Web Development Concepts
          </div>

          <div>
            MongoDB: Introduction to MongoDB (For Students)
          </div>

          <div>
            IBM: Getting Started with Enterprise-grade AI
          </div>

          <div>
            Apna College - DSA using Java
          </div>

        </div>

      </section>


      {/* ================= RESUME ================= */}
      <section
        className="resume-section"
        id="resume"
      >

        <div className="resume-content">

          <div className="resume-label">
            MY RESUME
          </div>

          <h2>
            Want to know more
            <br />
            <span>about me?</span>
          </h2>

          <p>
            View my complete resume for details about my
            education, technical skills, projects, internship,
            certificates and achievements.
          </p>

          <div className="resume-buttons">

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="resume-view"
            >
              View Resume ↗
            </a>

            <a
              href="/resume.pdf"
              download="Aishwarya_Zanjad_Resume.pdf"
              className="resume-download"
            >
              Download Resume ↓
            </a>

          </div>

        </div>

      </section>


      {/* ================= CONTACT ================= */}
      <section
        className="contact-section"
        id="contact"
      >

        <div className="contact-label">
          GET IN TOUCH
        </div>

        <h2>
          Let's build
          <br />
          <span>something great.</span>
        </h2>

        <p>
          I am open to opportunities, internships and
          collaborations. Feel free to connect with me.
        </p>

        <a
          href="mailto:aishwaryazanjad800@gmail.com"
          className="email-button"
        >
          aishwaryazanjad800@gmail.com
        </a>

        <div className="contact-socials">

          <a href="tel:+918830773800">
            +91 8830773800
          </a>

          <a
            href="https://www.linkedin.com/in/aishwarya-zanjad-344b00293"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>

          <a
            href="https://github.com/aishwaryazanjad"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

        </div>

      </section>


      {/* ================= FOOTER ================= */}
      <footer>

        <div>
          © {new Date().getFullYear()} Aishwarya Zanjad
        </div>

        <div>
          Full Stack Developer & IT Student
        </div>

      </footer>

    </div>
  );
}

export default App;