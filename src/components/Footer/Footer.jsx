import React from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  Award
} from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand & Mission */}
          <div className="footer-col footer-brand-col">
            <Link to="/" className="footer-logo">
              <div className="footer-logo-icon">
                <Home size={22} />
              </div>
              <div className="footer-logo-text">
                <span className="footer-brand-name">ТВОЙ ДОМ</span>
                <span className="footer-brand-sub">Оренбург • Риелторское агентство</span>
              </div>
            </Link>
            <p className="footer-description">
              Профессиональный сервис покупки, продажи и аренды жилой, загородной и коммерческой
              недвижимости во всех районах Оренбурга и Оренбургского района. Полное юридическое
              сопровождение и безопасность каждой сделки.
            </p>
            <div className="footer-badges">
              <div className="footer-badge-item">
                <ShieldCheck size={18} className="footer-badge-icon" />
                <span>Страхование сделок до 25 млн ₽</span>
              </div>
              <div className="footer-badge-item">
                <Award size={18} className="footer-badge-icon" />
                <span>Член Российской Гильдии Риелторов</span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="footer-col">
            <h4 className="footer-heading">Навигация</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Главная страница</Link>
              </li>
              <li>
                <Link to="/catalog">Каталог недвижимости</Link>
              </li>
              <li>
                <Link to="/about">О компании «Твой дом»</Link>
              </li>
              <li>
                <Link to="/contacts">Контакты и офисы</Link>
              </li>
              <li>
                <Link to="/login">Вход в личный кабинет</Link>
              </li>
              <li>
                <Link to="/register">Регистрация клиента / риелтора</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Orenburg Districts & Categories */}
          <div className="footer-col">
            <h4 className="footer-heading">Недвижимость Оренбурга</h4>
            <ul className="footer-links">
              <li>
                <Link to="/catalog?type=apartment">Квартиры в новостройках и вторичке</Link>
              </li>
              <li>
                <Link to="/catalog?type=cottage">Коттеджи в пос. Пригородный и Ростоши</Link>
              </li>
              <li>
                <Link to="/catalog?type=house">Семейные дома в КП «Экодолье»</Link>
              </li>
              <li>
                <Link to="/catalog?type=commercial">Коммерческая недвижимость СВЖР и Центр</Link>
              </li>
              <li>
                <Link to="/catalog?district=Ленинский">Ленинский район (ул. Чкалова, Дубки)</Link>
              </li>
              <li>
                <Link to="/catalog?district=Центральный">Исторический центр (ул. Советская)</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Orenburg Contacts */}
          <div className="footer-col">
            <h4 className="footer-heading">Офисы в Оренбурге</h4>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <MapPin size={18} className="footer-contact-icon" />
                <div>
                  <strong>Центральный офис:</strong>
                  <p>460000, г. Оренбург, ул. Советская, д. 48, 2 этаж</p>
                </div>
              </div>
              <div className="footer-contact-item">
                <MapPin size={18} className="footer-contact-icon" />
                <div>
                  <strong>Офис в СВЖР:</strong>
                  <p>460052, г. Оренбург, ул. Салмышская, д. 67/1</p>
                </div>
              </div>
              <div className="footer-contact-item">
                <Phone size={18} className="footer-contact-icon" />
                <div>
                  <a href="tel:+73532448810" className="footer-phone">
                    +7 (3532) 44-88-10
                  </a>
                  <p>Ежедневно с 09:00 до 21:00</p>
                </div>
              </div>
              <div className="footer-contact-item">
                <Mail size={18} className="footer-contact-icon" />
                <div>
                  <a href="mailto:info@tvoydom56.ru">info@tvoydom56.ru</a>
                </div>
              </div>
            </div>
            <Link to="/contacts" className="footer-cta-link">
              Заказать обратный звонок <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Риелторское агентство «Твой дом» (г. Оренбург). Все права защищены.</p>
          <div className="footer-bottom-links">
            <Link to="/about">Политика конфиденциальности</Link>
            <Link to="/contacts">Пользовательское соглашение</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
