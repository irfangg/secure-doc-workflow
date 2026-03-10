import { useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";

interface Step {
  role: string;
  order: number;
    name?: string; // optional, for better UI display
}

export default function CreateTemplate() {
  const [name, setName] = useState("");
  const [steps, setSteps] = useState<Step[]>([{ role: "STAFF", order: 1 }]);

  const addStep = () => {
    setSteps([...steps, { role: "", order: steps.length + 1 }]);
  };

  const removeStep = (index: number) => {
    const newSteps = steps.filter((_, i) => i !== index);
    setSteps(newSteps);
  };

  const updateStep = (index: number, field: string, value: any) => {
    const newSteps = [...steps];
    (newSteps[index] as any)[field] = value;
    setSteps(newSteps);
  };

  const saveTemplate = async () => {
    try {
    const stepsPayload = steps.map((s, index) => {
      if (!s.role) throw new Error(`Step ${index + 1} role is required`);
      return {
        stepNumber: index + 1,
        role: s.role.toUpperCase(),
        name: s.name || `Step ${index + 1}`,
      };
    });
      await api.post("/templates", {
        name,
        documentType: "GENERAL", // optional, depends on your schema
        steps: stepsPayload,
      });

      alert("Template created!");

      setName("");
      setSteps([{ role: "", order: 1 }]);
    } catch (error) {
      console.error(error);
      alert("Failed to create template");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <Navbar />
      <h2>Create Workflow Template</h2>

      <div>
        <label>Template Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <h3>Steps</h3>

      {steps.map((step, index) => (
        <div key={index} style={{ marginBottom: "10px" }}>
          {/* <input
            placeholder="Role"
            value={step.role}
            onChange={(e) => updateStep(index, "role", e.target.value)}
          />

          <input
            type="number"
            value={step.order}
            onChange={(e) => updateStep(index, "order", Number(e.target.value))}
          /> */}
          <select
            value={step.role}
            onChange={(e) => updateStep(index, "role", e.target.value)}
          >
            <option value="STAFF">Staff</option>
            <option value="HOD">HOD</option>
            <option value="ADMIN">Admin</option>
          </select>
          <input
            placeholder="Step Name"
            value={step.name}
            onChange={(e) => updateStep(index, "name", e.target.value)}
          />

          <button onClick={() => removeStep(index)}>Remove</button>
        </div>
      ))}

      <button onClick={addStep}>Add Step</button>

      <br />
      <br />

      <button onClick={saveTemplate}>Save Template</button>
    </div>
  );
}
