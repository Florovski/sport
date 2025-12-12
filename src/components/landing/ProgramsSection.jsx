import React from 'react';
import '../../styles/blocks/card-group.module.css'; // Подключите CSS файл

const GroupsSection = () => {
  const groups = [
    { id: 1, title: 'тренировки', image: '/src/assets/groups/program-01.jpg' },
    { id: 2, title: 'КРОССФИТ', image: '/src/assets/groups/program-02.jpg' },
    { id: 3, title: 'ПИЛАТЕС', image: '/src/assets/groups/program-03.jpg' },
    { id: 4, title: 'АЭРОБИКА', image: '/src/assets/groups/program-04.jpg' },
    { id: 5, title: 'ВЫНОСЛИВОСТЬ', image: '/src/assets/groups/program-05.jpg' },
    { id: 6, title: 'ВЫСТУПЛЕНИЯ', image: '/src/assets/groups/program-06.jpg' },
    { id: 7, title: 'ФИТНЕС', image: '/src/assets/groups/program-07.jpg' },
    { id: 8, title: 'РЕЛЬЕФ', image: '/src/assets/groups/program-08.jpg' },
  ];

  return (
    <section className="section">
      <div className="container">
        <header className="section-header section-header-groups">
          <h2 className="section-title">ПРОГРАММЫ И СЕКЦИИ</h2>
          <p>Разнообразные тренировки и занятия для всех уровней подготовки.</p>
        </header>

        <div className="section-groups-grid">
          {groups.map((group) => (
            <a href="#!" key={group.id} className="card-group">
              <img
                src={group.image}
                //srcSet={`${group.image}@2x.jpg 2x`}
                alt={group.title}
                className="card-group-img"
              />
              <h3 className="card-group-title">{group.title}</h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GroupsSection;