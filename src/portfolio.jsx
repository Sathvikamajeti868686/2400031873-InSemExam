
import React from "react";
import "./Portfolio.css";

export default function Portfolio() {
  return (
    <div className="portfolio">
      <header className="header">
        <h1>Sathvika</h1>
        <p>AI & Frontend Enthusiast | Creative Web Developer</p>
      </header>

      <section className="about">
        <h2>About Me</h2>
        <p>
          I'm a passionate developer specializing in AI, ML, and frontend design. I love
          combining creativity and technology to build meaningful digital experiences.
        </p>
      </section>

      <section className="projects">
        <h2>My Projects</h2>
        <div className="project-grid">
          <div className="project-card">
            <h3>Artistic Universe</h3>
            <p>A drawing-themed website using HTML, CSS, and JavaScript.</p>
          </div>
          <div className="project-card">
            <h3>AI Chat Assistant</h3>
            <p>A chatbot built with Python and OpenAI API for student queries.</p>
          </div>
          <div className="project-card">
            <h3>3D Printing Visualizer</h3>
            <p>A simulation tool showing FDM 3D printing layer process.</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 Sathvika | Built with ❤️ using React</p>
      </footer>
    </div>
  );
}
