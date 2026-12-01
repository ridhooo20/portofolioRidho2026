import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import sapa from "../assets/images/sapa.png";
import ilkomnews from "../assets/images/ilkomnews.png";
import arka from "../assets/images/arka.png";
import spark from "../assets/images/spark.jpeg";
import simag from "../assets/images/simag.jpeg";
import cyber from "../assets/images/cyber.jpeg";

import "./Projects.css";

const projects = [
  {
    number: "01",
    name: "KABINET ARKA SATYAWIRA",
    subtitle: "Website Profile BEM FASILKOM UNSRI 2026",
    category: "WEB DEVELOPMENT",
    description:
      "A digital platform that introduces the cabinet, its vision, mission, members, and activities.",
    technologies: ["Laravel", "React", "PHP", "MySQL", "JavaScript"],
    image: arka,
    style: "arka",
  },
  {
    number: "02",
    name: "SAPA",
    subtitle: "Website Sentra Aspirasi Pengaduan Asa",
    category: "WEB DEVELOPMENT",
    description:
      "A digital platform for submitting aspirations, complaints, and feedback in an organized way.",
    technologies: ["Laravel", "React", "PHP", "MySQL", "JavaScript"],
    image: sapa,
    style: "sapa",
  },
  {
    number: "03",
    name: "ILKOM NEWS",
    subtitle: "Website Information FASILKOM UNSRI",
    category: "WEB DEVELOPMENT",
    description:
      "An information platform that presents news, activities, and updates from the Faculty of Computer Science.",
    technologies: ["Laravel", "React", "PHP", "MySQL", "JavaScript"],
    image: ilkomnews,
    style: "ilkomnews",
  },
  {
    number: "04",
    name: "SPARK",
    subtitle: "Website For New Students FASILKOM UNSRI 2026",
    category: "WEB DEVELOPMENT",
    description:
      "A digital platform designed to provide information and guidance for new students.",
    technologies: ["Laravel", "PHP", "MySQL", "JavaScript"],
    image: spark,
    style: "spark",
  },
  {
    number: "05",
    name: "SIMAG",
    subtitle:
      "Website Internship Information System at PT Sumbagselenergi Sakti Pewali",
    category: "WEB DEVELOPMENT",
    description:
      "An integrated digital platform designed to simplify and modernize the entire management process for internship programs within a company.",
    technologies: ["Laravel", "PHP", "MySQL", "JavaScript"],
    image: simag,
    style: "simag",
  },
  {
    number: "06",
    name: "Cybersecurity Incident Response Consultant",
    subtitle:
      "Mitigated a data breach, patched critical vulnerabilities, and restored compromised systems.",
    category: "CYBER SECURITY",
    description:
      "Investigated a data breach, patched security vulnerabilities, and restored compromised systems for a private enterprise.",
    technologies: [
      "Incident Analysis",
      "Critical Thinking",
      "Problem Solving",
      "Mikrotik (Winbox)",
      "NAS",
    ],
    image: cyber,
    style: "cyber",
  },
];

function Projects() {
  const sectionRef = useRef(null);
  const carouselRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.15,
      },
    );

    const section = sectionRef.current;

    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const moveCarousel = (direction) => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const card = carousel.querySelector(".project-card");

    if (!card) return;

    const styles = window.getComputedStyle(carousel);
    const gap = parseFloat(styles.columnGap) || 24;
    const distance = card.getBoundingClientRect().width + gap;

    carousel.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      className={`projects ${isVisible ? "projects-visible" : ""}`}
      id="projects"
      ref={sectionRef}
    >
      <div className="projects-container">
        {/* Heading */}
        <div className="projects-heading project-reveal">
          <div>
            <span className="section-label">02 / WHAT I'VE BUILT</span>

            <h2>
              SELECTED
              <span> PROJECTS.</span>
            </h2>
          </div>

          <div className="projects-heading-right">
            <p className="projects-heading-note">
              A collection of projects and
              <br />
              things I've worked on.
            </p>

            <div className="carousel-controls">
              <button
                type="button"
                className="carousel-button"
                onClick={() => moveCarousel(-1)}
                aria-label="Previous projects"
              >
                <ArrowLeft size={19} />
              </button>

              <button
                type="button"
                className="carousel-button"
                onClick={() => moveCarousel(1)}
                aria-label="Next projects"
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
        </div>

        {/* Project Carousel */}
        <div className="projects-carousel project-reveal">
          <div className="projects-track" ref={carouselRef}>
            {projects.map((project, index) => (
              <article
                className="project-card"
                key={project.number}
                style={{ "--project-index": index }}
              >
                {/* Project Image */}
                <div className={`project-cover project-cover-${project.style}`}>
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.name} website preview`}
                      className="project-image"
                    />
                  ) : (
                    <div className="project-cover-placeholder">
                      <span>{project.name}</span>
                    </div>
                  )}

                  <span className="project-cover-number">
                    {project.number} / 06
                  </span>

                  <span className="project-cover-label">
                    {project.category}
                  </span>
                </div>

                {/* Project Information */}
                <div className="project-info">
                  <span className="project-category">{project.category}</span>

                  <h3>{project.name}</h3>

                  <span className="project-subtitle">{project.subtitle}</span>

                  <p className="project-description">{project.description}</p>

                  {/* Technology Stack */}
                  <div className="project-technologies">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="projects-footer project-reveal">
          <span>MORE IDEAS. MORE POSSIBILITIES.</span>
          <span>04 PROJECTS / 2026</span>
        </div>
      </div>
    </section>
  );
}

export default Projects;
