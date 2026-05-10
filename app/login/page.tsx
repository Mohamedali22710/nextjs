"use client"
import { signIn } from "next-auth/react";
import React from "react";

export default function LoginPage() {
  return (
    <div>
      <h1>Login Page</h1>
      <button
        className="w-100 bg-green-400 text-white p-3 rounded-lg"
        onClick={() => signIn("google", { redirectTo: "/" })}
      >
        SignIn With Google
      </button>
    </div>
  );
}