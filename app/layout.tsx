import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NavBar } from "./components/NavBar";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextBites — good food, made easy",
  description: "Find your next favorite with fresh, feel-good recipes for every day.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        {children}
      </body>
    </html>
  );
}
