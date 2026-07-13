import { Container } from "./ui/Container";
import { siteConfig, socialLinks } from "@/lib/data";
import { Linkedin, Github, Mail } from "lucide-react";

const icons = { linkedin: Linkedin, github: Github, mail: Mail } as const;

export function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10">
      <Container className="flex flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} {siteConfig.name}. Built with care.
        </p>
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => {
            const Icon = icons[link.icon as keyof typeof icons] ?? Mail;
            return (
              <a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-slate-300 hover:text-ink"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </Container>
    </footer>
  );
}
