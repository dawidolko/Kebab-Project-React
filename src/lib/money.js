/* Prices are whole cents everywhere and become text only here. */
export const formatPrice = (cents) => `$${(cents / 100).toFixed(2)}`;
