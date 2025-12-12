import React from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom'; // импортируем useNavigate
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import TextInput from '../inputs/TextInput';
import '../../styles/registration/registration.css';

const schema = yup.object().shape({
  name: yup.string().required('Имя обязательно'),
  email: yup.string().email('Невалидный email').required('Email обязателен'),
  password: yup.string().min(6, 'Минимум 6 символов').required('Пароль обязателен'),
});

function RegistrationForm() {
  const methods = useForm({ resolver: yupResolver(schema) });
  const navigate = useNavigate(); // создаём навигатор

  const onSubmit = (data) => {
    console.log('Форма регистрации отправлена:', data);
    // Логика отправки данных на сервер

    // После успешной регистрации, перенаправляем пользователя на страницу авторизации
    navigate('/auth'); // переход на страницу авторизации
  };

  return (
    <div className="registration-container">
      <h1>Регистрация</h1>
      <FormProvider {...methods}>
        <form className="registration-form" onSubmit={methods.handleSubmit(onSubmit)}>
          <TextInput register={methods.register} name="name" label="Ваше имя" />
          <TextInput register={methods.register} name="email" label="E-mail" type="email" />
          <TextInput register={methods.register} name="password" label="Пароль" type="password" />
          
          <button type="submit" className="register-button">Зарегистрироваться</button>
          <p>Уже есть аккаунт? <Link to="/auth" className="login-link">Войти</Link></p>
        </form>
      </FormProvider>
    </div>
  );
}

export default RegistrationForm;
