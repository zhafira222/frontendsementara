"use client";

import { useState } from "react";
import { api } from "@/lib/api";

export default function ChangePasswordPage() {
  const [oldPassword, setOld] = useState("");
  const [newPassword, setNew] = useState("");

  const submit = async () => {
    await api.put("/profile/change-password", {
      oldPassword,
      newPassword,
    });
    alert("Password changed");
  };

  return (
    <>
      <input type="password" placeholder="Old password" onChange={e => setOld(e.target.value)} />
      <input type="password" placeholder="New password" onChange={e => setNew(e.target.value)} />
      <button onClick={submit}>Change</button>
    </>
  );
}
