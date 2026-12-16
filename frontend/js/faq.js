(async () => {
  const box = $("faq-list");
  try {
    const list = await request("/content?type=faq");
    box.innerHTML = list.slice(0, 4).map((x, i) => `<details class="faq__item" name="faq" ${i ? "" : "open"}>
      <summary>${esc(x.title)}</summary><p>${esc(x.text)}</p></details>`).join("");
  } catch (e) { box.textContent = e.message; }
})();
