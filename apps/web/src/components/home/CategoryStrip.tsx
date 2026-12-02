import Link from "next/link";
import {
  Armchair,
  BookOpen,
  CookingPot,
  Cpu,
  Dumbbell,
  Gamepad2,
  Package,
  Shirt,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { CATEGORIES, CATEGORY_LABELS } from "@swapify/shared";

const CATEGORY_ICONS: Record<(typeof CATEGORIES)[number], LucideIcon> = {
  ELECTRONICS: Cpu,
  FURNITURE: Armchair,
  CLOTHING: Shirt,
  BOOKS: BookOpen,
  GAMES: Gamepad2,
  TOOLS: Wrench,
  SPORTS: Dumbbell,
  HOME_KITCHEN: CookingPot,
  COLLECTIBLES: Sparkles,
  OTHER: Package,
};

/**
 * Horizontal category tile row: icon tiles for every category, swipeable on
 * small screens (native scroll with snap) and a wrapped row on larger ones.
 * Keeps the #categories anchor used by header and footer navigation.
 */
export default function CategoryStrip() {
  return (
    <section id="categories" className="border-b border-line bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-primary-soft">
            Browse by category
          </h2>
          <Link href="/browse" className="text-sm font-semibold text-primary-soft hover:text-navy">
            View all
          </Link>
        </div>

        <div className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0">
          {CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category];
            return (
              <Link
                key={category}
                href={`/browse?category=${category}`}
                className="group flex min-h-[44px] w-20 shrink-0 snap-start flex-col items-center gap-1.5 rounded-card border border-line bg-surface px-2 py-3 text-center transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-card sm:w-auto sm:min-w-[5.5rem] sm:flex-row sm:gap-2 sm:rounded-pill sm:px-4 sm:py-2.5 sm:text-left"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-pill bg-primary/10 text-primary-soft transition-colors group-hover:bg-brand group-hover:text-white">
                  <Icon className="h-4.5 w-4.5" aria-hidden />
                </span>
                <span className="text-[11px] font-semibold leading-tight text-muted transition-colors group-hover:text-primary-soft sm:text-xs">
                  {CATEGORY_LABELS[category]}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
