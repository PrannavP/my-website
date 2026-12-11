import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NepaliThemeToggle } from "nepali-theme-toggle/react";
import "nepali-theme-toggle/styles.css";

const navItems = ["About", "Skills", "Experience", "Projects"];

const navLinkClass =
  "text-sm text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#fafafa]/85 dark:bg-[#0a0a0a]/85 backdrop-blur-md border-b border-neutral-200/70 dark:border-neutral-800/70">
      <nav className="max-w-2xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <a
          href="#hero"
          className="text-sm font-semibold tracking-tight text-neutral-900 hover:text-neutral-600 dark:text-neutral-100 dark:hover:text-neutral-300 transition-colors shrink-0"
        >
          Prannav Panta
        </a>

        <div className="flex items-center gap-3 sm:gap-6">
          <div className="hidden sm:flex items-center gap-6">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className={navLinkClass}>
                {item}
              </a>
            ))}
          </div>

          <NepaliThemeToggle
            attribute="class"
            variant="button"
            size="sm"
            transition="fade"
            className="text-neutral-600 dark:text-neutral-300 shrink-0"
          />

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="sm:hidden p-1 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="sm:hidden border-t border-neutral-200/70 dark:border-neutral-800/70 px-4 py-3 flex flex-col gap-3">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className={navLinkClass}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
