import React from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../hooks/reduxHooks";
import { deleteTrainer } from "../../store/thunks/trainersThunks";
import { openModal } from "../../store/slices/uiSlice";
import "../../styles/trainers/TrainerCard.css";

const TrainerCard = ({ trainer, onClick, isAdmin }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleEdit = (e) => {
    e.stopPropagation();
    dispatch(openModal({ type: "edit", data: trainer }));
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (window.confirm(`Удалить тренера ${trainer.name}?`)) {
      try {
        await dispatch(deleteTrainer(trainer.id)).unwrap();
        alert("Тренер успешно удален");
      } catch (error) {
        alert("Ошибка при удалении тренера");
      }
    }
  };

  const handleBooking = (e) => {
    e.stopPropagation();
    navigate(`/booking/${trainer.id}`);
  };

  return (
    <div className="trainer-card" onClick={() => onClick(trainer)}>
      <div className="trainer-photo">
        <img src={trainer.photo} alt={trainer.name} />
      </div>
      <div className="trainer-info">
        <h3>{trainer.name}</h3>
        <p>{trainer.description}</p>

        {trainer.sections && trainer.sections.length > 0 && (
          <div className="trainer-sections">
            <h4>Секции:</h4>
            <ul>
              {trainer.sections.map((section, index) => (
                <li key={index}>{section}</li>
              ))}
            </ul>
          </div>
        )}

        <button className="btn-booking" onClick={handleBooking}>
          Записаться
        </button>
      </div>

      {isAdmin && (
        <div className="trainer-actions">
          <button
            className="btn-edit"
            onClick={handleEdit}
            title="Редактировать"
          >
            ✏️
          </button>
          <button className="btn-delete" onClick={handleDelete} title="Удалить">
            🗑️
          </button>
        </div>
      )}
    </div>
  );
};

export default TrainerCard;
