import { fetchItems, type ApiItem } from "@/lib/api";
import HeroSection from "@/components/home/HeroSection";
import CategoryStrip from "@/components/home/CategoryStrip";
import DiscoveryFeedSection from "@/components/home/DiscoveryFeedSection";
import TrustStrip from "@/components/home/TrustStrip";

export default async function Home() {
  let items: ApiItem[] = [];
  try {
    const result = await fetchItems();
    items = result.items;
  } catch {
    items = [];
  }

  const active = items.filter((i) => i.status === "ACTIVE");

  return (
    <>
      <HeroSection />
      <CategoryStrip />
      <DiscoveryFeedSection items={active} />
      <TrustStrip />
    </>
  );
}
