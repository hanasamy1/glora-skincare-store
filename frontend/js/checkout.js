let products = [];
const chosen = () => products.map(p => ({ product: p._id, name: p.name, price: p.price, quantity: Number($("q" + p._id).value) }))
  .filter(i => i.quantity > 0);
const total = () => chosen().reduce((sum, i) => sum + i.price * i.quantity, 0);
const showTotal = () => $("total").textContent = `Total: ${total()} EGP`;

async function load() {
  const picked = new URLSearchParams(location.search).get("id");
  try {
    products = (await request("/products")).filter(p => p.stock > 0);
    $("items").innerHTML = products.map(p => `<p><input type="number" id="q${p._id}" min="0" max="${p.stock}"
      value="${getCart().find(i => i.id === p._id)?.qty || (p._id === picked ? 1 : 0)}" style="width:80px"> ${esc(p.name)} (${p.price} EGP)</p>`).join("") || "No products available.";
    showTotal();
  } catch (e) { $("msg").textContent = e.message; }
}
$("items").oninput = showTotal;
$("form").onsubmit = async event => {
  event.preventDefault();
  const order = { ...Object.fromEntries(new FormData($("form"))), items: chosen(), total: total() };
  try {
    await request("/orders", "POST", order);
    saveCart([]); $("form").reset(); load();
    $("msg").textContent = "Order sent. Thank you!";
  } catch (e) { $("msg").textContent = e.message; }
};
load();
