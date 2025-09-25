import './App.css';

import { useState } from "react";
import ControlledForm from "../components/controlledForm";
import UncontrolledForm from "../components/uncontrolledForm";
import HandlingInput from "../components/handlingInput";
import FormValidation from "../components/formValidation";

export default function App() {
  const [active, setActive] = useState<string>("");

  const renderComponent = () => {
    switch (active) {
      case "controlled":
        return <ControlledForm />;
      case "uncontrolled":
        return <UncontrolledForm />;
      case "handlingInput":
        return <HandlingInput />;
      case "validation":
        return <FormValidation />;
      default:
        return <p>Select a form example 👆</p>;
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h1>React Forms Playground</h1>

      <div style={{ marginBottom: "1rem" }}>
        <button onClick={() => setActive("controlled")}>Controlled Form</button>
        <button onClick={() => setActive("uncontrolled")}>Uncontrolled Form</button>
        <button onClick={() => setActive("handlingInput")}>Handling Input</button>
        <button onClick={() => setActive("validation")}>Form Validation</button>
      </div>

      <div style={{ border: "1px solid #ccc", padding: "1rem", borderRadius: "8px" }}>
        {renderComponent()}
      </div>
    </div>
  );
}

