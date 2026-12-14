import { PROFILE } from "@/data/portfolio";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-navy-950 py-7">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center text-xs text-slate-500 sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <p>
          &copy; {currentYear} {PROFILE.name}. Hak cipta dilindungi.
        </p>
        <p>Dibangun dengan Next.js, TypeScript &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}
