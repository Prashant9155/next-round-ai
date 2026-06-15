"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import Button from "../ui/button";

import { useAppDispatch, useAppSelector } from "@/stores/hooks";
import { login, setLoading } from "@/stores/features/auth/auth-slice";
import { loginUser } from "@/services/auth-service";

const LoginForm = () => {
  const router = useRouter();

  const dispatch = useAppDispatch();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const { loading } = useAppSelector((state) => state.auth);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      dispatch(setLoading(true));

      const response = await loginUser({
        email,
        password,
      });

      dispatch(
        login({
          name: response.user.name,
          email: response.user.email,
        }),
      );

      router.push("/dashboard");
    } catch (error) {
      alert("Login failed");
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-5">
      {/* Email */}
      <div>
        <label className="mb-2 block text-sm text-slate-300">Email</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-blue-500"
        />
      </div>

      {/* Password */}
      <div>
        <label className="mb-2 block text-sm text-slate-300">Password</label>

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-blue-500"
        />
      </div>

      {/* Button */}
      <Button
        title={loading ? "Logging in..." : "Login"}
        className="mt-2 w-full"
        type="submit"
        disabled={loading}
      />

      {/* Footer */}
      <p className="text-center text-sm text-slate-400">
        Don&apos;t have an account?{" "}
        <span className="cursor-pointer text-blue-400 hover:text-blue-300">
          Sign Up
        </span>
      </p>
    </form>
  );
};

export default LoginForm;
