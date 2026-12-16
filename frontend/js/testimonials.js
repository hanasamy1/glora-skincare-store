(async () => {
  const grid = $("testimonials-grid"), dots = $("t-dots");
  try {
    const list = await request("/content?type=testimonial");
    if (!list.length) return grid.textContent = "No reviews yet.";
    let current = 0;
    const show = () => {
      grid.innerHTML = [0, 1].map(step => {
        const t = list[(current + step) % list.length];
        return `<article class="testimonial"><img src="${esc(t.image)}" alt="${esc(t.title)}">
          <div><h3>${esc(t.title)}</h3><small>${esc(t.subtitle)}</small>
          <span class="testimonial__stars">${"★".repeat(t.rating)}${"☆".repeat(5 - t.rating)}</span>
          <p>${esc(t.text)}</p></div></article>`;
      }).join("");
      dots.innerHTML = list.map((_, i) => `<i class="${i === current ? "on" : ""}"></i>`).join("");
    };
    const move = step => { current = (current + step + list.length) % list.length; show(); };
    $("t-prev").onclick = () => move(-1);
    $("t-next").onclick = () => move(1);
    show();
  } catch (e) { grid.textContent = e.message; }
})();
