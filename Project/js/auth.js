const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const tabBtns = document.querySelectorAll(".tab-btn");
const loggedInView = document.getElementById("loggedInView");
const loggedInName = document.getElementById("loggedInName");

// switch between Log In / Sign Up tabs
tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    if (btn.dataset.tab === "login") {
      loginForm.style.display = "flex";
      signupForm.style.display = "none";
    } else {
      loginForm.style.display = "none";
      signupForm.style.display = "flex";
    }
  });
});

// sign up: create a "user" and log them in
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;
  const errorEl = document.getElementById("signupError");

  if (!name || !email || password.length < 6) {
    errorEl.textContent = "Fill all fields — password needs 6+ characters.";
    return;
  }
  errorEl.textContent = "";

  const users = JSON.parse(localStorage.getItem("users")) || [];
  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  localStorage.setItem("currentUser", JSON.stringify({ name, email }));
  showLoggedInView(name);
});

// log in: check against saved users
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  const errorEl = document.getElementById("loginError");

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const match = users.find((u) => u.email === email && u.password === password);

  if (!match) {
    errorEl.textContent = "Incorrect email or password.";
    return;
  }
  errorEl.textContent = "";

  localStorage.setItem("currentUser", JSON.stringify(match));
  showLoggedInView(match.name);
});

function showLoggedInView(name) {
  loginForm.style.display = "none";
  signupForm.style.display = "none";
  document.querySelector(".auth-tabs").style.display = "none";
  loggedInView.style.display = "block";
  loggedInName.textContent = name;
}

// stay logged in across page reloads
const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (currentUser) {
  showLoggedInView(currentUser.name);
}

document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("currentUser");
  location.reload();
});