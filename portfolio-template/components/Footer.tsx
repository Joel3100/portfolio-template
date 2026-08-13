import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-paper/10 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 font-mono text-xs uppercase tracking-widest text-paper/40 sm:flex-row">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p>{site.location}</p>
      </div>
    </footer>
  );
}
