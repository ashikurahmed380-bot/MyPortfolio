import { createElement } from "react";
import { FiBookOpen, FiCode, FiDatabase, FiDownload, FiLayers, FiServer } from "react-icons/fi";
import "./Resume.css";

const experience = [
  {
    organization: "AI Startup",
    role: "Current experience",
    details: "Experience details can be added here.",
    current: true,
  },
  {
    organization: "Twin-Y PLC",
    role: "Software Development Intern",
    details: [
      "Frontend development and admin dashboard development.",
      "Backend API development using Node.js.",
      "Developed a Telegram Business Bot using Python and FastAPI. The bot has been implemented but not deployed.",
    ],
  },
  {
    organization: "Networking Intern",
    role: "Third-year summer internship focused on networking.",
  },
];

const skillGroups = [
  {
    title: "Frontend",
    Icon: FiCode,
    skills: "JavaScript, TypeScript, React, Next.js, Tailwind CSS",
  },
  {
    title: "Backend",
    Icon: FiServer,
    skills: "Node.js, Express.js, Python, FastAPI, PHP",
  },
  { title: "Database", Icon: FiDatabase, skills: "PostgreSQL, MySQL" },
  {
    title: "Additional",
    Icon: FiLayers,
    skills: "Networking, REST API development, Telegram Bot Development",
  },
];

const Resume = () => (
  <section id="resume" className="resume">
    <div className="resume-container">
      <header className="resume-intro">
        <span className="resume-kicker">Experience &amp; skills</span>
        <h2>My Resume</h2>
        <p>My education, professional experience, and technical capabilities.</p>
      </header>

        <div className="resume-layout">
        <div className="resume-sidebar">
          <section className="resume-panel resume-education" aria-labelledby="resume-education-title">
            <div className="resume-panel-heading">
              <span className="resume-panel-icon" aria-hidden="true"><FiBookOpen /></span>
              <h3 id="resume-education-title">Education</h3>
            </div>
            <article className="resume-education-card">
              <h4>Bachelor of Science in Computer Science</h4>
            </article>
          </section>

          <section className="resume-panel" aria-labelledby="resume-skills-title">
            <div className="resume-panel-heading">
              <span className="resume-panel-icon" aria-hidden="true"><FiCode /></span>
              <h3 id="resume-skills-title">Technical Skills</h3>
            </div>
            <div className="resume-skills">
              {skillGroups.map(({ title, Icon, skills }) => (
                <article className="resume-skill-card" key={title}>
                  <div className="resume-skill-title">
                    {createElement(Icon, { "aria-hidden": true })}
                    <h4>{title}</h4>
                  </div>
                  <p>{skills}</p>
                </article>
              ))}
            </div>
          </section>

          <aside className="resume-download" aria-label="CV availability">
            <FiDownload aria-hidden="true" />
            <div>
              <h3>Download My CV</h3>
              <p>A downloadable CV will be available here when the file is added.</p>
            </div>
          </aside>
        </div>

        <section
          className="resume-panel resume-experience"
          aria-labelledby="resume-experience-title"
        >
          <div className="resume-panel-heading">
            <span className="resume-panel-icon" aria-hidden="true"><FiLayers /></span>
            <h3 id="resume-experience-title">Professional Experience</h3>
          </div>
          <ol className="resume-timeline">
            {experience.map(({ organization, role, details, current }) => (
              <li className="resume-timeline-item" key={organization}>
                <span className="resume-timeline-marker" aria-hidden="true" />
                <article className={`resume-experience-card${current ? " is-current" : ""}`}>
                  {current && <span className="resume-current-label">CURRENT</span>}
                  <h4>{organization}</h4>
                  <p className="resume-role">{role}</p>
                  {Array.isArray(details) ? (
                    <ul>
                      {details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  ) : details ? (
                    <p className="resume-experience-detail">{details}</p>
                  ) : null}
                </article>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  </section>
);

export default Resume;
