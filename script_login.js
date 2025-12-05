const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {
  const type = passwordInput.type === "password" ? "text" : "password";
  passwordInput.type = type;
  togglePassword.classList.toggle("bx-hide");
  togglePassword.classList.toggle("bx-show");
});

const form = document.querySelector("form");
const emailInput = document.getElementById("email");
const passwordInputField = document.getElementById("password");
const button = document.querySelector(".btn-cta");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let valid = true;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(emailInput.value)) {
    showError(emailInput, "Email inválido");
    valid = false;
  } else {
    clearError(emailInput);
  }

  if (passwordInputField.value.length < 6) {
    showError(passwordInputField, "Senha deve ter pelo menos 6 caracteres");
    valid = false;
  } else {
    clearError(passwordInputField);
  }

  if (valid) {
    button.classList.add("loading");
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1500);
  }
});

function showError(input, message) {
  const group = input.closest(".input-group");
  group.classList.add("error");
  group.querySelector(".error-message").textContent = message;
}

function clearError(input) {
  const group = input.closest(".input-group");
  group.classList.remove("error");
  group.querySelector(".error-message").textContent = "";
}

const themeToggle = document.createElement("button");
themeToggle.className = "theme-toggle";
themeToggle.innerHTML = `<i class="bx bx-moon"></i>`;
themeToggle.setAttribute("aria-label", "Alternar modo claro/escuro");
document.body.appendChild(themeToggle);

const currentTheme = localStorage.getItem("theme") || "light";
document.body.classList.toggle("dark-mode", currentTheme === "dark");
updateThemeIcon();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const theme = document.body.classList.contains("dark-mode") ? "dark" : "light";
  localStorage.setItem("theme", theme);
  updateThemeIcon();
});

function updateThemeIcon() {
  const isDark = document.body.classList.contains("dark-mode");
  themeToggle.innerHTML = isDark 
    ? `<i class='bx bx-sun'></i>` 
    : `<i class='bx bx-moon'></i>`;
}
