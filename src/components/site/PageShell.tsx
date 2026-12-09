import type { ReactNode } from "react";
import { AUDIT_URL, BRAND, PAGES } from "@/lib/site";
import { BrandLockup } from "./Logo";

// Shared header, breadcrumb, <main> and footer for the inner SEO pages.
export function PageShell({ current, children }: { current: string; children: ReactNode }) {
  return (
    <div className="min-h-screen text-foreground">
      <header className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 py-5">
        <a href="/" aria-label={BRAND + " home"}>
          <BrandLockup markClass="h-8" textClass="text-xl tracking-[0.2em]" />
        </a>
        <a href={AUDIT_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
          Get your free AI audit
        </a>
      </header>
      <nav aria-label="Breadcrumb" className="mx-auto max-w-4xl px-6 pt-4 text-sm">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <a className="underline" href="/">Home</a>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page">{current}</li>
        </ol>
      </nav>
      <main className="mx-auto max-w-4xl px-6 pb-16 pt-6">{children}</main>
      <footer className="mx-auto max-w-4xl border-t border-white/10 px-6 py-10 text-sm">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
          <a className="underline" href="/">Auredux AI business automation</a>
          {PAGES.map((p) => (
            <a key={p.path} className="underline" href={p.path}>{p.label}</a>
          ))}
        </nav>
        <p className="mt-6 text-foreground/70">© {new Date().getFullYear()} {BRAND}</p>
      </footer>
    </div>
  );
}
