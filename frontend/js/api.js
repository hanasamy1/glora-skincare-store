const API_BASE = location.protocol === "file:" || ["5500", "5501"].includes(location.port) ? "http://localhost:5000/api" : "/api";
async function request(path, method = "GET", body) {
  let res;
  try {
    res = await fetch(API_BASE + path, { method, headers: { "Content-Type": "application/json" }, body: body && JSON.stringify(body) });
  } catch { throw new Error("Cannot reach the server. Is it running?"); }
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

const esc = v => String(v).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const $ = id => document.getElementById(id);
const card = p => `<div class="card-p"><a href="product-details.html?id=${p._id}">
  <img src="../${esc(p.image)}" alt="${esc(p.name)}"><h3>${esc(p.name)}</h3>
  <p>${esc(p.category)}, ${p.price} EGP</p></a>
  <button data-add="${p._id}" data-price="${p.price}">Add to cart</button></div>`;
