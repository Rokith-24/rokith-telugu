import { CircleHelp, Footprints, ShoppingBasket, Sun, Users, UtensilsCrossed } from "lucide-react";
import type { Collection } from "@/content/vocabulary";

const map = { sun: Sun, utensils: UtensilsCrossed, basket: ShoppingBasket, help: CircleHelp, users: Users, footprints: Footprints };

export function CollectionIcon({ icon, className }: { icon: Collection["icon"]; className?: string }) {
  const I = map[icon];
  return <I className={className} />;
}
