import KeystaticApp from "./keystatic";

export const metadata = { title: "Admin — Disco Devli", robots: { index: false } };

export default function Layout() {
  return <div className="admin-keystatic"><KeystaticApp /></div>;
}
