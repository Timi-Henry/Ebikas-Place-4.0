import { Truck } from "lucide-react";

export function MarketTicker() {
  return (
    <section className="market-ticker" aria-label="Delivery information">
      <div className="market-ticker-track">
        <span><Truck size={14} aria-hidden="true" /> Lagos delivery · Rider pickup available</span>
      </div>
    </section>
  );
}
