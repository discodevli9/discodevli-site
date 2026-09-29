import Nav from "@/components/Nav";
import SmoothScroll from "@/components/SmoothScroll";
import Curseur from "@/components/Curseur";
import Intro from "@/components/Intro";
import BouleAttrapable from "@/components/BouleAttrapable";
import LecteurMusique from "@/components/LecteurMusique";
import SortieSite from "@/components/SortieSite";

// Tout ce qui entoure le site public (pas la page /admin)
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden className="fond-reflets pointer-events-none fixed inset-0 -z-10" />
      <Intro />
      <BouleAttrapable />
      <LecteurMusique />
      <SortieSite />
      <SmoothScroll />
      <Curseur />
      <Nav />
      <main className="pt-20">{children}</main>
    </>
  );
}
