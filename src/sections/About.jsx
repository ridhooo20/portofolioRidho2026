import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import "./About.css";
import profileImage from "../assets/images/profile.jpg";

function SplitText({ children, className = "" }) {
  return (
    <span className={`split-word ${className}`}>
      {Array.from(children).map((char, index) => (
        <span className="hover-letter" key={index}>
          {char}
        </span>
      ))}
    </span>
  );
}

function About() {
  const aboutRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.3,
      },
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`about ${isVisible ? "about-visible" : ""}`}
      id="about"
      ref={aboutRef}
    >
      <div className="about-container">
        <div className="about-layout">
          {/* PROFILE IMAGE */}
          <div className="about-visual">
            <div className="about-image-number">01</div>

            <div className="about-image-backdrop"></div>

            <div className="about-image-frame">
              <img
                src={profileImage}
                alt="Ridho Mulya"
                className="about-image"
              />
            </div>

            <div className="about-image-corner"></div>
          </div>

          {/* ABOUT TEXT */}
          <div className="about-content">
            <div className="about-heading">
              <span className="section-label">01 / WHO AM I</span>

              <h2>
                ABOUT
                <span> ME.</span>
              </h2>
            </div>

            <div className="about-description-wrapper">
              <p className="about-description">
                <SplitText>Hello!</SplitText> <SplitText>I'm</SplitText>{" "}
                <strong>
                  <SplitText>Ridho</SplitText> <SplitText>Mulya,</SplitText>
                </strong>{" "}
                <SplitText>Bug</SplitText> <SplitText>Hunter</SplitText>{" "}
                <SplitText>and</SplitText> <SplitText>Network</SplitText>{" "}
                <SplitText>Engineer</SplitText> <SplitText>studyng</SplitText>{" "}
                <SplitText>D3</SplitText> <SplitText>Computer</SplitText>{" "}
                <SplitText>Engineering</SplitText> <SplitText>at</SplitText>{" "}
                <SplitText>Universitas</SplitText>{" "}
                <SplitText>Sriwijaya.</SplitText>
              </p>

              <a href="#projects" className="about-link">
                <ArrowUpRight size={19} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
