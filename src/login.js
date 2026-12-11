const form = document.getElementById("login-form");
const message = document.getElementById("message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (!username || !password) {
    message.textContent = "ユーザー名とパスワードを入力してください。";
    return;
  }
  // デモ用: 認証は行わない
  message.textContent = `${username} としてログインしました（デモ）。`;
});

const passwordInput = document.getElementById("password");
const toggleButton = document.getElementById("toggle-password");

toggleButton.addEventListener("click", () => {
  const show = passwordInput.type === "password";
  passwordInput.type = show ? "text" : "password";
  toggleButton.textContent = show ? "非表示" : "表示";
  toggleButton.setAttribute("aria-pressed", String(show));
});
