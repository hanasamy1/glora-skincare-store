(async () => {
  const rows = document.querySelectorAll(".features__row");
  try {
    const list = await request("/content?type=feature");
    [[0, 3], [3, 7], [7, 11]].forEach(([from, to], i) => {
      rows[i].innerHTML = list.slice(from, to).map(x => `<div class="feature">
        <div class="feature__icon"><img src="${esc(x.image)}" alt=""></div>
        <h3 class="feature__title">${esc(x.title)}</h3>
        <p class="feature__text">${esc(x.text)}</p></div>`).join("");
    });
  } catch (e) { rows[0].textContent = e.message; }
})();
