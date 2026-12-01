import { useState, useEffect } from "react";
import cvRidhoMulya from "../assets/pdf/CV_RIDHO.pdf";
import { MousePointer2, PenLine, Code2, ArrowUpRight } from "lucide-react";
import "./Hero.css";

const roles = ["Cyber Security", "Network Engineer", "Bug Hunter"];

function TypingText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    let speed = deleting ? 45 : 100;

    if (!deleting && text === currentRole) {
      speed = 1500;
    }

    if (deleting && text === "") {
      speed = 400;
    }

    const timer = setTimeout(() => {
      if (!deleting && text === currentRole) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setText(
          deleting
            ? currentRole.substring(0, text.length - 1)
            : currentRole.substring(0, text.length + 1),
        );
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex]);

  return (
    <span className="typing-text">
      {text}
      <span className="typing-cursor">|</span>
    </span>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      {/* Background Decorations */}
      <div className="hero-circle hero-circle-one"></div>
      <div className="hero-circle hero-circle-two"></div>
      <div className="hero-frame"></div>

      {/* Decorative Stars */}
      <div className="hero-star hero-star-blue"></div>
      <div className="hero-star hero-star-purple"></div>

      {/* Main Content */}
      <div className="hero-content">
        {/* Intro */}
        <p className="hero-intro">
          / Hello And Welcome To My <span>—</span>
        </p>

        {/* Main Typography */}
        <div className="hero-title">
          <h1 className="hero-title-black">PORT</h1>

          <h1 className="hero-title-gradient">
            FOLIO<span>.</span>
          </h1>
        </div>

        {/* Cursor Decoration */}
        <div className="hero-cursor">
          <MousePointer2 size={65} fill="#111111" strokeWidth={2} />
        </div>

        {/* Profession Badge */}
        <div className="hero-role">
          <Code2 size={23} />

          <TypingText />

          <PenLine size={20} className="hero-role-icon" />
        </div>

        {/* Selected Projects */}
        <a
          href={cvRidhoMulya}
          download="CV_RIDHO.pdf"
          className="hero-selected"
        >
          <span>Download CV</span>

          <ArrowUpRight size={17} className="selected-arrow" />
        </a>

        {/* Experience */}
        <div className="hero-experience">
          <p>Ravnx Hex</p>
          <h3>PORTFOLIO 2026</h3>
        </div>

        {/* Scroll Indicator */}
        <div className="hero-scroll">
          <span>SCROLL TO EXPLORE</span>
          <div className="scroll-line"></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
