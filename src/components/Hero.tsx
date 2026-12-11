import { useState } from "react";
import { Github, Linkedin, Instagram, Twitter, Check, Copy } from "lucide-react";

const EMAIL = "pantaprannav59@gmail.com";

const socialLinks = [
  { Icon: Github, url: "https://github.com/PrannavP", label: "GitHub" },
  { Icon: Instagram, url: "https://instagram.com/pr4nnv.p", label: "Instagram" },
  { Icon: Linkedin, url: "https://www.linkedin.com/in/prannav-panta-143359193/", label: "LinkedIn" },
  { Icon: Twitter, url: "https://x.com/prannavlol", label: "Twitter" },
];

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section className="pt-10 pb-10 sm:pt-16 sm:pb-14" id="hero">
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
        Prannav Panta
      </h1>
      <p className="text-base text-neutral-500 dark:text-neutral-400 mt-1.5">
        Full Stack Developer · Building web applications and ERP systems.
      </p>

      <div className="flex flex-wrap items-center gap-4 mt-6">
        {socialLinks.map(({ Icon, url, label }) => (
          <a
            key={label}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-100 transition-colors duration-150"
            aria-label={label}
            title={label}
          >
            <Icon size={18} />
          </a>
        ))}

        <span className="hidden sm:inline-block h-3.5 w-px bg-neutral-200 dark:bg-neutral-800" aria-hidden="true" />

        <button
          type="button"
          onClick={handleCopyEmail}
          className={`inline-flex items-center gap-1.5 font-mono text-xs transition-colors duration-150 ${
            copied
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
          }`}
          aria-label="Copy email address"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? "Copied" : EMAIL}</span>
        </button>
      </div>
    </section>
  );
}
