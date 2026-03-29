import { useState } from "react";

export default function LoginModal({ onClose }) {
  const [login, setLogin] = useState(""); // это user_login
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:3400/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          login,       // login вместо email
          password,    // пароль
        }),
      });

      const data = await res.json();

      if (res.ok && data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
        alert(`Вход выполнен! Добро пожаловать, ${data.user.fullName}`);
        onClose();
      } else {
        alert(data.message || "Неверный логин или пароль");
      }
    } catch (err) {
      console.error(err);
      alert("Ошибка сети. Попробуйте снова.");
    }
  };

  return (
    <div className="modal">
      <div className="modal-dialog">
        <h2>Вход</h2>

        <input
          placeholder="Логин"
          onChange={(e) => setLogin(e.target.value)}
        />

        <input
          type="password"
          placeholder="Пароль"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Войти</button>
        <button onClick={onClose}>Закрыть</button>
      </div>
    </div>
  );
}