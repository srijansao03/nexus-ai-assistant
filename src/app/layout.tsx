import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NEXUS AI Assistant",
  description: "Your personal JARVIS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#0a0a0f] text-white antialiased selection:bg-indigo-500/30 min-h-screen`}>
        {/* Title bar drag region for Electron */}
        <div className="h-8 w-full app-region-drag fixed top-0 left-0 z-50 flex items-center justify-center pointer-events-none">
          <span className="text-xs text-white/30 font-medium tracking-widest mt-1">NEXUS</span>
        </div>
        
        <main className="pt-8 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
