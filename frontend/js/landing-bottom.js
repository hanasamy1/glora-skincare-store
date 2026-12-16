(async () => {
  const track = $("track");
  let list = [], current = 0;
  const show = () => track.innerHTML = [-1, 0, 1].map(step => {
    const p = list[(current + step + list.length) % list.length];
    return `<a data-name="${esc(p.name)}" class="showcase__card ${step ? "" : "showcase__card--main"}" href="pages/product-details.html?id=${p._id}">
      <img src="${esc(p.image)}" alt="${esc(p.name)}">${step ? "" : `<h3>${esc(p.name)}</h3>`}</a>`;
  }).join("");
  try {
    list = await request("/products?featured=true");
    if (!list.length) return track.textContent = "No featured products yet.";
    show();
    $("prev").onclick = () => { current = (current - 1 + list.length) % list.length; show(); };
    $("next").onclick = () => { current = (current + 1) % list.length; show(); };
  } catch (e) { track.textContent = e.message; }
})();

$("news-form").onsubmit = e => {
  e.preventDefault();
  const ok = /^\S+@\S+\.\S+$/.test($("news-email").value);
  $("news-msg").textContent = ok ? "Thank you for subscribing!" : "Please enter a valid email.";
  if (ok) e.target.reset();
};
