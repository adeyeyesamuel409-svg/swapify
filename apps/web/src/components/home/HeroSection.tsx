import Link from "next/link";
import { PackagePlus, Search, Sparkles } from "lucide-react";
import Button from "../Button";
import { DrawUnderline, FadeUp, RevealWords, SwapReveal } from "../motion";

const QUICK_LINKS = ["Electronics", "Furniture", "Bikes", "Collectibles"];

export default function HeroSection() {
  return (
    <section className="bg-dots relative overflow-hidden border-b border-line">
      <div className="relative mx-auto max-w-3xl px-4 pb-12 pt-12 text-center sm:px-6 lg:pt-16">
        <FadeUp delay={0}>
          <span className="inline-flex items-center gap-1.5 rounded-pill border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-soft">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            Hyper-local · Fair trades · Escrow-protected
          </span>
        </FadeUp>

        <h1 className="mt-5 text-4xl font-bold leading-[1.06] tracking-tight text-navy sm:text-5xl lg:text-[3.6rem]">
          <RevealWords text="Swap what you have." delay={0.15} />{" "}
          <SwapReveal className="relative" delay={0.8}>
            <span className="text-accent">Get what you love.</span>
            <DrawUnderline delay={1.2} />
          </SwapReveal>
        </h1>

        <FadeUp delay={1}>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted">
            Thousands of finds from people nearby. Search it, swap it, and settle any value gap
            with a small cash top-up.
          </p>
        </FadeUp>

        <FadeUp delay={1.15}>
          <form action="/browse" method="get" className="mx-auto mt-8 w-full max-w-xl">
            <div className="flex items-center gap-2 rounded-pill border border-line bg-surface p-1.5 shadow-card">
              <Search className="ml-2 h-4.5 w-4.5 shrink-0 text-muted" aria-hidden />
              <input
                name="q"
                placeholder="What are you looking for?"
                aria-label="Search listings"
                className="h-11 min-w-0 flex-1 bg-transparent text-base text-foreground placeholder:text-muted focus:outline-none"
              />
              <button
                type="submit"
                className="h-11 shrink-0 rounded-pill bg-brand px-6 text-sm font-semibold text-white shadow-glow transition-all hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
              >
                Search
              </button>
            </div>
          </form>
        </FadeUp>

        <FadeUp delay={1.3}>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Button href="/post" size="lg" variant="secondary">
              <PackagePlus className="h-4.5 w-4.5" aria-hidden />
              Sell an item
            </Button>
            <span className="text-sm text-muted">or browse what&apos;s swapping nearby</span>
          </div>
        </FadeUp>

        <FadeUp delay={1.45}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-muted">Popular:</span>
            {QUICK_LINKS.map((c) => (
              <Link
                key={c}
                href={`/browse?q=${encodeURIComponent(c)}`}
                className="rounded-pill border border-line bg-surface px-3 py-1 font-semibold text-muted transition-colors hover:border-primary/50 hover:text-primary-soft"
              >
                {c}
              </Link>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
