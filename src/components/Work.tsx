import { useState, useRef, MouseEvent } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdChevronLeft, MdChevronRight, MdArrowOutward } from "react-icons/md";
import { FaGithub } from "react-icons/fa6";

const projects = [
  {
    id: "01",
    title: "Gym Mini Project",
    category: "Full Stack",
    badge: "Gym Management",
    tools: ["HTML5", "CSS3", "JavaScript", "Node.js", "MySQL"],
    desc: "A responsive gym and fitness management platform designed for member registrations, workout schedules, package tracking, and database records.",
    link: "https://github.com/sujan1358/GYM-MINI-PROJECT",
    image: "/images/gym-project.webp",
    color: "#c2a4ff",
  },
  {
    id: "02",
    title: "Software Systems Manager",
    category: "Enterprise",
    badge: "Java Application",
    tools: ["Java", "OOP", "MySQL", "JDBC", "Data Structures"],
    desc: "Robust desktop and server management system utilizing core object-oriented principles and relational databases.",
    link: "https://github.com/sujan1358",
    image: "/images/placeholder.webp",
    color: "#61dafb",
  },
  {
    id: "03",
    title: "Python Automation Suite",
    category: "Automation",
    badge: "Core & Scripts",
    tools: ["Python", "File I/O", "Data Parsing", "Algorithms"],
    desc: "Automated scripting suite for batch data transformation, workflow optimization, and algorithmic processing.",
    link: "https://github.com/sujan1358",
    image: "/images/placeholder.webp",
    color: "#ffd166",
  },
  {
    id: "04",
    title: "RESTful API Backend",
    category: "Backend",
    badge: "API Architecture",
    tools: ["Node.js", "Express", "REST", "JWT", "Postman"],
    desc: "High-performance microservice API layer with secure authentication, structured routing, and database queries.",
    link: "https://github.com/sujan1358",
    image: "/images/placeholder.webp",
    color: "#06d6a0",
  },
  {
    id: "05",
    title: "Systems & Memory Engine",
    category: "Low Level",
    badge: "System Programming",
    tools: ["C Language", "Pointers", "Data Structures", "Memory"],
    desc: "Low-level system utility demonstrating custom data structures, efficient memory management, and core algorithms.",
    link: "https://github.com/sujan1358",
    image: "/images/placeholder.webp",
    color: "#ef476f",
  },
  {
    id: "06",
    title: "Interactive Web Experience",
    category: "Creative Dev",
    badge: "3D & Motion",
    tools: ["React", "TypeScript", "Three.js", "GSAP", "CSS3"],
    desc: "Immersive portfolio showcase combining WebGL 3D models, smooth camera scroll choreography, and tactile UI.",
    link: "https://github.com/sujan1358",
    image: "/images/placeholder.webp",
    color: "#a78bfa",
  },
];

const Work = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement | null>(null);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
    setTilt({ x: 0, y: 0 });
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
    setTilt({ x: 0, y: 0 });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>, isCenter: boolean) => {
    if (!isCenter) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setTilt({
      x: -(y / (rect.height / 2)) * 10,
      y: (x / (rect.width / 2)) * 12,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const getCardStyle = (index: number) => {
    const total = projects.length;
    let offset = (index - activeIndex + total) % total;
    if (offset > total / 2) {
      offset -= total;
    }

    const absOffset = Math.abs(offset);
    const isVisible = absOffset <= 2;

    if (!isVisible) {
      return {
        transform: `rotateY(${offset * 48}deg) translateZ(-500px) scale(0.6)`,
        opacity: 0,
        pointerEvents: "none" as const,
        zIndex: 0,
      };
    }

    if (absOffset === 0) {
      return {
        transform: `rotateY(${tilt.y}deg) rotateX(${tilt.x}deg) translateZ(60px) scale(1.04)`,
        opacity: 1,
        zIndex: 25,
        pointerEvents: "auto" as const,
      };
    }

    // Cylindrical curved spatial arc
    const angle = offset * 42;
    const xOffset = offset * 260;
    const zOffset = -absOffset * 150;
    const scale = Math.max(0.72, 1 - absOffset * 0.14);
    const opacity = Math.max(0.4, 0.85 - absOffset * 0.28);

    return {
      transform: `translateX(${xOffset}px) translateZ(${zOffset}px) rotateY(${angle * -0.7}deg) scale(${scale})`,
      opacity,
      zIndex: 20 - absOffset * 4,
      pointerEvents: "auto" as const,
    };
  };

  const currentProject = projects[activeIndex];

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <div className="work-header">
          <div className="work-header-top">
            <span className="work-tag">FEATURED CREATIONS</span>
            <h2>
              My <span>Work</span>
            </h2>
          </div>
          <p>
            An interactive 3D spatial cylinder showcasing core software systems,
            full-stack web apps, and algorithmic projects.
          </p>
        </div>

        <div className="work-3d-stage">
          <div
            className="work-ambient-glow"
            style={{
              background: `radial-gradient(circle, ${currentProject.color}33 0%, transparent 70%)`,
            }}
          />

          <div className="work-3d-track">
            {projects.map((project, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  ref={isActive ? cardRef : null}
                  className={`work-card-3d ${isActive ? "card-active" : ""}`}
                  style={getCardStyle(index)}
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  onMouseMove={(e) => handleMouseMove(e, isActive)}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="card-glare" />

                  <div className="card-top-bar">
                    <span
                      className="card-id"
                      style={{ color: project.color }}
                    >
                      {project.id}
                    </span>
                    <span className="card-badge">{project.badge}</span>
                  </div>

                  <div className="card-content-area">
                    <h3 className="card-title">{project.title}</h3>
                    <p className="card-desc">{project.desc}</p>

                    <div className="card-tags">
                      {project.tools.map((t, i) => (
                        <span key={i} className="tool-chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="card-preview-wrapper">
                    <WorkImage
                      image={project.image}
                      alt={project.title}
                      link={project.link}
                    />
                  </div>

                  {isActive && (
                    <div className="card-actions">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-github"
                        data-cursor="disable"
                      >
                        <FaGithub /> View Code
                      </a>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-live"
                        data-cursor="disable"
                      >
                        Explore <MdArrowOutward />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <button
            className="slider-arrow slider-arrow-left"
            onClick={prevSlide}
            aria-label="Previous Slide"
          >
            <MdChevronLeft />
          </button>
          <button
            className="slider-arrow slider-arrow-right"
            onClick={nextSlide}
            aria-label="Next Slide"
          >
            <MdChevronRight />
          </button>
        </div>

        <div className="slider-nav-bar">
          <span className="slider-counter">
            <span className="active-num">{currentProject.id}</span> / 0
            {projects.length}
          </span>
          <div className="slider-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`slider-dot ${index === activeIndex ? "dot-active" : ""}`}
                onClick={() => {
                  setActiveIndex(index);
                  setTilt({ x: 0, y: 0 });
                }}
                aria-label={`Jump to project ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
