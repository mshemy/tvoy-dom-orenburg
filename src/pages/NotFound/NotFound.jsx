import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft } from 'lucide-react';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found-page">
      <div className="container">
        <div className="not-found-card animate-fade-in">
          <div className="not-found-icon">
            <Compass size={44} />
          </div>
          <span className="not-found-code">Ошибка 404</span>
          <h1 className="not-found-title">Страница не найдена</h1>
          <p className="not-found-desc">
            Запрашиваемая страница не существует или была перемещена. Вы можете вернуться на
            главную страницу агентства «Твой дом» или перейти в каталог недвижимости Оренбурга.
          </p>
          <div className="not-found-actions">
            <Link to="/" className="btn btn-primary">
              <ArrowLeft size={16} /> На главную страницу
            </Link>
            <Link to="/catalog" className="btn btn-outline">
              Каталог недвижимости
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
