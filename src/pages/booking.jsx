import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm, FormProvider } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAppDispatch, useAppSelector } from "../components/hooks/reduxHooks";
import { fetchTrainers } from "../store/thunks/trainersThunks";
import { createBooking } from "../store/thunks/bookingsThunks";
import TextInput from "../components/inputs/TextInput";
import "../styles/trainers/booking.css";

const schema = yup.object().shape({
  clientName: yup.string().required("Имя обязательно"),
  clientEmail: yup
    .string()
    .email("Невалидный email")
    .required("Email обязателен"),
  clientPhone: yup.string().required("Телефон обязателен"),
  prepayment: yup
    .number()
    .typeError("Введите число")
    .min(500, "Минимальная предоплата 500 руб")
    .required("Предоплата обязательна"),
});

const Booking = () => {
  const { trainerId } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { items: trainers, loading } = useAppSelector(
    (state) => state.trainers
  );
  const { user } = useAppSelector((state) => state.auth);

  const [selectedSection, setSelectedSection] = useState("");
  const [trainer, setTrainer] = useState(null);

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      clientName: user?.name || "",
      clientEmail: user?.email || "",
      clientPhone: user?.phone || "",
      prepayment: 1000,
    },
  });

  useEffect(() => {
    if (trainers.length === 0) {
      dispatch(fetchTrainers());
    }
  }, [dispatch, trainers.length]);

  useEffect(() => {
    const foundTrainer = trainers.find((t) => t.id === parseInt(trainerId));
    setTrainer(foundTrainer);
    if (foundTrainer?.sections?.length > 0) {
      setSelectedSection(foundTrainer.sections[0]);
    }
  }, [trainerId, trainers]);

  const onSubmit = async (data) => {
    if (!selectedSection) {
      alert("Выберите секцию");
      return;
    }

    const bookingData = {
      trainerId: parseInt(trainerId),
      trainerName: trainer.name,
      section: selectedSection,
      clientName: data.clientName,
      clientEmail: data.clientEmail,
      clientPhone: data.clientPhone,
      prepayment: data.prepayment,
    };

    try {
      await dispatch(createBooking(bookingData)).unwrap();
      alert("Запись успешно создана! Ожидайте подтверждения от тренера.");
      navigate("/trainers");
    } catch (error) {
      alert("Ошибка при создании записи: " + error);
    }
  };

  if (loading || !trainer) {
    return (
      <div className="booking-loading">
        <div className="spinner"></div>
        <p>Загрузка...</p>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="booking-container">
        <h1>Запись к тренеру</h1>

        <div className="booking-trainer-info">
          <img src={trainer.photo} alt={trainer.name} />
          <div>
            <h2>{trainer.name}</h2>
            <p>{trainer.description}</p>
          </div>
        </div>

        <FormProvider {...methods}>
          <form
            onSubmit={methods.handleSubmit(onSubmit)}
            className="booking-form"
          >
            <div className="form-section">
              <h3>Выберите секцию</h3>
              <div className="sections-list">
                {trainer.sections?.map((section, index) => (
                  <label key={index} className="section-option">
                    <input
                      type="radio"
                      name="section"
                      value={section}
                      checked={selectedSection === section}
                      onChange={(e) => setSelectedSection(e.target.value)}
                    />
                    <span>{section}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="form-section">
              <h3>Ваши данные</h3>

              <TextInput
                name="clientName"
                label="Ваше имя"
                type="text"
                placeholder="Иван Иванов"
              />

              <TextInput
                name="clientEmail"
                label="Email"
                type="email"
                placeholder="ivan@example.com"
              />

              <TextInput
                name="clientPhone"
                label="Телефон"
                type="text"
                placeholder="+7 (999) 123-45-67"
              />
            </div>

            <div className="form-section">
              <h3>Предоплата</h3>

              <TextInput
                name="prepayment"
                label="Сумма предоплаты (руб.)"
                type="number"
                placeholder="1000"
              />

              <p className="prepayment-note">
                Минимальная предоплата: 500 руб. <br />
                Оставшуюся сумму можно внести на первом занятии.
              </p>
            </div>

            <button type="submit" className="btn-submit-booking">
              Оплатить и записаться
            </button>

            <button
              type="button"
              className="btn-cancel-booking"
              onClick={() => navigate("/trainers")}
            >
              Отмена
            </button>
          </form>
        </FormProvider>
      </div>
    </div>
  );
};

export default Booking;
