export default function formatPrice(value) {
  if (isNaN(value)) return "Ogiltigt pris";

  return new Intl.NumberFormat("sv-SE", {
    style: "currency",
    currency: "SEK",
  }).format(value);
}
