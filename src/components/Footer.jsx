import { FaGithub } from "react-icons/fa";
import "./Footer.css";

const navigationLinks = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#resume", label: "Resume" },
  { href: "#portfolio", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-columns">
          <section className="footer-identity" aria-labelledby="footer-name">
            <a className="footer-name" id="footer-name" href="#hero">
              Abdrshikur Ahmed<span aria-hidden="true">.</span>
            </a>
            <p>Building user-friendly websites and functional software solutions.</p>
          </section>

          <nav className="footer-navigation" aria-label="Footer navigation">
            <h2>Quick links</h2>
            <ul>
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-connect">
            <h2>Connect</h2>
            <a
              className="footer-social-link"
              href="https://github.com/ashikurahmed380-bot"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Abdrshikur Ahmed on GitHub (opens in a new tab)"
            >
              <FaGithub aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <p>
              For professional inquiries, use the <a href="#contact">contact form</a>.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            {"\u00A9"} {currentYear} Abdrshikur Ahmed. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
