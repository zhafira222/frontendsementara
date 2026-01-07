"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function SignupForm() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [referralCode, setReferralCode] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/auth/register", {
        name: fullName,
        email,
        password,
        phone_number: phone,
        referral_code: referralCode || undefined,
      });

      router.push("/login");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Register failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Account</CardTitle>
        <CardDescription>
          Register to attend events
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit}>
          {error && (
            <p className="text-sm text-red-500 mb-4">{error}</p>
          )}

          <FieldGroup>
            <Field>
              <FieldLabel>Full Name</FieldLabel>
              <Input value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </Field>

            <Field>
              <FieldLabel>Email</FieldLabel>
              <Input value={email} onChange={(e) => setEmail(e.target.value)} />
            </Field>

            <Field>
              <FieldLabel>Password</FieldLabel>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </Field>

            <Field>
              <FieldLabel>Phone Number</FieldLabel>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
            </Field>

            <Field>
              <FieldLabel>Referral Code</FieldLabel>
              <Input value={referralCode} onChange={(e) => setReferralCode(e.target.value)} />
            </Field>

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Registering..." : "Sign Up"}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
