import { useState } from "react";

export default function MultiInputForm() {
  const [formData, setFormData] = useState({ username: "", email: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form>
      <input name="username" value={formData.username} onChange={handleChange} />
      <input name="email" value={formData.email} onChange={handleChange} />
      <p>{JSON.stringify(formData)}</p>
    </form>
  );
}
