import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NavBar } from "@/components/nav-bar";
import { DbProvider } from "@/components/providers/db-provider";
import { AuthProvider } from "@/lib/auth/auth-context";
import { AuthGuard } from "@/components/auth-guard";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SELF — Personal Expense Tracker",
  description: "A minimal, insight-driven personal expense tracker.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen pb-24`}
      >
        <DbProvider>
          <AuthProvider>
            <AuthGuard>
              <main className="mx-auto max-w-lg px-4 pt-8">
                {children}
              </main>
              <NavBar />
            </AuthGuard>
          </AuthProvider>
          <Toaster />
        </DbProvider>
      </body>

    </html>
  );
}



