"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import EditProfileForm from "@/components/profile/EditProfileForm";
import UploadProfileImage from "@/components/profile/UploadProfileImage";
import ChangePasswordForm from "@/components/profile/ChangePasswordForm";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    api.get("/profile")
      .then((res: any) => setUser(res.data.data))
      .catch(() => alert("Unauthorized"));
  }, []);

//   if (!user) return <p>Loading...</p>;

  return (
    <div className="max-w-md mx-auto space-y-6">
      <h1 className="text-xl font-bold">My Profile</h1>

      {/* Profile Image */}
      <img
        src={user.profile_image || "/placeholder.png"}
        className="w-24 h-24 rounded-full"
        alt="Profile"
      />
      <UploadProfileImage />

      {/* Profile Info */}
      <p><b>Name:</b> {user.full_name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Phone:</b> {user.phone_number}</p>

      {/* Edit Profile */}
      <EditProfileForm user={user} />

      {/* Change Password */}
      <ChangePasswordForm />
    </div>
  );
}
