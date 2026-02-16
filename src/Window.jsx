import React, { useState } from "react";
import WindowTracker from "./WindowTracker";

const Window = () => {
  const [show, setShow] = useState(true);

  return (
    <div
      style={{
        margin: "1rem",
        gap: "1rem",
        display: "flex",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <button onClick={() => setShow((prev) => !prev)}>
        Toggle WindowTracker
      </button>
      {show && <WindowTracker />}
    </div>
  );
};

export default Window;
