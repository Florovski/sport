import React from "react";
import { useAppSelector } from "../components/hooks/reduxHooks";
import { openModal } from "../store/slices/uiSlice";
import { useAppDispatch } from "../components/hooks/reduxHooks";
import TrainersList from "../components/trainers/TrainersList";
import TrainerModal from "../components/trainers/TrainerModal";

const Trainers = () => {
  const dispatch = useAppDispatch();
  const { isAdmin } = useAppSelector((state) => state.auth);

  const handleAddTrainer = () => {
    dispatch(openModal({ type: "add", data: null }));
  };

  return (
    <div className="trainers-page">
      {isAdmin && (
        <div className="admin-panel">
          <button className="btn-add-trainer" onClick={handleAddTrainer}>
            ➕ Добавить тренера
          </button>
        </div>
      )}
      <TrainersList />
      <TrainerModal />
    </div>
  );
};

export default Trainers;
