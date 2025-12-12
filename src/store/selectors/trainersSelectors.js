import { createSelector } from "@reduxjs/toolkit";

const selectTrainersState = (state) => state.trainers;
const selectTrainersItems = (state) => state.trainers.items;
const selectTrainersFilter = (state) => state.trainers.filter;
const selectTrainersSortBy = (state) => state.trainers.sortBy;

export const selectTrainersCount = createSelector(
  [selectTrainersItems],
  (items) => items.length
);

export const selectFilteredAndSortedTrainers = createSelector(
  [selectTrainersItems, selectTrainersFilter, selectTrainersSortBy],
  (items, filter, sortBy) => {
    let result = items;

    if (filter) {
      result = result.filter((trainer) =>
        trainer.name.toLowerCase().includes(filter.toLowerCase())
      );
    }

    if (sortBy === "name") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "id") {
      result = [...result].sort((a, b) => a.id - b.id);
    }

    return result;
  }
);

export const selectTrainerById = (trainerId) =>
  createSelector([selectTrainersItems], (items) =>
    items.find((trainer) => trainer.id === trainerId)
  );
