"use client";

import { useState } from "react";

export default function LeadForm() {
  const [email, setEmail] = useState("");

  const handleSubmit = async () => {
    await fetch("/api/lead", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
    alert("Submitted");
  };

  return (
    <div className="p-6 text-center">
      <input
        className="border p-2 mr-2"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2"
      >
        Submit
      </button>
    </div>
  );
}