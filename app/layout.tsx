import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discord Moderation AI — AI moderator that learns your community rules",
  description: "AI bot that learns from moderator actions to automatically handle common moderation tasks, escalating edge cases to human mods."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b93e7764-4221-40dd-bbd0-b4dbac040b87"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
