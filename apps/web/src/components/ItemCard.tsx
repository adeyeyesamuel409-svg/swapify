import Link from "next/link";
import { CATEGORY_LABELS, CONDITION_LABELS, ITEM_STATUS_LABELS } from "@swapify/shared";
import { formatPence, type ApiItem } from "@/lib/api";
import { mockProximity } from "@/lib/mock";
import ItemImage from "@/components/ItemImage";
import { MapPin } from "lucide-react";

/**
 * Lean marketplace tile: photo, price, title, condition. Action buttons live on
 * the item detail page (the whole tile is a stretched link to it).
 */
export default function ItemCard({ item }: { item: ApiItem }) {
  const category = CATEGORY_LABELS[item.category as keyof typeof CATEGORY_LABELS] ?? item.category;
  const condition = CONDITION_LABELS[item.condition as keyof typeof CONDITION_LABELS] ?? item.condition;
  const status = ITEM_STATUS_LABELS[item.status] ?? item.status;
  const isActive = item.status === "ACTIVE";
  const value = formatPence(item.valuePence);
  const distance = mockProximity(item.id);

  return (
    <article className="group relative overflow-hidden rounded-card border border-line bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card">
      <Link
        href={`/items/${item.id}`}
        className="absolute inset-0 z-[1]"
        aria-label={item.title}
      />

      <div className="relative aspect-[4/5] overflow-hidden bg-surface-2">
        {item.images[0] ? (
          <ItemImage
            src={item.images[0].url}
            alt={item.title}
            className="transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-muted">
            No photo yet
          </div>
        )}

        <div className="absolute right-2.5 top-2.5">
          <span className="inline-flex items-center gap-1 rounded-pill border border-line bg-bg/85 px-2 py-0.5 text-[11px] font-semibold text-foreground backdrop-blur">
            <MapPin className="h-3 w-3 text-primary-soft" aria-hidden />
            {distance}
          </span>
        </div>

        {!isActive && (
          <div className="absolute left-2.5 top-2.5">
            <span className="rounded-pill border border-line bg-bg/85 px-2 py-0.5 text-[11px] font-semibold text-muted backdrop-blur">
              {status}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1 p-3">
        <p className="text-base font-bold leading-snug text-navy">{value}</p>
        <h3 className="line-clamp-2 text-sm leading-snug text-foreground/90">{item.title}</h3>
        <p className="text-xs text-muted">
          {condition} · {category}
        </p>
      </div>
    </article>
  );
}
