import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginModal from "../Auth/LoginModal";
import RegisterModal from "../Auth/RegisterModal";
import { useEffect } from "react";


function Header() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

      useEffect(() => {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      setUser(storedUser);
    }, []);

    const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.reload();
    };


  return (
    <div className="container">
      <header className="header">
        <a className="logo">
          <img src="img/icon/logo.svg" alt="Logo" />
        </a>

        <label className="address">
          <input
            type="text"
            className="input input-address"
            placeholder="Адрес доставки"
          />
        </label>

        <div className={`buttons ${user ? "is-auth" : ""}`}>
          {user ? (
            <>
              <span className="user-name">👤 {user.fullName}</span>
              <button 
                className="button button-cart"
                onClick={() => navigate("/cart")}
              >Корзина 🛒</button>
              
              <button className="button button-primary button-out" onClick={handleLogout}>
                <span className="button-text">Выйти</span>
                <span className="button-out-svg"></span>
              </button>
            </>
          ) : (
            <>
              <button
                className="button button-primary button-auth"
                onClick={() => setShowLogin(true)}
              >
                <span className="button-auth-svg"></span>
                <span className="button-text">Войти</span>
              </button>

              <button
                className="button button-primary"
                onClick={() => setShowRegister(true)}
              >
                Регистрация
              </button>
            </>
          )}
        </div>
      </header>

      {/* Условный рендер модалок */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}

      {showRegister && <RegisterModal onClose={() => setShowRegister(false)} />}
    </div>
  );
}

export default Header;
