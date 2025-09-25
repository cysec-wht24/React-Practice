// App.jsx
import React, { useState } from "react";
import Parent from "./components/Parent";
export default function App() {
  const [theme, setTheme] = useState("light");
  return (
    <div>
      {/* Must pass theme & setTheme at the top */}
      <Parent theme={theme} setTheme={setTheme} />
    </div>
  );
}

// components/Parent.jsx
import React from "react";
import Child from "./Child";
export default function Parent({ theme, setTheme }) {
  // Parent doesn't care about theme, but still must pass it down
  return <Child theme={theme} setTheme={setTheme} />;
}

// components/Child.jsx
import React from "react";
import GrandChild from "./GrandChild";
export default function Child({ theme, setTheme }) {
  // Child also just forwards props
  return <GrandChild theme={theme} setTheme={setTheme} />;
}

// components/GrandChild.jsx
import React from "react";

export default function GrandChild({ theme, setTheme }) {
  return (
    <div
      style={{
        background: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "#000" : "#fff",
        padding: "1em",
      }}
    >
      <p>Current Theme: {theme}</p>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme
      </button>
    </div>
  );
}

