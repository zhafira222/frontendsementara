"use client";

import { api } from "@/lib/api";

export default function UploadProfileImage() {
  const upload = async (e: any) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("file", file);

    await api.put("/profile/image", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    alert("Image updated");
  };

  return <input type="file" onChange={upload} />;
}
