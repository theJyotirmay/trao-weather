

import { AuthProvider } from "@/context/AuthContext";
import { Inter } from "next/font/google"; // Using a nice font
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "WeatherAI",
  description: "Intelligent weather analytics",
  icons: {
    icon: "/tw-logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
