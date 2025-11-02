import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lovable - Build for the web 20x faster",
  description: "AI-powered web development platform. Chat with AI to build websites, apps, and prototypes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
