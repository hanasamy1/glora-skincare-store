async function load() {
  const query = new URLSearchParams({ search: $("search").value, category: $("category").value, sort: $("sort").value });
  $("msg").textContent = "Loading...";
  try {
    const list = await request("/products?" + query);
    $("grid").innerHTML = list.map(card).join("");
    $("msg").textContent = list.length ? "" : "No products match.";
  } catch (e) { $("grid").innerHTML = ""; $("msg").textContent = e.message; }
}
$("category").value = new URLSearchParams(location.search).get("category") || "";
$("search").oninput = $("category").onchange = $("sort").onchange = load;
load();
