import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import "./Portfolio.css";

const projects = [
  {
    number: "01",
    title: "MerakiHomes",
    category: "Home Services Marketplace",
    description:
      "A home services marketplace connecting households with service professionals through a convenient digital platform.",
    highlight:
      "Full-stack development across the mobile application, backend APIs, authentication, booking workflows, database integration, and payment integration.",
    technologies: ["PostgreSQL", "Chapa · backend"],
    note: "The Chapa backend integration is developed and tested. The mobile online payment flow is not fully integrated.",
    repository: "https://github.com/bedhasa/merakihomes",
    image: "/projects/meraki-service.png",
    imageAlt: "UI preview illustrating a home services marketplace with service categories and booking options",
  },
  {
    number: "02",
    title: "Twin-Y PLC",
    category: "Company Digital Services Platform",
    description:
      "A digital platform for a company offering stationery and printing, branding, social media management, and other digital services.",
    highlight:
      "Frontend development, backend API development, and admin dashboard implementation.",
    technologies: ["Node.js"],
    repository: "https://github.com/yabry27/Twin-Y-New-Website",
    image: "/projects/Twin-y-website.png",
    imageAlt: "UI preview illustrating a digital services company website and service cards",
  },
  {
    number: "03",
    title: "Twin-Y Telegram Business Bot",
    category: "Business Automation",
    description:
      "A Telegram-based business assistant for exploring services, submitting enquiries, requesting quotations, and communicating with staff.",
    highlight: "Developed using Python and FastAPI.",
    technologies: ["Python", "FastAPI"],
    note: "Implemented; not deployed.",
    repository: "https://github.com/liaayuin/Twin-Y-Telegram-bot",
    image: "/projects/Twin-y-bot.png",
    imageAlt: "Conceptual Telegram-style UI preview of the Twin-Y Business Bot, not a deployed screenshot",
    previewNote: "Conceptual UI preview · not a deployed screenshot",
  },
  {
    number: "04",
    title: "Ethiopian Handicraft Marketplace",
    category: "Academic / Final-Year Project",
    description:
      "A digital marketplace concept designed to connect Ethiopian handicraft producers and customers and promote traditional handmade products online.",
    highlight: "Computer Science final-year project.",
    technologies: [],
    repository:
      "https://github.com/ashikurahmed380-bot/Handicraft-Ethiopian-MarketPlace",
    image: "/projects/handicraft-marketplace.png",
    imageAlt: "UI preview illustrating an Ethiopian handicraft marketplace concept with product cards",
  },
];

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-artwork">
        <span className="artwork-caption">UI Preview</span>
        <Image
          className="project-preview-image"
          src={project.image}
          alt={project.imageAlt}
          width={1200}
          height={800}
          unoptimized
        />
        {project.previewNote && (
          <span className="artwork-note">{project.previewNote}</span>
        )}
      </div>

      <div className="project-card-content">
        <div className="project-card-heading">
          <span className="project-number">{project.number}</span>
          <span className="project-category">{project.category}</span>
        </div>

        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>

        <div className="project-highlight">
          <h4>Project highlights</h4>
          <p>{project.highlight}</p>
        </div>

        {project.technologies.length > 0 && (
          <div className="project-technologies" aria-label="Technologies">
            {project.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        )}

        {project.note && <p className="project-note">{project.note}</p>}

        {project.repository && (
          <a
            className="project-link"
            href={project.repository}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} source on GitHub`}
          >
            <FaGithub aria-hidden="true" />
            <span>View on GitHub</span>
            <FiArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="portfolio">
      <div className="portfolio-container">
        <header className="portfolio-heading">
          <span className="portfolio-kicker">MY WORK</span>
          <h2>Featured Projects</h2>
          <p>
            A selection of software applications and digital solutions I&apos;ve
            worked on.
          </p>
        </header>

        <div className="portfolio-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
