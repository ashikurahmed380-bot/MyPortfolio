"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { FiMoon, FiSun } from "react-icons/fi";
import "./Header.css";

const sections = ["hero", "about", "resume", "portfolio", "contact"];

const navItems = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "resume", label: "Resume" },
  { id: "portfolio", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const Header = () => {
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useLayoutEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem("portfolio-theme");
      if (savedTheme === "light" || savedTheme === "dark") {
        document.documentElement.dataset.theme = savedTheme;
      }
    } catch {
      document.documentElement.dataset.theme =
        document.documentElement.dataset.theme === "light" ? "light" : "dark";
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const handleNavigation = () => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  const toggleTheme = () => {
    const currentTheme =
      document.documentElement.dataset.theme === "light" ? "light" : "dark";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;

    try {
      window.localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // The theme still works for this visit when storage is unavailable.
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <a
          href="#hero"
          className="brand"
          aria-label="Go to home section"
          onClick={handleNavigation}
        >
          <Image
            src="/images/profile-portrait.png"
            alt="Abdrshikur Ahmed"
            className="brand-image"
            width={1268}
            height={1241}
          />
          <span className="brand-copy">
            <span className="brand-kicker">Portfolio</span>
            <span className="profile-name">Abdrshikur Ahmed</span>
            <span className="profile-title">Full-Stack Developer</span>
          </span>
        </a>

        <nav
          id="primary-navigation"
          className={`nav-menu ${menuOpen ? "is-open" : ""}`}
          aria-label="Primary navigation"
        >
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${
                    activeSection === item.id ? "active" : ""
                  }`}
                  aria-current={activeSection === item.id ? "location" : undefined}
                  onClick={handleNavigation}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label="Toggle color theme"
            title="Toggle color theme"
            onClick={toggleTheme}
          >
            <FiMoon className="theme-icon theme-icon-moon" aria-hidden="true" />
            <FiSun className="theme-icon theme-icon-sun" aria-hidden="true" />
          </button>

          <button
            ref={menuButtonRef}
            className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
