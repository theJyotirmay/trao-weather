"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, LogOut, MessageSquare, Menu as MenuIcon, Sun, Moon } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { logout, user } = useAuth();
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);

    // Initial Theme Load
    useEffect(() => {
        const isDark = document.documentElement.classList.contains('dark');
        setIsDarkMode(isDark);
    }, []);

    const toggleTheme = () => {
        if (isDarkMode) {
            document.documentElement.classList.remove('dark');
            setIsDarkMode(false);
        } else {
            document.documentElement.classList.add('dark');
            setIsDarkMode(true);
        }
    };

    const navItems = [
        { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
        { icon: MessageSquare, label: "AI Advisor", href: "/dashboard/agent" },
    ];

    return (
        <ProtectedRoute>
            <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-500">
                {/* Mobile Header */}
                {/* Mobile Header */}
                <header className="md:hidden fixed top-0 w-full z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-slate-200 dark:border-white/10 px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="relative h-10 w-10 rounded-lg overflow-hidden">
                            <Image src="/tw-logo.png" alt="WeatherAI Logo" fill className="object-cover" />
                        </div>
                        <span className="font-bold text-lg">WeatherAI</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full bg-slate-100 dark:bg-slate-800" onClick={toggleTheme}>
                            {isDarkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-orange-500" />}
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                            <MenuIcon />
                        </Button>
                    </div>
                </header>

                {/* Sidebar (Desktop) / Drawer (Mobile) */}
                {/* Sidebar (Desktop) / Drawer (Mobile) */}
                <aside className={cn(
                    "fixed inset-y-0 left-0 z-40 w-64 border-r bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 transition-transform duration-300 ease-in-out md:translate-x-0 pt-20 md:pt-6 px-4 flex flex-col justify-between shadow-2xl md:shadow-none",
                    isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
                )}>
                    {/* Brand (Desktop) */}
                    <div className="hidden md:flex items-center gap-2 px-2 pb-8 pt-4">
                        <div className="relative h-12 w-12 rounded-xl overflow-hidden shadow-sm">
                            <Image src="/tw-logo.png" alt="WeatherAI Logo" fill className="object-cover" />
                        </div>
                        <span className="text-xl font-bold tracking-tight">WeatherAI</span>
                    </div>

                    <nav className="space-y-2 flex-1">
                        {navItems.map((item) => (
                            <Link key={item.href} href={item.href} onClick={() => setIsMobileMenuOpen(false)}>
                                <Button
                                    variant="ghost"
                                    className={cn(
                                        "w-full justify-start gap-3 rounded-xl",
                                        pathname === item.href
                                            ? "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 font-bold"
                                            : "hover:bg-slate-100 dark:hover:bg-slate-800"
                                    )}
                                >
                                    <item.icon size={20} />
                                    {item.label}
                                </Button>
                            </Link>
                        ))}
                    </nav>

                    <div className="space-y-4 pb-6">
                        {/* Theme Toggle */}
                        <div className="px-2">
                            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-100 dark:bg-slate-800">
                                <span className="text-sm font-medium ml-2">Dark Mode</span>
                                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-white dark:bg-slate-700 shadow-sm" onClick={toggleTheme}>
                                    {isDarkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-orange-500" />}
                                </Button>
                            </div>
                        </div>

                        {/* User Profile */}
                        <div className="border-t border-slate-200 dark:border-slate-800 pt-4 px-2">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 text-white flex items-center justify-center font-bold">
                                    {user?.name.charAt(0)}
                                </div>
                                <div className="">
                                    <p className="font-medium text-sm truncate w-32">{user?.name}</p>
                                    <p className="text-xs text-slate-500 truncate w-32">{user?.email}</p>
                                </div>
                            </div>
                            <Button variant="outline" className="w-full justify-start gap-3 border-slate-200 dark:border-slate-800 hover:bg-red-50 hover:text-red-500 hover:border-red-200" onClick={logout}>
                                <LogOut size={16} />
                                Logout
                            </Button>
                        </div>
                    </div>
                </aside>

                {/* Overlay for mobile */}
                {isMobileMenuOpen && (
                    <div
                        className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />
                )}

                {/* Main Content */}
                <main className="flex-1 md:ml-64 pt-20 md:pt-8 p-4 md:p-8 overflow-x-hidden w-full">
                    {children}
                </main>
            </div>
        </ProtectedRoute>
    );
}
