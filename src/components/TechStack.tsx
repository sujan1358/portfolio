import "./styles/TechStack.css";
import {
  SiC,
  SiPython,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiGit,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";

const techStack = [
  {
    name: "C Language",
    category: "Core / Systems",
    icon: SiC,
    color: "#659AD2",
    url: "https://en.cppreference.com/w/c",
  },
  {
    name: "Python",
    category: "Core / Automation",
    icon: SiPython,
    color: "#3776AB",
    url: "https://www.python.org/",
  },
  {
    name: "Java",
    category: "Object Oriented",
    icon: FaJava,
    color: "#ED8B00",
    url: "https://www.java.com/",
  },
  {
    name: "JavaScript",
    category: "Full Stack",
    icon: SiJavascript,
    color: "#F7DF1E",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    name: "TypeScript",
    category: "Type Safe Web",
    icon: SiTypescript,
    color: "#3178C6",
    url: "https://www.typescriptlang.org/",
  },
  {
    name: "HTML5",
    category: "Structure & Web",
    icon: SiHtml5,
    color: "#E34F26",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  },
  {
    name: "CSS3",
    category: "Styling & Responsive",
    icon: SiCss3,
    color: "#1572B6",
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  },
  {
    name: "React",
    category: "UI Library",
    icon: SiReact,
    color: "#61DAFB",
    url: "https://react.dev/",
  },
  {
    name: "Node.js",
    category: "Backend Runtime",
    icon: SiNodedotjs,
    color: "#68A063",
    url: "https://nodejs.org/",
  },
  {
    name: "Express.js",
    category: "REST APIs",
    icon: SiExpress,
    color: "#FFFFFF",
    url: "https://expressjs.com/",
  },
  {
    name: "MySQL",
    category: "Database / SQL",
    icon: SiMysql,
    color: "#4479A1",
    url: "https://www.mysql.com/",
  },
  {
    name: "Git & GitHub",
    category: "Version Control",
    icon: SiGit,
    color: "#F05032",
    url: "https://github.com/",
  },
];

const TechStack = () => {
  return (
    <div className="techstack-section" id="techstack">
      <div className="techstack-container section-container">
        <div className="techstack-header">
          <h2>
            My <span>Techstack</span>
          </h2>
          <p>
            Key technologies, programming languages, and tools I use to design
            and engineer end-to-end applications. Click any card to visit its official documentation.
          </p>
        </div>
        <div className="techstack-grid">
          {techStack.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <a
                href={tech.url}
                target="_blank"
                rel="noopener noreferrer"
                className="techstack-box"
                key={index}
                data-cursor="disable"
                title={`Visit official ${tech.name} website`}
              >
                <div className="techstack-link-icon">
                  <FiArrowUpRight />
                </div>
                <div
                  className="techstack-icon-wrapper"
                  style={{ color: tech.color }}
                >
                  <Icon />
                </div>
                <div className="techstack-info">
                  <span className="techstack-name">{tech.name}</span>
                  <span className="techstack-category">{tech.category}</span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TechStack;
