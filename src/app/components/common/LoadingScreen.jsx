import { useState, useEffect } from "react";

function LoadingScreen() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`loading-screen ${hidden ? "hidden" : ""}`}
      aria-hidden={hidden}
    >
      <div className="loading-logo">Muhammad Afzaal</div>
      <div className="loading-bar">
        <div className="loading-bar-fill" />
      </div>
    </div>
  );
}

export default LoadingScreen;
