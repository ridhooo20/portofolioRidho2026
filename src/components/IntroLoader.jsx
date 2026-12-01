import { useEffect, useState } from "react";
import "./IntroLoader.css";

function IntroLoader() {
  const [visible, setVisible] = useState(() => {
    return !sessionStorage.getItem("portfolio-intro-seen");
  });

  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!visible) return;

    sessionStorage.setItem("portfolio-intro-seen", "true");

    const startLeaving = setTimeout(() => {
      setLeaving(true);
    }, 4800);

    const finish = setTimeout(() => {
      setVisible(false);
    }, 5900);

    return () => {
      clearTimeout(startLeaving);
      clearTimeout(finish);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className={`intro-loader ${leaving ? "intro-leaving" : ""}`}>
      <div className="intro-particles"></div>

      <div className="intro-content">
        <p className="intro-line intro-line-first">
          <span>"make your way</span>
        </p>

        <p className="intro-line intro-line-second">
          <span>and feel every moment."</span>
        </p>
      </div>
    </div>
  );
}

export default IntroLoader;
