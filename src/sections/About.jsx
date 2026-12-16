import Image from "next/image";
import { createElement } from "react";
import { FiLayers, FiMonitor, FiServer } from "react-icons/fi";
import "./About.css";

const developmentAreas = [
  {
    title: "Frontend Development",
    description:
      "Responsive interfaces built with React, Next.js, TypeScript and Tailwind CSS.",
    Icon: FiMonitor,
  },
  {
    title: "Backend Development",
    description:
      "Backend services and APIs developed with Node.js, Express.js and Python FastAPI.",
    Icon: FiServer,
  },
  {
    title: "Full-Stack Development",
    description:
      "Connecting frontend and backend systems, building APIs, and integrating PostgreSQL.",
    Icon: FiLayers,
  },
];

const About = () => (
  <section id="about" className="about">
    <div className="about-container">
      <div className="about-intro">
        <div className="about-image-shell">
          <Image
            src="/images/profile-portrait.png"
            alt="Abdrshikur Ahmed"
            className="about-img"
            width={1268}
            height={1241}
          />
        </div>

        <div className="about-copy">
          <span className="about-kicker">A little about me</span>
          <h2>About Me</h2>
          <p className="about-lead">
            I am a Computer Science graduate and software developer interested
            in building modern web applications and practical digital solutions.
          </p>
          <p>
            My development experience spans frontend and backend work, from
            building user interfaces to developing APIs and integrating systems
            with PostgreSQL.
          </p>
        </div>
      </div>

      <div className="about-areas" aria-label="Development areas">
        {developmentAreas.map(({ title, description, Icon }) => (
          <article className="about-area-card" key={title}>
            <span className="about-area-icon" aria-hidden="true">
              {createElement(Icon)}
            </span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default About;
