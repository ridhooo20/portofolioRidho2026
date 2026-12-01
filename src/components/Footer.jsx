import { ArrowUpRight, Code2, Globe, Mail, MoveUpRight } from "lucide-react";

import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        {/* TOP LABEL */}
        <div className="footer-top">
          <span className="footer-label">04 / GET IN TOUCH</span>

          <span className="footer-availability">
            <span className="footer-status-dot"></span>
            OPEN TO OPPORTUNITIES
          </span>
        </div>

        {/* MAIN CONTACT */}
        <div className="footer-main">
          <div className="footer-heading">
            <span className="footer-eyebrow">
              LET'S CREATE SOMETHING MEANINGFUL.
            </span>

            <h2>
              HAVE A PROJECT
              <br />
              <span>IN MIND?</span>
            </h2>

            <p>
              I'm always open to new opportunities, collaborations, and
              interesting conversations. Let's connect and build something great
              together.
            </p>
          </div>

          {/* DECORATIVE ELEMENT */}
          <a
            href="mailto:ridhosnpmb@gmail.com"
            className="footer-visual"
            aria-label="Send me an email"
          >
            <div className="footer-orbit orbit-one"></div>
            <div className="footer-orbit orbit-two"></div>
            <div className="footer-orbit orbit-three"></div>

            <div className="footer-center">
              <ArrowUpRight size={42} strokeWidth={1.3} />
            </div>

            <span className="footer-visual-caption">
              CLICK TO START A CONVERSATION
            </span>
          </a>
        </div>

        {/* CONTACT LINKS */}
        <div className="footer-contact">
          <div className="footer-contact-heading">
            <span>FIND ME ON</span>
            <span>LET'S STAY CONNECTED</span>
          </div>

          <div className="footer-socials">
            {/* GITHUB */}
            <a
              href="https://github.com/ridhooo20"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
            >
              <span className="social-icon">
                <Code2 size={19} />
              </span>
              <span>GITHUB</span>
              <MoveUpRight size={15} />
            </a>

            {/* LINKEDIN */}
            <a
              href="https://www.linkedin.com/in/ridho-mulya-8137b13a3?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
            >
              <span className="social-icon">
                <Globe size={19} />
              </span>
              <span>LINKEDIN</span>
              <MoveUpRight size={15} />
            </a>

            {/* INSTAGRAM */}
            <a
              href="https://instagram.com/ridhomulya_"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
            >
              <span className="social-icon">
                <Globe size={19} />
              </span>
              <span>INSTAGRAM</span>
              <MoveUpRight size={15} />
            </a>

            {/* EMAIL */}
            <a
              href="mailto:ridhosnpmb@gmail.com"
              className="footer-social-link"
            >
              <span className="social-icon">
                <Mail size={19} />
              </span>
              <span>EMAIL</span>
              <MoveUpRight size={15} />
            </a>
          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <div className="footer-bottom">
          <a href="#home" className="footer-logo">
            Ridho<span>.</span>
          </a>

          <span className="footer-copyright">
            © {currentYear} RIDHO MULYA. ALL RIGHTS RESERVED.
          </span>

          <a href="#home" className="footer-back-top">
            BACK TO TOP
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
