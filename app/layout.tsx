import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import SmoothScroll from "@/components/SmoothScroll";
import Curseur from "@/components/Curseur";
import Intro from "@/components/Intro";
import BouleAttrapable from "@/components/BouleAttrapable";
import LecteurMusique from "@/components/LecteurMusique";
import SortieSite from "@/components/SortieSite";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Disco Devli — Animateur & cast Overwatch",
  description: "Animation sur scène, cast physique de tournois Overwatch, salons, séminaires et stands.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${anton.variable} ${inter.variable}`}>
      <body>
        <div aria-hidden className="fond-reflets pointer-events-none fixed inset-0 -z-10" />
        <Intro />
        <BouleAttrapable />
        <LecteurMusique />
        <SortieSite />
        <SmoothScroll />
        <Curseur />
        <Nav />
        <main className="pt-20">{children}</main>
      </body>
    </html>
  );
}
