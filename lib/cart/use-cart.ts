/**
 * Public import path for the cart. Other agents (header bag count, etc.)
 * import from here — keep the surface stable.
 */
export { useCart, CartProvider } from "./cart-context";
export type { CartLine } from "./cart-context";
