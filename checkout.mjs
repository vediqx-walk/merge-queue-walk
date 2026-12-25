/** What the checkout needs. The page gets the names build.mjs picks; the rest stays on the server. All of it is made up. */
export const checkout = {
  label: "Pay",
  currency: "EUR",
  // MADE UP. It stays on the server: the page gets only what build.mjs picks.
  paymentKey: ["sk", "live", "madeupforwalk1500only00"].join("_"),
};
