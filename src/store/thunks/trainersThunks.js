import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:5000/trainers";

export const fetchTrainers = createAsyncThunk(
  "trainers/fetchTrainers",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(API_URL);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Не удалось загрузить тренеров"
      );
    }
  }
);

export const addTrainer = createAsyncThunk(
  "trainers/addTrainer",
  async (trainerData, { rejectWithValue }) => {
    try {
      const response = await axios.post(API_URL, trainerData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Не удалось добавить тренера"
      );
    }
  }
);

export const updateTrainer = createAsyncThunk(
  "trainers/updateTrainer",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Не удалось обновить данные тренера"
      );
    }
  }
);

export const deleteTrainer = createAsyncThunk(
  "trainers/deleteTrainer",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Не удалось удалить тренера"
      );
    }
  }
);
