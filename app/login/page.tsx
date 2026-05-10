"use client"
import { signIn } from "next-auth/react";
import Image from "next/image";
import React from "react";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center relative overflow-hidden">
      
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px]"></div>

      <div className="relative z-10 w-full max-w-md p-8">
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-10 shadow-2xl">
          
          {/* Logo & Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-6 shadow-lg shadow-blue-500/20 rotate-3 group-hover:rotate-0 transition-transform">
              <span className="text-white text-3xl font-black">A</span>
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Welcome Back</h1>
            <p className="text-slate-400 mt-3 text-sm">
              Log in to access your ArchiMind dashboard
            </p>
          </div>

          {/* Login Button */}
          <button
            onClick={() => signIn("google", { redirectTo: "/" })}
            className="group relative w-full flex items-center justify-center gap-4 bg-white hover:bg-slate-100 text-slate-950 font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:-translate-y-1 active:scale-[0.98] shadow-xl shadow-white/5"
          >
            {/* Google Icon SVG */}
            <svg className="w-6 h-6" viewBox="0 0 48 48">
              <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.64 4.657-6.062 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 3.66 29.261 2 24 2C11.85 2 2 11.85 2 24s9.85 22 22 22c11.045 0 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
              <path fill="#FF3D00" d="m6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 3.66 29.261 2 24 2c-7.539 0-14.194 3.791-18.156 9.563z" />
              <path fill="#4CAF50" d="M24 46c6.237 0 11.739-2.585 15.655-6.756l-6.416-5.419C30.651 35.815 27.502 37 24 37c-5.553 0-10.256-3.39-12.185-8.193l-6.666 5.163C8.971 39.878 15.832 46 24 46z" />
              <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002l6.416 5.419C38.983 43.285 44 37.213 44 24c0-1.341-.138-2.65-.389-3.917z" />
            </svg>
            Continue with Google
          </button>

          {/* Footer Info */}
          <div className="mt-10 pt-8 border-t border-slate-800 text-center">
            <p className="text-slate-500 text-xs leading-relaxed">
              By clicking Continue with Google, you agree to our <br />
              <span className="text-slate-400 hover:text-blue-400 cursor-pointer transition-colors">Terms of Service</span> and <span className="text-slate-400 hover:text-blue-400 cursor-pointer transition-colors">Privacy Policy</span>.
            </p>
          </div>
        </div>

        {/* Brand Name Footer */}
        <p className="text-center text-slate-600 text-sm mt-8">
          &copy; 2026 ArchiMind AI. Built with  by Mohamed Ali
        </p>
      </div>
    </div>
  );
}