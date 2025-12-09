import React, { useEffect, useState } from "react";

const sections = [
  "home",
  "about",
  "skills",
  "experience",
  "projects",
  "certifications",
  "leadership",
  "achievements",
  "contact",
];

function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMenuOpen(false);
    }
  };

  return (
    <>
      {/* Navbar */}
      <header className="navbar">
        <div className="nav-left" onClick={() => scrollToSection("home")}>
          <span className="logo-circle">R</span>
          <span className="logo-text">Rahul Rathi</span>
        </div>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {sections.map((id) => (
            <button
              key={id}
              className="nav-link"
              onClick={() => scrollToSection(id)}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </nav>

        <div className="nav-right">
          <button className="icon-btn" onClick={() => setDark(!dark)}>
            {dark ? "🌙" : "☀️"}
          </button>
          <button
            className="icon-btn mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section id="home" className="section hero">
          <div className="hero-content">
            <p className="hero-tag">Final Year CSE @ NITK SURATHKAL</p>
            <h1>
              Hi, I'm <span className="primary">Rahul Rathi</span>
            </h1>
            <h2>Software Developer • Full-Stack & Backend</h2>

            <p className="hero-sub">
              I build scalable web apps and systems using{" "}
              <span className="primary">React, Node, MongoDB & C++</span>.
            </p>

            <div className="hero-buttons">
              <a href="#contact" className="btn primary-btn">
                Hire Me
              </a>

              <a
                href="https://drive.google.com/file/d/1UtfckJWKwL2eXhPlIDA3CWaOdL8K1OVy/view?usp=drivesdk"
                target="_blank"
                rel="noreferrer"
                className="btn ghost-btn"
              >
                Download Resume
              </a>

              <a
                href="https://github.com/Rahulrathi19"
                target="_blank"
                rel="noreferrer"
                className="btn ghost-btn"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/rahul-rathi-007438276"
                target="_blank"
                rel="noreferrer"
                className="btn ghost-btn"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="hero-card">
            <p>Open to Software Engineer, Backend & Full-Stack roles.</p>
            <p className="hero-location">📍 Jhajjar, Haryana, India</p>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <Section id="about" title="About Me">
          <p>
            I’m a final-year Computer Science student at NITK Surathkal
            specializing in full-stack development, backend engineering, and
            system programming. I enjoy building real-world products, solving
            complex problems, and working with modern web technologies.
          </p>

          <p>
            I’m currently looking for{" "}
            <strong>
              Software Engineer / Backend / Full-Stack opportunities
            </strong>{" "}
            where I can contribute to scalable products and grow with an
            engineering-driven team.
          </p>
        </Section>

        {/* SKILLS */}
        <Section id="skills" title="Skills">
          <div className="grid two">
            <SkillGroup
              title="Languages"
              items={["C", "C++", "Python", "JavaScript"]}
            />

            <SkillGroup
              title="Web Development"
              items={[
                "React.js",
                "Node.js",
                "Express.js",
                "MongoDB",
                "MySQL",
                "HTML",
                "CSS",
              ]}
            />

            <SkillGroup
              title="Tools"
              items={["Git", "GitHub", "VS Code", "Jupyter Notebook"]}
            />

            <SkillGroup
              title="Core Subjects"
              items={[
                "OS",
                "DBMS",
                "Computer Networks",
                "DSA",
                "OOPS",
                "Compiler Design",
              ]}
            />
          </div>
        </Section>

        {/* EXPERIENCE SECTION */}
        <Section id="experience" title="Experience">
          <ExperienceCard
            role="Software Engineering Intern"
            org="Consint.ai"
            duration="May 2024 – Jul 2024"
            tech="Python, HTML, CSS, Generative AI, Jupyter Notebook"
            bullets={[
              "Developed responsive HTML/CSS forms improving client usability.",
              "Automated document formatting workflows reducing time by 15%.",
              "Created a Generative-AI chatbot prototype to handle user queries.",
            ]}
          />
        </Section>

        {/* PROJECTS */}
        <Section id="projects" title="Projects">
          <div className="grid three">
            <ProjectCard
              name="Digital Wallet Platform"
              tech="MERN Stack"
              bullets={[
                "JWT authentication, secure sessions.",
                "Money transfer with MongoDB transactions.",
                "REST API design with Node & Express.",
              ]}
              link="https://github.com/Rahulrathi19/Digital-Wallet"
            />

            <ProjectCard
              name="Algorithm Visualizer"
              tech="HTML, CSS, JavaScript"
              bullets={[
                "Visualized sorting algorithms with dynamic UI.",
                "User controls for speed & size.",
                "Smooth animation using async & DOM updates.",
              ]}
              link="https://github.com/Rahulrathi19/Algorithm-Visualizer"
            />

            <ProjectCard
              name="7-4 Hamming Code"
              tech="C, Socket Programming (TCP)"
              bullets={[
                "Implemented (7,4) Hamming code for error detection.",
                "Client-server communication using TCP sockets.",
                "Achieved 99% correct transmission.",
              ]}
              link="https://github.com/Rahulrathi19/7-4-hamming-code"
            />
          </div>
        </Section>

        {/* CERTIFICATIONS */}
        <Section id="certifications" title="Certifications">
          <ul className="list">
            <li>NPTEL — Programming in Java</li>
            <li>NPTEL — Privacy & Security in Online Social Media</li>
            <li>Geekster — Git & GitHub</li>
          </ul>
        </Section>

        {/* LEADERSHIP */}
        <Section id="leadership" title="Leadership Role">
          <h3>Chairperson — Dance Drama Fashion Club (DDFC), NITK</h3>

          <ul className="list">
            <li>Led 200+ members across dance, drama, and fashion events.</li>
            <li>Organized college-wide cultural shows for 1000+ audience.</li>
            <li>Managed core team, sponsorships, logistics & PR activities.</li>
          </ul>
        </Section>

        {/* ACHIEVEMENTS */}
        <Section id="achievements" title="Achievements">
          <ul className="list">
            <li>JEE Mains — 99.88 percentile (AIR 1180).</li>
            <li>Winner — District Level Kho-Kho 2021.</li>
          </ul>
        </Section>

        {/* CONTACT SECTION */}
        <Section id="contact" title="Contact">
          <p>Let’s connect! I’m open to SDE, Backend, and Full-Stack roles.</p>

          <div className="contact-grid">
            <div>
              <p>Email:</p>
              <a href="mailto:royalrathi2005@gmail.com">
                royalrathi2005@gmail.com
              </a>
            </div>

            <div>
              <p>LinkedIn:</p>
              <a
                href="https://www.linkedin.com/in/rahul-rathi-007438276"
                target="_blank"
              >
                linkedin.com/in/rahul-rathi-007438276
              </a>
            </div>

            <div>
              <p>GitHub:</p>
              <a
                href="https://github.com/Rahulrathi19"
                target="_blank"
              >
                github.com/Rahulrathi19
              </a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} Rahul Rathi • Built with React.js
      </footer>
    </>
  );
}

/* SECTION WRAPPER COMPONENT */
function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <h2 className="section-title">{title}</h2>
      <div className="section-content">{children}</div>
    </section>
  );
}

/* SKILLS */
function SkillGroup({ title, items }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <ul className="pill-list">
        {items.map((item) => (
          <li key={item} className="pill">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* EXPERIENCE CARD */
function ExperienceCard({ role, org, duration, tech, bullets }) {
  return (
    <div className="card">
      <h3>
        {role} — <span className="primary">{org}</span>
      </h3>

      <p className="meta">{duration}</p>
      <p className="meta">Tech Stack: {tech}</p>

      <ul className="list">
        {bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

/* PROJECT CARD */
function ProjectCard({ name, tech, bullets, link }) {
  return (
    <div className="card">
      <h3>{name}</h3>

      <p className="meta">{tech}</p>

      <ul className="list">
        {bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>

      <a href={link} target="_blank" rel="noreferrer" className="card-link">
        View Project →
      </a>
    </div>
  );
}

export default App;