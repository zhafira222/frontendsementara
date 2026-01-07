"use client";

import { useState } from "react";
import { api } from "@/lib/api";

export default function EditProfileForm({ user }: { user: any }) {
  const [fullName, setFullName] = useState(user.full_name);
  const [phone, setPhone] = useState(user.phone_number);

  const submit = async () => {
    await api.put("/profile", {
      full_name: fullName,
      phone_number: phone,
    });
    alert("Profile updated");
  };

  return (
    <div className="space-y-2">
      <input value={fullName} onChange={e => setFullName(e.target.value)} />
      <input value={phone} onChange={e => setPhone(e.target.value)} />
      <button onClick={submit}>Save</button>
    </div>
  );
}
