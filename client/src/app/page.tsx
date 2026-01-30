import Link from "next/link";
import { ArrowRight, LogIn } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen relative overflow-hidden bg-slate-950 text-white selection:bg-blue-500/30">

      {/* Dynamic Background Effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-blue-600/20 blur-[130px] animate-pulse delay-75" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-600/20 blur-[130px] animate-pulse" />
      <div className="absolute top-[40%] left-[40%] w-[300px] h-[300px] rounded-full bg-indigo-500/10 blur-[100px] animate-bounce-slow" />

      <main className="relative z-10 flex flex-col items-center justify-center w-full max-w-5xl mx-auto px-6 py-12 md:py-20 text-center">

        {/* Hero Section */}
        <div className="flex flex-col items-center mb-12 animate-fade-in-up">
          <div className="relative group mb-8">
            <div className="absolute inset-0 bg-blue-500/30 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative h-40 w-40 md:h-52 md:w-52 bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 flex items-center justify-center shadow-2xl transition-transform duration-500 hover:scale-105 hover:rotate-3">
              <img
                src="/tw-logo.png"
                alt="WeatherAI Logo"
                className="w-full h-full object-contain drop-shadow-xl"
              />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            <span className="bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent">
              Weather
            </span>
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              AI
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-slate-400 max-w-3xl leading-relaxed">
            Your personal AI weather expert.
            <br className="hidden md:block" />
            Accurate, real-time, and smarter than ever.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto animate-fade-in-up delay-100">
          <Link href="/login" className="group relative px-8 py-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/80 border border-white/10 backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:shadow-lg hover:shadow-blue-500/10 flex items-center justify-center gap-3 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-blue-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            <LogIn className="w-5 h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
            <span className="font-bold text-lg text-slate-200 group-hover:text-white">Login</span>
          </Link>

          <Link href="/register" className="group relative px-8 py-4 rounded-2xl bg-white text-slate-950 font-bold text-lg shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_-15px_rgba(255,255,255,0.4)] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3">
            <span>Get Started</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>



      </main>
    </div>
  );
}
