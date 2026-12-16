const form = $("form");
let products = [], editId = null;

async function load() {
  try {
    products = await request("/products");
    $("table").innerHTML = "<tr><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th></th></tr>" +
      products.map(p => `<tr><td>${esc(p.name)}</td><td>${esc(p.category)}</td><td>${p.price}</td><td>${p.stock}</td>
      <td><button data-edit="${p._id}">Edit</button> <button data-del="${p._id}">Delete</button></td></tr>`).join("");
    const orders = await request("/orders");
    $("orders").innerHTML = orders.map(o => `<p>${esc(o.customerName)} (${esc(o.phone)}): ${o.total} EGP, ${esc(o.status)}</p>`).join("") || "No orders yet.";
  } catch (e) { $("msg").textContent = e.message; }
}
$("table").onclick = async event => {
  const { edit, del } = event.target.dataset;
  if (edit) {
    const p = products.find(x => x._id === edit);
    for (const key of ["name", "price", "category", "description", "image", "rating", "stock"]) form.elements[key].value = p[key];
    form.elements.featured.checked = p.featured;
    editId = edit; $("save").textContent = "Save changes"; form.scrollIntoView();
  }
  if (del && confirm("Delete this product?")) {
    try { await request("/products/" + del, "DELETE"); form.reset(); load(); }
    catch (e) { $("msg").textContent = e.message; }
  }
};
form.onsubmit = async event => {
  event.preventDefault();
  const data = { ...Object.fromEntries(new FormData(form)), featured: form.elements.featured.checked };

  for (const key of ["rating", "stock"]) if (data[key] === "") delete data[key];
  try {
    await request(editId ? "/products/" + editId : "/products", editId ? "PUT" : "POST", data);
    form.reset(); $("msg").textContent = "Saved."; load();
  } catch (e) { $("msg").textContent = e.message; }
};
form.onreset = () => { editId = null; $("save").textContent = "Add product"; $("msg").textContent = ""; };
load();
