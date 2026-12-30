import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ToastProvider } from "@/components/ToastProvider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Surajit Mondal — Full-Stack Web Developer",
  description:
    "Portfolio of Surajit Mondal, Full-Stack Web Developer, MCA Student at Adamas University, and GenAI & Real-Time Systems Builder skilled in Next.js, TypeScript, React, Node.js, and Socket.io.",
  openGraph: {
    title: "Surajit Mondal — Full-Stack Web Developer",
    description:
      "Building end-to-end web applications, integrating payment and logistics APIs, and engineering scalable full-stack architectures.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#070913] text-[#94A3B8] antialiased selection:bg-[#38BDF8]/25 selection:text-[#F8FAFC]">
        <MotionConfig reducedMotion="user">
          <ToastProvider>
            <SmoothScroll>{children}</SmoothScroll>
          </ToastProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
