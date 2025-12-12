import React, { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import {
  fetchBookings,
  updateBookingStatus,
  deleteBooking,
} from "../../store/thunks/bookingsThunks";
import "../../styles/trainers/BookingsAdmin.css";

const BookingsAdmin = () => {
  const dispatch = useAppDispatch();
  const { items: bookings, loading } = useAppSelector(
    (state) => state.bookings
  );

  const { isAdmin: contextIsAdmin } = useAuth();
  const { isAdmin: reduxIsAdmin } = useAppSelector((state) => state.auth);

  const isAdmin = contextIsAdmin || reduxIsAdmin;

  useEffect(() => {
    if (isAdmin) {
      dispatch(fetchBookings());
    }
  }, [dispatch, isAdmin]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await dispatch(updateBookingStatus({ id, status: newStatus })).unwrap();
      alert("Статус обновлен");
    } catch (error) {
      alert("Ошибка обновления статуса");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Удалить эту запись?")) {
      try {
        await dispatch(deleteBooking(id)).unwrap();
        alert("Запись удалена");
      } catch (error) {
        alert("Ошибка удаления записи");
      }
    }
  };

  const getStatusLabel = (status) => {
    const labels = {
      pending: "Ожидает подтверждения",
      confirmed: "Подтверждена",
      cancelled: "Отменена",
    };
    return labels[status] || status;
  };

  const getStatusClass = (status) => {
    return `status-badge status-${status}`;
  };

  if (!isAdmin) {
    return (
      <div className="admin-access-denied">
        <h2>Доступ запрещен</h2>
        <p>Только администратор может просматривать записи</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bookings-loading">
        <div className="spinner"></div>
        <p>Загрузка записей...</p>
      </div>
    );
  }

  return (
    <div className="bookings-admin">
      <h1>Управление записями клиентов</h1>

      <div className="bookings-stats">
        <div className="stat-card">
          <span className="stat-number">{bookings.length}</span>
          <span className="stat-label">Всего записей</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">
            {bookings.filter((b) => b.status === "pending").length}
          </span>
          <span className="stat-label">Ожидают</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">
            {bookings.filter((b) => b.status === "confirmed").length}
          </span>
          <span className="stat-label">Подтверждены</span>
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="no-bookings">
          <p>Записей пока нет</p>
        </div>
      ) : (
        <div className="bookings-table-container">
          <table className="bookings-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Дата создания</th>
                <th>Клиент</th>
                <th>Контакты</th>
                <th>Тренер</th>
                <th>Секция</th>
                <th>Предоплата</th>
                <th>Статус</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.id}</td>
                  <td>
                    {new Date(booking.createdAt).toLocaleDateString("ru-RU")}
                  </td>
                  <td>{booking.clientName}</td>
                  <td>
                    <div className="contact-info">
                      <div>{booking.clientEmail}</div>
                      <div>{booking.clientPhone}</div>
                    </div>
                  </td>
                  <td>{booking.trainerName}</td>
                  <td>{booking.section}</td>
                  <td className="prepayment">{booking.prepayment} ₽</td>
                  <td>
                    <span className={getStatusClass(booking.status)}>
                      {getStatusLabel(booking.status)}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      {booking.status === "pending" && (
                        <button
                          className="btn-confirm"
                          onClick={() =>
                            handleStatusChange(booking.id, "confirmed")
                          }
                          title="Подтвердить"
                        >
                          v
                        </button>
                      )}
                      {booking.status !== "cancelled" && (
                        <button
                          className="btn-cancel"
                          onClick={() =>
                            handleStatusChange(booking.id, "cancelled")
                          }
                          title="Отменить"
                        >
                          -
                        </button>
                      )}
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(booking.id)}
                        title="Удалить"
                      >
                        У
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default BookingsAdmin;
