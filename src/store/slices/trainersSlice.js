import { createSlice } from "@reduxjs/toolkit";
import {
  fetchTrainers,
  addTrainer,
  updateTrainer,
  deleteTrainer,
} from "../thunks/trainersThunks";

const initialState = {
  items: [],
  selectedTrainer: null,
  loading: false,
  error: null,
  filter: "",
  sortBy: "name",
};

const trainersSlice = createSlice({
  name: "trainers",
  initialState,
  reducers: {
    setSelectedTrainer: (state, action) => {
      state.selectedTrainer = action.payload;
    },
    clearSelectedTrainer: (state) => {
      state.selectedTrainer = null;
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    clearFilter: (state) => {
      state.filter = "";
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    resetTrainersState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTrainers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTrainers.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.error = null;
      })
      .addCase(fetchTrainers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка загрузки тренеров";
      })

      .addCase(addTrainer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addTrainer.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
        state.error = null;
      })
      .addCase(addTrainer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка добавления тренера";
      })

      .addCase(updateTrainer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTrainer.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex(
          (trainer) => trainer.id === action.payload.id
        );
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        state.error = null;
      })
      .addCase(updateTrainer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка обновления тренера";
      })

      .addCase(deleteTrainer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTrainer.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter(
          (trainer) => trainer.id !== action.payload
        );
        if (state.selectedTrainer?.id === action.payload) {
          state.selectedTrainer = null;
        }
        state.error = null;
      })
      .addCase(deleteTrainer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка удаления тренера";
      });
  },
});

export const {
  setSelectedTrainer,
  clearSelectedTrainer,
  setFilter,
  clearFilter,
  setSortBy,
  clearError,
  resetTrainersState,
} = trainersSlice.actions;

export default trainersSlice.reducer;
