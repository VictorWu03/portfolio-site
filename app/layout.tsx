import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Victor Wu | Software Engineer",
  description: "Computer Science student at University of Waterloo & Software Engineer at Versa Networks. Building scalable front-end infrastructure and innovative developer tools.",
  keywords: ["Victor Wu", "Software Engineer", "University of Waterloo", "Computer Science", "React", "TypeScript", "Frontend", "Developer", "SF", "Bay Area", "California", "AI", "ML"],
  authors: [{ name: "Victor Wu" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
