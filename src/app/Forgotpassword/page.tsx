"use client";

import { useState } from "react";
import { api } from "@/lib/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const submit = async () => {
    await api.post("/auth/forgot-password", { email });
    alert("Email sent");
  };

  return (
    <>
      <input onChange={e => setEmail(e.target.value)} />
      <button onClick={submit}>Send reset email</button>
    </>
  );
}
