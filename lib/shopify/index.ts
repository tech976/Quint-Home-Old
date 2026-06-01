/**
 * Storefront entrypoint. The rest of the app imports from here only.
 *
 * Today: serves mock data so the UI can be built without a live Shopify store.
 * Tomorrow: swap to a Storefront API implementation by changing the export below;
 * no consumer code needs to change.
 */
export { mockAdapter as storefront, listProductsByCategory, getFeaturedScents } from "./mock";
export type * from "./types";
