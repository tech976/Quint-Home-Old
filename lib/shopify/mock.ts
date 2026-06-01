import type {
  Cart,
  Product,
  ProductCategory,
  OilTier,
  StorefrontAdapter,
} from "./types";
import { SCENTS } from "@/lib/data/scents";
import { DIFFUSERS } from "@/lib/data/diffusers";

const ALL_PRODUCTS: Product[] = [...DIFFUSERS, ...SCENTS];

const carts = new Map<string, Cart>();

export const mockAdapter: StorefrontAdapter = {
  async listProducts(filter) {
    let products = ALL_PRODUCTS;
    if (filter?.category) {
      products = products.filter((p) => p.category === filter.category);
    }
    if (filter?.oilTier) {
      products = products.filter((p) => p.oilTier === filter.oilTier);
    }
    return products;
  },

  async getProduct(handle) {
    return ALL_PRODUCTS.find((p) => p.handle === handle) ?? null;
  },

  async createCart() {
    const cart: Cart = {
      id: `cart_${Date.now()}`,
      lines: [],
      subtotal: { amount: 0, currencyCode: "INR" },
      checkoutUrl: null,
    };
    carts.set(cart.id, cart);
    return cart;
  },

  async addToCart(cartId, productId, quantity, subscribe) {
    const cart = carts.get(cartId);
    const product = ALL_PRODUCTS.find((p) => p.id === productId);
    if (!cart || !product) throw new Error("Cart or product not found");

    const existing = cart.lines.find((l) => l.product.id === productId && l.subscribe === subscribe);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.lines.push({
        id: `line_${Date.now()}`,
        product,
        quantity,
        subscribe,
      });
    }

    cart.subtotal.amount = cart.lines.reduce(
      (sum, line) => sum + line.product.price.amount * line.quantity,
      0,
    );

    return cart;
  },
};

export function listProductsByCategory(category: ProductCategory, oilTier?: OilTier): Product[] {
  let products = ALL_PRODUCTS.filter((p) => p.category === category);
  if (oilTier) products = products.filter((p) => p.oilTier === oilTier);
  return products;
}

export function getFeaturedScents(): Product[] {
  return [
    SCENTS.find((s) => s.handle === "grand-lobby-hilton")!,
    SCENTS.find((s) => s.handle === "petrichor")!,
    SCENTS.find((s) => s.handle === "temple-dusk")!,
    SCENTS.find((s) => s.handle === "the-drawing-room")!,
  ];
}
