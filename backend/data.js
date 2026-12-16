const rows = [
  ["Gentle Foam Cleanser", 220, "Cleansers", 4.6, 30, true, "Soft foam that cleans without drying the skin."],
  ["Hydrating Cream Cleanser", 250, "Cleansers", 4.4, 18, false, "Creamy cleanser for dry and sensitive skin."],
  ["Salicylic Gel Cleanser", 270, "Cleansers", 4.5, 0, false, "Helps clear pores on oily skin."],
  ["Vitamin C Serum", 480, "Serums", 4.8, 25, true, "Brightens dull skin and evens the tone."],
  ["Hyaluronic Acid Serum", 420, "Serums", 4.7, 40, false, "Light hydration for every skin type."],
  ["Niacinamide Serum", 390, "Serums", 4.5, 22, false, "Controls oil and calms redness."],
  ["Daily Gel Moisturizer", 320, "Moisturizers", 4.6, 35, true, "Oil-free gel that absorbs quickly."],
  ["Ceramide Barrier Cream", 450, "Moisturizers", 4.9, 12, false, "Rich cream that repairs the skin barrier."],
  ["Night Repair Cream", 520, "Moisturizers", 4.3, 9, false, "Nourishes the skin while you sleep."],
  ["Invisible Sunscreen SPF 50", 380, "Sunscreen", 4.8, 50, true, "Leaves no white cast."],
  ["Mineral Sunscreen SPF 30", 340, "Sunscreen", 4.2, 16, false, "Gentle mineral filter for sensitive skin."],
  ["Tinted Sunscreen SPF 50", 430, "Sunscreen", 4.4, 14, false, "Sun protection with a light tint."]
];

module.exports = rows.map(([name, price, category, rating, stock, featured, description], i) =>
  ({ name, price, category, rating, stock, featured, description, image: `assets/images/products/product-${i + 1}.jpg` }));
