import React from "react";
import { useForm, FormProvider } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import TextInput from "../inputs/TextInput";
import { useAuth } from "../context/AuthContext";
import { useAppDispatch } from "../hooks/reduxHooks";
import { loginSuccess } from "../../store/slices/authSlice";
import "../../styles/auth/auth.css";

const schema = yup.object().shape({
  email: yup.string().email("Невалидный email").required("Email обязателен"),
  password: yup
    .string()
    .min(6, "Минимум 6 символов")
    .required("Пароль обязателен"),
  phone: yup.string(),
});

function AuthForm({ onSuccess }) {
  const methods = useForm({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { login } = useAuth();

  const onSubmit = (data) => {
    login(data);
    dispatch(loginSuccess(data));

    if (onSuccess) onSuccess();
    navigate("/news");
  };

  return (
    <div className="auth-page">
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)} className="auth-form">
          <h2>Авторизация</h2>

          <TextInput
            name="email"
            label="Email"
            type="email"
            placeholder="Введите email"
          />

          <TextInput
            name="password"
            label="Пароль"
            type="password"
            placeholder="Введите пароль"
          />

          <TextInput
            name="phone"
            label="Телефон (для админа)"
            type="text"
            placeholder="88005553535"
          />

          <button type="submit" className="auth-button">
            Войти
          </button>
        </form>
      </FormProvider>
    </div>
  );
}

export default AuthForm;
