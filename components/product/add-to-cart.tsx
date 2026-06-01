"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/shared/button";
import { useCart } from "@/lib/cart/use-cart";
import type { Product } from "@/lib/shopify/types";

type Props = { product: Product };

/**
 * PDP purchase block. Diffusers get a single Add to Cart. Oils get an
 * Add to Cart plus a Subscribe & Save toggle — when active, the next click
 * adds the line as a subscription (10% off, 60-day cadence).
 */
export default function AddToCart({ product }: Props) {
  const { addItem } = useCart();
  const [subscribe, setSubscribe] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isOil = product.category === "oil";

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function handleAdd() {
    addItem(product, { subscribe: isOil && subscribe });
    setConfirmed(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setConfirmed(false), 2500);
  }

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-2.5">
        <Button variant="primary" onClick={handleAdd}>
          {subscribe && isOil ? "Subscribe & Add" : "Add to Cart"}
        </Button>
        {isOil && (
          <Button
            variant="ghost"
            onClick={() => setSubscribe((v) => !v)}
          >
            {subscribe ? "Buy once instead" : "Subscribe & Save"}
          </Button>
        )}
      </div>

      {isOil && subscribe && (
        <p className="mt-3 text-[12px] text-charcoal-soft leading-[1.6]">
          Auto-delivery every 60 days · 10% off · cancel anytime.
        </p>
      )}

      <div
        aria-live="polite"
        className={
          "mt-3 text-[12px] transition-opacity duration-200 " +
          (confirmed ? "opacity-100" : "opacity-0")
        }
      >
        {confirmed && (
          <span className="text-charcoal-soft">
            Added to bag —{" "}
            <Link
              href="/cart"
              className="text-clay underline-offset-4 hover:underline"
            >
              View bag &rarr;
            </Link>
          </span>
        )}
      </div>
    </div>
  );
}
