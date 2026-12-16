let products = [];
function show() {
  const cart = getCart().filter(i => products.some(p => p._id === i.id));
  $("table").innerHTML = cart.map(i => {
    const p = products.find(x => x._id === i.id);
    return `<tr><td><img src="../${esc(p.image)}" alt="" width="60"></td><td>${esc(p.name)}</td>
      <td><button data-id="${i.id}" data-qty="${i.qty - 1}">-</button> ${i.qty} <button data-id="${i.id}" data-qty="${i.qty + 1}">+</button></td>
      <td>${p.price * i.qty} EGP</td><td><button data-id="${i.id}" data-qty="0">Remove</button></td></tr>`;
  }).join("");
  const sum = cart.reduce((s, i) => s + i.qty * products.find(p => p._id === i.id).price, 0);
  $("total").textContent = cart.length ? `Total: ${sum} EGP` : "";
  $("msg").textContent = cart.length ? "" : "Your cart is empty.";
}
$("table").onclick = e => {
  const { id, qty } = e.target.dataset;
  if (id) { updateQuantity(id, Number(qty)); show(); }
};
request("/products").then(list => { products = list; show(); }).catch(e => $("msg").textContent = e.message);
