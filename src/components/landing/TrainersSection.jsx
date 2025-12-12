import React from "react";


const trainers = [
  { name: "ВАСИЛИЙ", img:"/src/assets/trainers/trainer-01.jpg" },
  { name: "АННА", img: "/src/assets/trainers/trainer-02.jpg" },
  { name: "СЕРГЕЙ", img: "/src/assets/trainers/trainer-03.jpg" },
  { name: "ГЕОРГИЙ", img: "/src/assets/trainers/trainer-04.jpg" },
  { name: "АЛЕКСАНДР", img: "/src/assets/trainers/trainer-05.jpg" },
  { name: "ВАЛЕНТИНА", img: "/src/assets/trainers/trainer-06.jpg" },
  { name: "ПОЛИНА", img: "/src/assets/trainers/trainer-07.jpg" },
  { name: "АМИНА", img: "/src/assets/trainers/trainer-08.jpg" },
];

const TrainersSection = () => {
  return (
    <section id="section">
      <div className="container">
        <header className="section-header">
          <h2 className="section-title">ПЕРСОНАЛЬНЫЕ ТРЕНЕРА</h2>
          <p>
            В нашей команде профессиональные тренеры, которые помогут вам достичь ваших фитнес-целей.
            Индивидуальный подход, мотивация и поддержка на каждом этапе вашего пути к успеху.
          </p>
        </header>
        <div className="section-trainers-grid">
          {trainers.map((trainer) => (
            <a href="#!" key={trainer.name} className="card-trainer">
              <div className="card-trainer-name">{trainer.name}</div>
              <img
                className="card-trainer-img"
                src={trainer.img}
                alt={trainer.name}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainersSection;
