export function Footer() {
  return (
    <footer className="border-t border-rule py-8">
      <div className="flex flex-col gap-3 font-mono text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Daniel Alejandro Rosero Ortiz</p>
        <div className="flex gap-5">
          <a
            href="https://github.com/danielalejandrorosero"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-block rounded-sm outline-none transition-[color,transform] duration-150 hover:text-signal focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink active:scale-[0.96]"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/daniel-alejandro-rosero-ortiz-8894163a9/"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-block rounded-sm outline-none transition-[color,transform] duration-150 hover:text-signal focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink active:scale-[0.96]"
          >
            LinkedIn
          </a>
          <a
            href="mailto:danielalejandroroseroortiz80@gmail.com"
            className="inline-block rounded-sm outline-none transition-[color,transform] duration-150 hover:text-signal focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink active:scale-[0.96]"
          >
            danielalejandroroseroortiz80@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
