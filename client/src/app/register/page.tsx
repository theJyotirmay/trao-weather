"use client";

import { useForm } from "react-hook-form";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import Link from "next/link";
import { AlertCircle, Eye, EyeOff } from "lucide-react";

export default function RegisterPage() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { login } = useAuth();
    const [serverError, setServerError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const onSubmit = async (data: any) => {
        setLoading(true);
        setServerError("");
        try {
            const res = await api.post("/auth/register", data);
            login(res.data);
        } catch (error: any) {
            setServerError(error.response?.data?.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen relative overflow-hidden bg-slate-50 dark:bg-black transition-colors duration-500">
            {/* Background Effects */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-500/20 blur-[120px] pointer-events-none mix-blend-multiply dark:mix-blend-screen animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-purple-500/20 blur-[120px] pointer-events-none mix-blend-multiply dark:mix-blend-screen" />

            <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto p-6 z-10">

                {/* Brand */}
                <div className="mb-8 text-center flex flex-col items-center">
                    <div className="h-24 w-24 rounded-2xl flex items-center justify-center mb-4 shadow-xl overflow-hidden">
                        <img src="/tw-logo.png" alt="WeatherAI Logo" className="w-full h-full object-contain" />
                    </div>
                    <h1 className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">WeatherAI</h1>
                    <p className="text-slate-500 dark:text-slate-400">Join the future of weather</p>
                </div>

                <div className="w-full glass-card p-8 rounded-3xl border border-white/20 dark:border-white/10 shadow-2xl backdrop-blur-3xl">
                    <div className="mb-6">
                        <h2 className="text-xl font-bold text-center text-slate-800 dark:text-white">Create Account</h2>
                        <p className="text-sm text-center text-slate-500 dark:text-slate-400">Start tracking weather smarter</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        {serverError && (
                            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm flex items-center gap-2">
                                <AlertCircle size={16} />
                                {serverError}
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Full Name</label>
                            <Input
                                {...register("name", { required: "Name is required" })}
                                placeholder="John Doe"
                                className="h-12 rounded-xl bg-white/50 dark:bg-black/20 border-slate-200 dark:border-white/10 focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                            />
                            {errors.name && <p className="text-xs text-red-500 font-medium">{errors.name.message as string}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Email</label>
                            <Input
                                {...register("email", { required: "Email is required" })}
                                placeholder="name@example.com"
                                type="email"
                                className="h-12 rounded-xl bg-white/50 dark:bg-black/20 border-slate-200 dark:border-white/10 focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                            />
                            {errors.email && <p className="text-xs text-red-500 font-medium">{errors.email.message as string}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Password</label>
                            <div className="relative">
                                <Input
                                    {...register("password", {
                                        required: "Password is required",
                                        minLength: { value: 6, message: "Password must be at least 6 characters" }
                                    })}
                                    type={showPassword ? "text" : "password"}
                                    className="h-12 rounded-xl bg-white/50 dark:bg-black/20 border-slate-200 dark:border-white/10 focus:ring-2 focus:ring-blue-500 transition-all font-medium pr-10"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                            {errors.password && <p className="text-xs text-red-500 font-medium">{errors.password.message as string}</p>}
                        </div>

                        <Button
                            type="submit"
                            className="w-full h-12 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold hover:opacity-90 transition-opacity shadow-lg mt-2"
                            disabled={loading}
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Creating Account...
                                </span>
                            ) : "Register"}
                        </Button>

                        <div className="text-center pt-2">
                            <p className="text-sm text-slate-500">
                                Already have an account?{" "}
                                <Link href="/login" className="text-slate-900 dark:text-white font-bold hover:underline">
                                    Sign in
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
