import { useState } from "react";
import InputField from "./InputField";

export default function Register() {
  const [form, setForm] = useState({ email: "", password: "", confirm: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setMessage("Passwords do not match");
    } else {
      setMessage("Registered successfully");
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-20 p-6 border rounded">
      <h2 className="text-2xl mb-4">Register</h2>
      <form onSubmit={handleSubmit}>
        <InputField label="Email" type="email" name="email" value={form.email} onChange={handleChange} />
        <InputField label="Password" type="password" name="password" value={form.password} onChange={handleChange} />
        <InputField label="Confirm Password" type="password" name="confirm" value={form.confirm} onChange={handleChange} />
        <button className="bg-green-500 text-white px-4 py-2 rounded" type="submit">Register</button>
      </form>
      {message && <p className="mt-4">{message}</p>}
    </div>
  );
}
