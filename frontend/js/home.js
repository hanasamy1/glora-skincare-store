(async () => {
  const gallery = document.querySelector(".gallery");
  try {
    const list = await request("/products?featured=true");
    gallery.innerHTML = list.slice(0, 4).map((p, i) => `
      <a href="pages/products.html?category=${esc(p.category)}"><figure class="gallery__item gallery__item--${i + 1}">
      <img src="${esc(p.image)}" alt="${esc(p.category)}"><figcaption class="gallery__label">${esc(p.category)}</figcaption></figure></a>`).join("")
      || "<p>No products yet.</p>";
  } catch (e) { gallery.textContent = e.message; }
})();
