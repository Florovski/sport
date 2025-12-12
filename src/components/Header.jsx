import React, { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { useAppSelector, useAppDispatch } from "../components/hooks/reduxHooks";
import { logout as reduxLogout } from "../store/slices/authSlice";

export default function Header() {
  const { user, logout: contextLogout } = useAuth();
  const { isAdmin, isAuthenticated } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const { pathname } = useLocation();

  const handleAccountClick = () => {
    if (user) {
      navigate("/personalAccount", {
        state: {
          userEmail: user.email,
          userPhone: user.phone || "Не указан",
        },
      });
    } else {
      navigate("/reg");
    }
  };

  const handleLogout = () => {
    if (window.confirm("Вы уверены, что хотите выйти?")) {
      contextLogout();
      dispatch(reduxLogout());
      navigate("/");
    }
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className={pathname === "/" ? "header" : ""}>
      <div className="container">
        <nav className="header-row">
          <Link to="/" className="header-logo">
            <img
              src="/src/assets/hero/logo.png"
              srcSet="/src/assets/hero/logo@2x.png 2x"
              alt="BodyShape"
            />
          </Link>
          <ul className={`header-nav ${menuOpen ? "open" : ""}`}>
            <li>
              <Link to="/trainers">Инструкторы</Link>
            </li>
            <li>
              <Link to="/programs">Секции</Link>
            </li>
            <li>
              <Link to="/news">Новости</Link>
            </li>
            <li>
              <a href="#contact">Контакты</a>
            </li>
            {isAdmin && (
              <li>
                <Link to="/admin/bookings" className="admin-link">
                  Записи клиентов
                </Link>
              </li>
            )}
            {user || isAuthenticated ? (
              <>
                <li onClick={handleAccountClick} style={{ cursor: "pointer" }}>
                  <img src="/src/assets/favicons/account.png" alt="Аккаунт" />
                </li>
                <li>
                  <button onClick={handleLogout} className="logout-button">
                    Выйти
                  </button>
                </li>
              </>
            ) : (
              <li onClick={handleAccountClick} style={{ cursor: "pointer" }}>
                <img src="/src/assets/favicons/account.png" alt="Аккаунт" />
              </li>
            )}
          </ul>
          <div className="burger-menu" onClick={toggleMenu}>
            <div className={`burger-line ${menuOpen ? "close" : ""}`}></div>
            <div className={`burger-line ${menuOpen ? "close" : ""}`}></div>
            <div className={`burger-line ${menuOpen ? "close" : ""}`}></div>
          </div>
        </nav>
        {pathname === "/" && (
          <div className="header-img">
            <img
              src="/src/assets/hero/hero-logo.png"
              srcSet="/src/assets/hero/hero-logo@2x.png 2x"
              alt="BodyShape"
            />
          </div>
        )}
      </div>
    </header>
  );
}
