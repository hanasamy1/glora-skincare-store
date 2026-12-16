const getCart = () => { try { return JSON.parse(localStorage.getItem("glora-cart")) || []; } catch { return []; } };
function saveCart(cart) {
  localStorage.setItem("glora-cart", JSON.stringify(cart));
  window.dispatchEvent(new Event("cartUpdated"));
}
function addToCart(id, qty, price) {
  const cart = getCart(), item = cart.find(i => i.id === id);
  if (item) item.qty += qty; else cart.push({ id, qty, price });
  saveCart(cart);
}
const removeFromCart = id => saveCart(getCart().filter(i => i.id !== id));
const updateQuantity = (id, qty) => qty < 1 ? removeFromCart(id) : saveCart(getCart().map(i => i.id === id ? { ...i, qty } : i));
const getCartTotal = () => getCart().reduce((s, i) => s + i.qty * i.price, 0);
const getCartCount = () => getCart().reduce((s, i) => s + i.qty, 0);

document.addEventListener("click", e => {
  const button = e.target.closest("[data-add]");
  if (!button) return;
  addToCart(button.dataset.add, 1, Number(button.dataset.price));
  button.textContent = "Added";
});
