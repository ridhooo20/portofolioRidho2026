import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Award, ChevronDown, ExternalLink } from "lucide-react";

import "./Certificates.css";

import certificate1 from "../assets/images/apresiasi1.png";
import certificate2 from "../assets/images/apresiasi2.png";

const certificates = [
  {
    number: "01",
    title: "Certificate of Appreciation",
    issuer: "Politeknik Negeri Sriwijaya",
    date: "2026",
    category: "CYBER SECURITY",
    description:
      "Official recognition for contributions toward identifying and reporting cybersecurity vulnerabilities.",
    image: certificate1,
    link: "",
  },
  {
    number: "02",
    title: "Certificate of Appreciation",
    issuer: "Diskominfo Kabupaten Temanggung",
    date: "2026",
    category: "CYBER SECURITY",
    description:
      "Official recognition for contributions toward identifying and reporting cybersecurity vulnerabilities.",
    image: certificate2,
    link: "",
  },
];

function Certificates() {
  const sectionRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);
  const [activeCertificate, setActiveCertificate] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.12,
      },
    );

    const section = sectionRef.current;

    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const toggleCertificate = (number) => {
    setActiveCertificate((current) => (current === number ? null : number));
  };

  return (
    <section
      className={`certificates ${isVisible ? "certificates-visible" : ""}`}
      id="certificates"
      ref={sectionRef}
    >
      <div className="certificates-container">
        {/* HEADING */}
        <div className="certificates-heading certificate-reveal">
          <div className="certificates-heading-top">
            <span className="section-label">03 / LEARNING JOURNEY</span>

            <span className="archive-status">
              <span className="status-dot"></span>
              PERSONAL ARCHIVE
            </span>
          </div>

          <div className="certificates-title-row">
            <div>
              <h2>
                CERTIFI
                <span>CATES.</span>
              </h2>

              <p className="certificates-subtitle">
                A record of knowledge, skills, and
                <br />
                milestones collected along the way.
              </p>
            </div>

            <div className="archive-counter">
              <span className="counter-label">TOTAL RECORDS</span>

              <span className="counter-number">
                {String(certificates.length).padStart(2, "0")}
              </span>

              <span className="counter-caption">CERTIFICATES</span>
            </div>
          </div>
        </div>

        {/* ARCHIVE HEADER */}
        <div className="archive-header certificate-reveal">
          <span>NO.</span>
          <span>CLASSIFICATION / TITLE</span>
          <span>YEAR</span>
          <span>DETAIL</span>
        </div>

        {/* CERTIFICATE LIST */}
        <div className="certificates-list certificate-reveal">
          {certificates.map((certificate, index) => {
            const isActive = activeCertificate === certificate.number;

            return (
              <article
                className={`certificate-item certificate-reveal ${
                  isActive ? "certificate-active" : ""
                }`}
                key={certificate.number}
                style={{ "--item-index": index }}
              >
                {/* CLICKABLE ROW */}
                <button
                  type="button"
                  className="certificate-trigger"
                  onClick={() => toggleCertificate(certificate.number)}
                  aria-expanded={isActive}
                >
                  <span className="certificate-number">
                    {certificate.number}
                  </span>

                  <span className="certificate-main">
                    <span className="certificate-category">
                      {certificate.category}
                    </span>

                    <span className="certificate-title">
                      {certificate.title}
                    </span>
                  </span>

                  <span className="certificate-year">{certificate.date}</span>

                  <span className="certificate-toggle">
                    <ChevronDown size={20} strokeWidth={1.5} />
                  </span>
                </button>

                {/* EXPANDED CONTENT */}
                <div
                  className={`certificate-expand ${
                    isActive ? "expand-open" : ""
                  }`}
                >
                  <div className="certificate-expand-inner">
                    <div className="certificate-expanded-content">
                      {/* IMAGE PREVIEW */}
                      <div className="certificate-preview">
                        {certificate.image ? (
                          <img
                            src={certificate.image}
                            alt={`${certificate.title} certificate`}
                          />
                        ) : (
                          <div className="certificate-placeholder">
                            <Award size={42} strokeWidth={1} />

                            <span>CERTIFICATE PREVIEW</span>

                            <small>IMAGE WILL BE ADDED</small>
                          </div>
                        )}

                        <span className="preview-label">
                          DOCUMENT / {certificate.number}
                        </span>
                      </div>

                      {/* DETAILS */}
                      <div className="certificate-expanded-info">
                        <div className="expanded-topline">
                          <span>ARCHIVE RECORD</span>
                          <span>NO. {certificate.number}</span>
                        </div>

                        <span className="expanded-category">
                          {certificate.category}
                        </span>

                        <h3>{certificate.title}</h3>

                        <p className="certificate-description">
                          {certificate.description}
                        </p>

                        <div className="certificate-metadata">
                          <div>
                            <span>ISSUED BY</span>
                            <strong>{certificate.issuer}</strong>
                          </div>

                          <div>
                            <span>YEAR OBTAINED</span>
                            <strong>{certificate.date}</strong>
                          </div>
                        </div>

                        {certificate.link && (
                          <a
                            href={certificate.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="certificate-view-link"
                          >
                            VIEW CERTIFICATE
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* VIEW ALL CERTIFICATES */}
        <a
          href="https://drive.google.com/drive/folders/1nSr0xoXnbxrybu2drStFYyrr_rMTloJ0?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="all-certificates-link certificate-reveal"
        >
          <span className="all-certificates-icon">
            <Award size={19} strokeWidth={1.6} />
          </span>

          <span className="all-certificates-text">
            <strong>VIEW ALL CERTIFICATES</strong>
            <small>Explore the complete certificate collection</small>
          </span>

          <span className="all-certificates-arrow">
            <ArrowUpRight size={20} />
          </span>
        </a>

        {/* FOOTER */}
        <div className="certificates-bottom certificate-reveal">
          <span>ALWAYS LEARNING. ALWAYS GROWING.</span>

          <span>
            RIDHO MULYA <ArrowUpRight size={13} />
          </span>
        </div>
      </div>
    </section>
  );
}

export default Certificates;
