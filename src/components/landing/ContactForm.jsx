// components/ContactForm.jsx
import React from "react";

const ContactForm = () => {
  return (
    <section id="contact" className="contacts">
      <div className="container container-contact">
        <h2 className="contacts-title">НАПИСАТЬ НАМ</h2>

        <form action="" className="form">
          <div className="form-group">
            <label htmlFor="name" className="label">Ваше имя</label>
            <input id="name" type="text" className="input" />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="label">E-mail</label>
            <input id="email" type="email" className="input" />
          </div>

          <div className="form-group">
            <label htmlFor="message" className="label">Сообщение</label>
            <textarea id="message" className="textarea"></textarea>
          </div>

          <button type="submit" className="button">Отправить</button>
        </form>

      </div>
    </section>
  );
};

export default ContactForm;
