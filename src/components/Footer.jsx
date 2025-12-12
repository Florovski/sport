import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <ul className="footer-socials">
          <li>
            <a href="#!">
              <img src="/src/assets/socials/vk.svg" alt="Social" />
            </a>
          </li>
          <li>
            <a href="#!">
              <img src="/src/assets/socials/rutube.svg" alt="Social" />
            </a>
          </li>
          <li>
            <a href="#!">
              <img src="/src/assets/socials/dzen.svg" alt="Social" />
            </a>
          </li>
          <li>
            <a href="#!">
              <img src="/src/assets/socials/telegram.svg" alt="Social" />
            </a>
          </li>
        </ul>
        <div className="footer-contacts">
          <address className="footer-contacts-col">
            г. Барнаул, ул. Ленина, д. 46
            <br />
            Россия, 656001
          </address>
          <p className="footer-contacts-col">
            Телефон: <a href="tel:+78001234567">+7 (888) 88 88 888</a>
            <br />
            Email: <a href="mailto:bodyshape@mail.ru">bodyshape@mail.ru</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
