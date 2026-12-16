"use client";

import { createElement, useEffect, useState } from "react";
import Image from "next/image";
import {
  SiExpress,
  SiFastapi,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import "./Hero.css";

const roles = [
  "Frontend Developer",
  "Backend Developer",
  "Full-Stack Developer",
  "Software Engineer",
];

const technologies = [
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", Icon: SiNextdotjs, color: "var(--text-primary)" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Express.js", Icon: SiExpress, color: "var(--text-primary)" },
  { name: "Python", Icon: SiPython, color: "#3776AB" },
  { name: "FastAPI", Icon: SiFastapi, color: "#009688" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
];

function TechnologyTicker() {
  return (
    <div
      className="technology-ticker"
      role="group"
      aria-label="Technologies I work with"
    >
      <div className="ticker-heading">
        <span>TECHNOLOGIES</span>
        <span className="ticker-rule" aria-hidden="true" />
      </div>
      <div className="ticker-window">
        <div className="ticker-track">
          {[false, true].map((isDuplicate) => (
            <ul
              className="ticker-group"
              key={isDuplicate ? "duplicate" : "primary"}
              aria-hidden={isDuplicate || undefined}
              aria-label={isDuplicate ? undefined : "Technology list"}
            >
              {technologies.map((technology) => (
                <li key={technology.name}>
                  {createElement(technology.Icon, {
                    className: "ticker-icon",
                    style: { color: technology.color },
                    "aria-hidden": true,
                  })}
                  <span>{technology.name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(roles.indexOf("Full-Stack Developer"));

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return undefined;

    const intervalId = window.setInterval(() => {
      setRoleIndex((currentIndex) => (currentIndex + 1) % roles.length);
    }, 3200);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-layout">
          <div className="hero-copy">
            <p className="hero-kicker">HELLO, I&apos;M ABDURSHIKUR</p>
            <h1 aria-label="Full-Stack Developer">
              <span className="hero-role-stage" aria-live="off">
                <span key={roleIndex} className="hero-role">
                  {roles[roleIndex]}
                </span>
              </span>
            </h1>

            <p className="hero-intro">
              I build modern web applications and digital solutions.
            </p>
            <p className="hero-supporting">
              Computer Science graduate focused on creating responsive
              interfaces and reliable backend systems.
            </p>

            <div className="hero-buttons">
              <a href="#portfolio" className="hero-button hero-button-primary">
                View My Projects
              </a>
              <a href="#contact" className="hero-button hero-button-secondary">
                Contact Me
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <Image
                src="/images/profile-portrait.png"
                alt="Abdrshikur Ahmed"
                className="hero-img"
                width={1268}
                height={1241}
                priority
                sizes="(max-width: 760px) 78vw, (max-width: 1100px) 38vw, 440px"
              />
            </div>
          </div>
        </div>

        <TechnologyTicker />
      </div>
    </section>
  );
}
