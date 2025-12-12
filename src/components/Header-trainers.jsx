import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

export default function HeaderTrainer() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleAccountClick = () => {
    if (user) {
      navigate('/personalAccount', {
        state: {
          userEmail: user.email,
          userPhone: user.phone || 'Не указан',
        },
      });
    } else {
      navigate('/reg');
    }
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className="container">
      <nav className="header-row">
        <Link to="/" className="header-logo">
          <img
            src="/src/assets/hero/logo.png"
            srcSet="/src/assets/hero/logo@2x.png 2x"
            alt="BodyShape"
          />
        </Link>
        <ul className={`header-nav ${menuOpen ? 'open' : ''}`}>
          <li><Link to='/trainers'>Инструкторы</Link></li>
          <li><Link to='/programs'>Секции</Link></li>
          <li><Link to='/news'>Новости</Link></li>
          <li><a href="#contact">Контакты</a></li>
          <li onClick={handleAccountClick} style={{ cursor: 'pointer' }}>
            <img src="/src/assets/favicons/account.png" alt="Аккаунт" />
          </li>
        </ul>
        <div className="burger-menu" onClick={toggleMenu}>
          <div className={`burger-line ${menuOpen ? 'close' : ''}`}></div>
          <div className={`burger-line ${menuOpen ? 'close' : ''}`}></div>
          <div className={`burger-line ${menuOpen ? 'close' : ''}`}></div>
        </div>
      </nav>
    </div>
  );
}
