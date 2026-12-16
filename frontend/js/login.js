const el = id => document.getElementById(id);
let register = false;
el("email").value = localStorage.getItem("glora-email") || "";

el("switch").onclick = () => {
  register = !register;
  el("name").hidden = el("confirm").hidden = !register;
  el("remember-row").hidden = register;
  el("title").textContent = el("submit").textContent = register ? "Register" : "Login";
  el("switch").textContent = register ? "I already have an account" : "Create a new account";
  el("msg").textContent = "";
};
el("show").onchange = () => el("password").type = el("confirm").type = el("show").checked ? "text" : "password";
el("form").onsubmit = e => {
  e.preventDefault();
  let error = "";
  if (register && !el("name").value.trim()) error = "Enter your name.";
  else if (!/^\S+@\S+\.\S+$/.test(el("email").value)) error = "Enter a valid email.";
  else if (el("password").value.length < 6) error = "Password must be at least 6 characters.";
  else if (register && el("password").value !== el("confirm").value) error = "Passwords do not match.";
  if (!error && !register) el("remember").checked
    ? localStorage.setItem("glora-email", el("email").value) : localStorage.removeItem("glora-email");
  el("msg").textContent = error || (register ? "Account details look good!" : "Welcome back!");
};
