import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-bg py-12 text-ink">
      <Container>
        <div className="flex items-center justify-between border-b border-border pb-5">
          <Link href="/" className="text-lg font-semibold tracking-[-0.04em]">
            WTK
          </Link>
          <span className="text-meta text-ink-muted">ERROR 404</span>
        </div>
      </Container>

      <Container>
        <div className="my-16 max-w-2xl">
          <p className="text-meta text-accent">404 / PAGE NOT FOUND</p>
          <h1 className="mt-4 text-display-l text-ink">
            The page you are looking for does not exist.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-secondary">
            It may have been moved, renamed, or is currently unpublished. Return
            to the homepage or explore our portfolio archive.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 border border-ink bg-ink px-6 py-3.5 text-sm font-medium text-bg transition-colors hover:bg-transparent hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return Home</span>
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 border border-border px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              <span>Explore Work</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Container>

      <Container>
        <div className="border-t border-border pt-5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
          PT Warna Timur Kreasindo (WTK)
        </div>
      </Container>
    </div>
  );
}
