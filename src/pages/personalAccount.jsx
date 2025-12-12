import { useLocation } from "react-router-dom";

const Acc = (props) => {
  const location = useLocation();
  const { userEmail, userPhone } = location.state || {};
  return (
    <div className="profile-container">
      <h1>Личный кабинет</h1>
      <div className="profile-card">
        <div className="card-section">
          <h2>Мой профиль</h2>
          <p>Ваша почта: {userEmail}</p>
          <p>Номер телефона: {userPhone}</p>
        </div>
        <div className="card-section">
          <h2>Тренировки</h2>
          <p>Здесь будет информация о тренировках.</p>
        </div>
      </div>
    </div>
  );
};

export default Acc;
