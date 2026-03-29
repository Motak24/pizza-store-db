import { useState } from "react";

export default function RegisterModal({ onClose }) {
  // новые поля для формы
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState(""); // это будет login
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");

  const handleRegister = async () => {
    try {
      const res = await fetch("http://localhost:3400/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,       // полное имя
          login: email,   // email превращается в login
          password,       // пароль
          phone,          // телефон
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert(`Регистрация успешна! Добро пожаловать, ${data.user.fullName}`);
        onClose();
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Ошибка сети. Попробуйте снова.");
    }
  };

  return (
    <div className="modal">
      <div className="modal-dialog">
        <h2>Регистрация</h2>

        <input
          placeholder="Полное имя"
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          placeholder="Email / Логин"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Пароль"
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          placeholder="Телефон"
          onChange={(e) => setPhone(e.target.value)}
        />

        <button onClick={handleRegister}>Зарегистрироваться</button>
        <button onClick={onClose}>Закрыть</button>
      </div>
    </div>
  );
}