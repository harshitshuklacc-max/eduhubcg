"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { getLogoUrl } from "@/lib/cloudinary-assets";

export default function AdminLoginPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username: form.get("username"), password: form.get("password") }) });
    setLoading(false);
    if (res.ok) router.push("/admin");
    else setError("Invalid username or password");
  }

  return (
    <div className="min-h-screen gradient-sky flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <Image src={getLogoUrl()} alt="Logo" width={72} height={72} className="mx-auto rounded-full bg-sky-50 p-2 mb-4" unoptimized />
          <h1 className="text-2xl font-bold text-sky-900 dark:text-white">Admin Login</h1>
          <p className="text-sky-600 text-sm">Education Hub Chhattisgarh</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><Label>Username</Label><Input name="username" required defaultValue="" /></div>
          <div><Label>Password</Label><Input name="password" type="password" required /></div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <Button type="submit" disabled={loading} className="w-full">{loading ? "Signing in..." : "Sign In"}</Button>
        </form>
      </div>
    </div>
  );
}
