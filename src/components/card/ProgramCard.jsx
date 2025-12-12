import React from "react";
import "../../styles/programs/ProgramCard.css";

const ProgramCard = ({ name, description, price, image }) => (
  <div className="program-card">
    <img className="program-img" src={image || "https://via.placeholder.com/320x240?text=Нет+фото"} alt={name || "Программа"} />
    <div className="program-info">
      <h2 className="program-name">{name || "Нет названия"}</h2>
      <p className="program-desc">{description || "Нет описания"}</p>
      <div className="program-footer">
        <span className="program-price">{price !== undefined ? `${price}₽` : "Нет цены"}</span>
      </div>
    </div>
  </div>
);

export default ProgramCard;
