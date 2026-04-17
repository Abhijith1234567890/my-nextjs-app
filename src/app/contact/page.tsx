"use client";

import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setError("All fields are required!");
      setSuccess("");
      return;
    }

    if (!form.email.includes("@")) {
      setError("Enter a valid email!");
      setSuccess("");
      return;
    }

    console.log(form);

    setSuccess("Message sent successfully");
    setError("");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="max-w-md mx-auto bg-gray-900 text-white p-6 shadow-lg rounded-lg">
      <h1 className="text-2xl font-bold mb-4 text-blue-400">Contact Us</h1>

      {/* Messages */}
      {error && <p className="text-red-400 mb-2">{error}</p>}
      {success && <p className="text-green-400 mb-2">{success}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          className="w-full p-2 border border-gray-700 bg-gray-800 text-white mb-3 rounded focus:outline"
          value={form.name}
          onChange={(e) => {
            setForm({ ...form, name: e.target.value });
          }}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border border-gray-700 bg-gray-800 text-white mb-3 rounded focus:outline"
          value={form.email}
          onChange={(e) => {
            setForm({ ...form, email: e.target.value });
          }}
        />

        <textarea
          placeholder="Message"
          className="w-full p-2 border border-gray-700 bg-gray-800 text-white mb-3 rounded focus:outline"
          value={form.message}
          onChange={(e) => {
            setForm({ ...form, message: e.target.value });
          }}
        />

        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 transition text-white px-4 py-2 rounded w-full"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
