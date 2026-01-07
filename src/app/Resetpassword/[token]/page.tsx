"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { api } from "@/lib/api";

export default function ResetPasswordPage() {
  const { token } = useParams();
  const [password, setPassword] = useState("");

  const submit = async () => {
    await api.post(
      "/auth/reset-password",
      { password },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    alert("Password reset success");
  };

  return (
    <>
      <input type="password" onChange={e => setPassword(e.target.value)} />
      <button onClick={submit}>Reset</button>
    </>
  );
}
