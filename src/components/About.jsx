import {
  FaReact,
  FaArrowRight,
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaCss3Alt,
} from "react-icons/fa";
import {
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiHtml5,
} from "react-icons/si";
import "./About.css";

const stats = [
  { value: "MERN", label: "Core Stack" },
  { value: "5+", label: "Projects Built" }, // put your real number here
];

const tools = [
  { name: "React", icon: <FaReact />, color: "#61dafb" },
  { name: "JavaScript", icon: <SiJavascript />, color: "#f7df1e" },
  { name: "Node.js", icon: <SiNodedotjs />, color: "#68a063" },
  { name: "Express", icon: <SiExpress />, color: "#e5e7eb" },
  { name: "MongoDB", icon: <SiMongodb />, color: "#47a248" },
  { name: "HTML", icon: <SiHtml5 />, color: "#e34f26" },
  { name: "CSS", icon: <FaCss3Alt />, color: "#2965f1" },
  { name: "Git", icon: <SiGit />, color: "#f05032" },
];

const socials = [
  { label: "GitHub", href: "https://github.com/Shivam2070", icon: <FaGithub /> },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vishal-srivastava-40951b172",
    icon: <FaLinkedinIn />,
  },
  { label: "Email", href: "mailto:vishal3063824@gmail.com", icon: <FaEnvelope /> },
];

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-inner">
        <p className="about-tag">02 // GET TO KNOW ME</p>
        <h2 className="about-title">ABOUT ME</h2>

        <p className="about-text">
          Hi! I'm a fresher full stack developer who enjoys turning ideas into
          working web applications. I build projects with the MERN stack and
          care about clean code and a good user experience.
        </p>
        <p className="about-text">
          I learn by building, so I keep creating projects to practice
          frontend, backend and database skills. I'm looking for my first
          opportunity as a developer: a job, an internship or a freelance
          project.
        </p>

        <div className="stats">
          {stats.map((s) => (
            <div className="stat-card" key={s.label}>
              <h3>{s.value}</h3>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <h4 className="toolkit-title">My Toolkit</h4>
        <div className="toolkit">
          {tools.map((t) => (
            <span className="tool" key={t.name} style={{ "--c": t.color }}>
              {t.icon}
              {t.name}
            </span>
          ))}
        </div>

        <div className="about-actions">
          <a href="/resume.pdf" download className="resume-btn">
            Download Resume <FaArrowRight />
          </a>

          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="social-btn"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;