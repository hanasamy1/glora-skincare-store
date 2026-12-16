(async () => {
  const id = new URLSearchParams(location.search).get("id");
  try {
    const p = await request("/products/" + encodeURIComponent(id));
    $("product").innerHTML = `<div class="detail"><img src="../${esc(p.image)}" alt="${esc(p.name)}"><div>
      <h1>${esc(p.name)}</h1><p>${esc(p.category)}</p><p>${p.price} EGP</p><p>Rating: ${p.rating} / 5</p>
      <p>${esc(p.description)}</p><p>${p.stock > 0 ? "In stock: " + p.stock : "Out of stock"}</p>
      ${p.stock > 0 ? `<a class="btn" href="checkout.html?id=${p._id}">Order now</a> <button data-add="${p._id}" data-price="${p.price}">Add to cart</button>` : ""}</div></div>`;
    $("msg").textContent = "";
    const same = await request("/products?category=" + encodeURIComponent(p.category));
    $("related").innerHTML = same.filter(x => x._id !== p._id).map(card).join("");
  } catch (e) { $("msg").textContent = e.message; }
})();
