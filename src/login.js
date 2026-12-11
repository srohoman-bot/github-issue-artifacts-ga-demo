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
