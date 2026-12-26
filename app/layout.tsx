import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DeepGuard — AI Image Detection",
  description: "Detect What's Real. Uncover What's Artificial.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
