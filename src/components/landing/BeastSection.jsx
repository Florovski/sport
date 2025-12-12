// components/BeastSection.jsx
import React from "react";

const BeastSection = () => {
  return (
    <section id="beast" className="section-beast">
      <div className="container">
        <h2 className="section-beast-title">РЕЖИМ ЗВЕРЯ</h2>
        <div className="section-beast-desc">
          <p>
            Ультраинтенсивные тренировки для тех, кто стремится выйти за пределы своих возможностей. Силовые и кардиотренировки высокой интенсивности помогут развить выносливость, мощь и непоколебимую уверенность в себе.
          </p>
        </div>
        <div className="section-beast-btn-wrapper">
          <a href="#!" className="button">ЗАПИСАТЬСЯ</a>
        </div>
      </div>
    </section>
  );
};

export default BeastSection;
