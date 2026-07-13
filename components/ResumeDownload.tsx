import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { FadeIn } from "./ui/FadeIn";
import { FileDown, Eye } from "lucide-react";
import { siteConfig } from "@/lib/data";

export function ResumeDownload() {
  return (
    <section id="resume" className="py-20 md:py-24">
      <Container>
        <FadeIn className="flex flex-col items-center justify-between gap-8 rounded-3xl border border-slate-200 bg-ink px-8 py-12 text-center md:flex-row md:px-14 md:text-left">
          <div>
            <h3 className="text-display-sm text-white balance">
              Want the full picture in one document?
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
              A one-page resume covering nine years of AI and fintech product
              leadership — roles, outcomes, and quantified impact.
            </p>
          </div>
          <div className="flex flex-none flex-wrap items-center justify-center gap-3">
            <Button href={siteConfig.resumeHref} target="_blank" className="!bg-white !text-ink hover:!bg-slate-100">
              <FileDown className="h-4 w-4" />
              Download resume
            </Button>
            <Button
              href={siteConfig.resumeHref}
              target="_blank"
              variant="ghost"
              className="!text-white hover:!text-accent-300"
            >
              <Eye className="h-4 w-4" />
              View online
            </Button>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
