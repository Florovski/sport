import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { addTrainer, updateTrainer } from "../../store/thunks/trainersThunks";
import { closeModal } from "../../store/slices/uiSlice";
import "../../styles/trainers/TrainerModal.css";

const TrainerModal = () => {
  const dispatch = useAppDispatch();
  const { modal } = useAppSelector((state) => state.ui);
  const { register, handleSubmit, reset, setValue } = useForm();

  useEffect(() => {
    if (modal.data) {
      setValue("name", modal.data.name);
      setValue("photo", modal.data.photo);
      setValue("description", modal.data.description);
    } else {
      reset();
    }
  }, [modal.data, setValue, reset]);

  const onSubmit = async (data) => {
    try {
      if (modal.type === "edit") {
        await dispatch(updateTrainer({ id: modal.data.id, data })).unwrap();
        alert("Тренер успешно обновлен");
      } else {
        await dispatch(addTrainer(data)).unwrap();
        alert("Тренер успешно добавлен");
      }
      dispatch(closeModal());
      reset();
    } catch (error) {
      alert("Ошибка при сохранении данных");
    }
  };

  if (!modal.isOpen) return null;

  return (
    <div className="modal-overlay" onClick={() => dispatch(closeModal())}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>
          {modal.type === "edit" ? "Редактировать тренера" : "Добавить тренера"}
        </h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Имя тренера:</label>
            <input
              type="text"
              {...register("name", { required: true })}
              placeholder="Введите имя"
            />
          </div>

          <div className="form-group">
            <label>URL фотографии:</label>
            <input
              type="text"
              {...register("photo", { required: true })}
              placeholder="https://example.com/photo.jpg"
            />
          </div>

          <div className="form-group">
            <label>Описание:</label>
            <textarea
              {...register("description", { required: true })}
              placeholder="Краткое описание тренера"
              rows="4"
            />
          </div>

          <div className="modal-actions">
            <button type="submit" className="btn-save">
              Сохранить
            </button>
            <button
              type="button"
              className="btn-cancel"
              onClick={() => dispatch(closeModal())}
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TrainerModal;
