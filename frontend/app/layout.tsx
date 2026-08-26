import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Sidebar } from "@/components/layout/Sidebar";
import dynamic from "next/dynamic";
import "@/styles/globals.css";

const ChatWidget = dynamic(
  () => import("@/components/chatbot/ChatWidget").then((m) => m.ChatWidget),
  { ssr: false }
);

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Walid Khan | AI Engineer — LLM, RAG & Backend Developer",
  description:
    "AI Engineer with 1+ year of experience architecting advanced RAG applications and agentic AI workflows. Python, FastAPI, LangChain, LangGraph, Qdrant, FAISS.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased font-sans">
        <Sidebar />
        <main id="content" className="lg:pl-[280px] px-6 md:px-12 lg:px-16 max-w-[1200px] mx-auto lg:mx-0">
          {children}
          <footer className="py-8 text-center text-xs font-mono text-slate-body/70">
            <p>
              Designed & built by Walid Khan · Next.js · FastAPI · Corrective
              RAG
            </p>
          </footer>
        </main>
        <ChatWidget />
      </body>
    </html>
  );
}
