import Link from "next/link";
export default function Navigation({ current }: { current?: "projects" | "experience" }) {
  return (
    <nav aria-label="Main">
      {current ? <Link href="/">Home</Link> : <button type="button" aria-current="page">Home</button>}
      <a href="/projects" aria-current={current === "projects" ? "page" : undefined}>Projects</a>
      <a href="/experience" aria-current={current === "experience" ? "page" : undefined}>Experience</a>
    </nav>
  );
}
