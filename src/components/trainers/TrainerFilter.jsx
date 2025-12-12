import React from "react";
import "../../styles/trainers/TrainerFilter.css";

const TrainerFilter = ({ filter, sortBy, onFilterChange, onSortChange }) => {
  return (
    <div className="trainer-filter">
      <div className="filter-group">
        <label htmlFor="search">Поиск по имени:</label>
        <input
          id="search"
          type="text"
          value={filter}
          onChange={(e) => onFilterChange(e.target.value)}
          placeholder="Введите имя тренера..."
        />
      </div>

      <div className="filter-group">
        <label htmlFor="sort">Сортировка:</label>
        <select
          id="sort"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="id">По умолчанию</option>
          <option value="name">По имени</option>
        </select>
      </div>
    </div>
  );
};

export default TrainerFilter;
