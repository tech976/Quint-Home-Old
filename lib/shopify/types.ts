/**
 * Storefront types. Designed to be a thin abstraction over Shopify Storefront API
 * so the UI never imports Shopify directly. Swap mock.ts for storefront.ts at the
 * adapter boundary once Storefront API credentials are issued.
 */

export type Money = {
  amount: number;
  currencyCode: "INR";
};

export type Image = {
  url: string;
  alt: string;
  width: number;
  height: number;
};

export type ProductCategory = "diffuser" | "oil";
export type OilTier = "standard" | "hotel-credential";
export type DiffuserTier = "entry" | "premium";

export type ScentNotes = {
  top: string[];
  heart: string[];
  base: string[];
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  subtitle: string;
  description: string;
  category: ProductCategory;
  price: Money;
  images: Image[];
  available: boolean;
  // Oil-only
  scentNotes?: ScentNotes;
  mood?: string;
  oilTier?: OilTier;
  credentialBadge?: string;
  // Diffuser-only
  coverage?: string;
  diffuserTier?: DiffuserTier;
  smartHome?: Array<"apple-home" | "alexa" | "google-home">;
};

export type CartLine = {
  id: string;
  product: Product;
  quantity: number;
  subscribe?: boolean;
};

export type Cart = {
  id: string;
  lines: CartLine[];
  subtotal: Money;
  checkoutUrl: string | null;
};

export interface StorefrontAdapter {
  listProducts(filter?: { category?: ProductCategory; oilTier?: OilTier }): Promise<Product[]>;
  getProduct(handle: string): Promise<Product | null>;
  createCart(): Promise<Cart>;
  addToCart(cartId: string, productId: string, quantity: number, subscribe?: boolean): Promise<Cart>;
}
