import React, { useEffect, useState } from "react";

const WindowTracker = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  useEffect(() => {
    const watchWindowWidth = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener("resize", watchWindowWidth);
    return () => {
      window.removeEventListener("resize", watchWindowWidth);
    };
  }, []);
  return (
    <div>
      <h1>{`WindowTracker: ${windowWidth}`}</h1>
    </div>
  );
};

export default WindowTracker;
