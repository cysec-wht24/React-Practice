import './App.css';

import React, { useEffect, useState } from "react";

function WindowResizeTracker() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);

    // ✅ Add event listener when component mounts
    window.addEventListener("resize", handleResize);

    // 🧹 Cleanup: Remove listener when component unmounts
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []); // Empty array → run only on mount/unmount

  return <p>Window width: {width}px</p>;
}

export default WindowResizeTracker;

