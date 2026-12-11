/* Person 2: renders the Features grid (3 + 4 + 4 items) */
const FEATURES = [
  ["Free Shipping", "Enjoy free delivery on every order, straight to your door."],
  ["Cruelty Free", "Every formula is made without animal testing, for kinder and cleaner care."],
  ["Dermatologist Tested", "Each product is tested by skin experts to keep your daily routine safe."],
  ["Vegan Formulas", "Plant-based ingredients that nourish your skin without harsh additives."],
  ["Sensitive Skin", "Gentle, soothing textures designed to calm and protect delicate skin."],
  ["Fragrance Free", "Pure formulas with no added perfume, so your skin stays comfortable."],
  ["Gift Wrapping", "Add elegant gift wrapping to any order and make it a beautiful surprise."],
  ["SPF Protection", "Daily sun care that shields your skin from UV and keeps your glow."],
  ["Skin Consultation", "Talk to our experts and get a routine matched to your skin type."],
  ["Easy Returns", "Not the right fit? Return it easily and we will make it right."],
  ["Secure Payment", "Checkout with confidence through safe and encrypted payment methods."]
];

document.addEventListener("DOMContentLoaded", () => {
  const rows = document.querySelectorAll(".features__row");
  if (rows.length < 3) return;
  const sizes = [3, 4, 4];
  let index = 0;
  rows.forEach((row, r) => {
    FEATURES.slice(index, index + sizes[r]).forEach(([title, text], i) => {
      const item = document.createElement("div");
      item.className = "feature";
      item.innerHTML =
        '<div class="feature__icon"><img src="assets/icons/service-' + (index + i + 1) + '.svg" alt=""></div>' +
        '<h3 class="feature__title">' + title + '</h3>' +
        '<p class="feature__text">' + text + '</p>';
      row.appendChild(item);
    });
    index += sizes[r];
  });
});
