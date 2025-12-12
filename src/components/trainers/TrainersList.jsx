import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { fetchTrainers } from "../../store/thunks/trainersThunks";
import {
  setSelectedTrainer,
  setFilter,
  setSortBy,
} from "../../store/slices/trainersSlice";
import { createSelector } from "@reduxjs/toolkit";
import TrainerCard from "./TrainerCard";
import TrainerFilter from "./TrainerFilter";
import "../../styles/trainers/TrainerList.css";

const selectFilteredTrainers = createSelector(
  [
    (state) => state.trainers.items,
    (state) => state.trainers.filter,
    (state) => state.trainers.sortBy,
  ],
  (items, filter, sortBy) => {
    let filtered = items;

    if (filter) {
      filtered = filtered.filter((trainer) =>
        trainer.name.toLowerCase().includes(filter.toLowerCase())
      );
    }

    if (sortBy === "name") {
      filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "id") {
      filtered = [...filtered].sort((a, b) => a.id - b.id);
    }

    return filtered;
  }
);

const TrainersList = () => {
  const dispatch = useAppDispatch();
  const trainers = useAppSelector(selectFilteredTrainers);
  const { loading, error, filter, sortBy } = useAppSelector(
    (state) => state.trainers
  );
  const { isAdmin } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchTrainers());
  }, [dispatch]);

  const handleTrainerClick = (trainer) => {
    dispatch(setSelectedTrainer(trainer));
  };

  const handleFilterChange = (value) => {
    dispatch(setFilter(value));
  };

  const handleSortChange = (value) => {
    dispatch(setSortBy(value));
  };

  if (loading) {
    return (
      <div className="trainers-loading">
        <div className="spinner"></div>
        <p>Загрузка тренеров...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="trainers-error">
        <p>Ошибка: {error}</p>
        <button onClick={() => dispatch(fetchTrainers())}>
          Попробовать снова
        </button>
      </div>
    );
  }

  return (
    <div className="trainers-container">
      <h1>Наши тренеры</h1>

      <TrainerFilter
        filter={filter}
        sortBy={sortBy}
        onFilterChange={handleFilterChange}
        onSortChange={handleSortChange}
      />

      {trainers.length === 0 ? (
        <p className="no-trainers">Тренеры не найдены</p>
      ) : (
        <div className="trainers-grid">
          {trainers.map((trainer) => (
            <TrainerCard
              key={trainer.id}
              trainer={trainer}
              onClick={handleTrainerClick}
              isAdmin={isAdmin}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TrainersList;
