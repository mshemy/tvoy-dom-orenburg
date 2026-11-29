import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  ShieldCheck,
  Award,
  Clock,
  Building2,
  MapPin,
  Phone,
  CheckCircle2,
  KeyRound,
  Scale,
  Percent,
  Sparkles
} from 'lucide-react';
import PropertyCard from '../../components/PropertyCard/PropertyCard';
import YandexMap from '../../components/YandexMap/YandexMap';
import DataState from '../../components/DataState/DataState';
import PropertyQuiz from '../../components/PropertyQuiz/PropertyQuiz';
import {
  ORENBURG_DISTRICTS,
  PROPERTY_TYPES,
  DEAL_TYPES
} from '../../data/propertiesData';
import './Home.css';

const Home = ({
  properties = [],
  favorites = [],
  onToggleFavorite,
  onSubmitCallback,
  isLoading = false,
  loadError = null,
  onRetry
}) => {
  const navigate = useNavigate();

  const [heroSearch, setHeroSearch] = useState({
    dealType: '',
    type: '',
    district: '',
    maxPrice: ''
  });

  const [consultForm, setConsultForm] = useState({
    name: '',
    phone: '',
    district: 'Ленинский',
    goal: 'Покупка квартиры / дома'
  });
  const [consultSubmitted, setConsultSubmitted] = useState(false);

  const handleHeroSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (heroSearch.dealType) params.set('dealType', heroSearch.dealType);
    if (heroSearch.type) params.set('type', heroSearch.type);
    if (heroSearch.district) params.set('district', heroSearch.district);
    if (heroSearch.maxPrice) params.set('maxPrice', heroSearch.maxPrice);
    navigate(`/catalog?${params.toString()}`);
  };

  const activeProperties = properties.filter((p) => p.status === 'active');
  const featuredProperties = activeProperties.slice(0, 6);

  const handleConsultSubmit = (e) => {
    e.preventDefault();
    if (!consultForm.name.trim() || !consultForm.phone.trim()) return;
    if (onSubmitCallback) {
      onSubmitCallback(consultForm);
    }
    setConsultSubmitted(true);
    setConsultForm({
      name: '',
      phone: '',
      district: 'Ленинский',
      goal: 'Покупка квартиры / дома'
    });
  };

  return (
    <div className="home-page">
      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <span className="hero-eyebrow">
              Риелторское агентство «Твой дом» • Оренбург
            </span>

            <h1 className="hero-title">
              Искусство находить идеальную недвижимость в <span>Оренбурге</span>
            </h1>

            <p className="hero-subtitle">
              Проверенные квартиры, загородные коттеджи в Пригородном и Ростошах, а также
              коммерческие объекты с полным юридическим сопровождением.
            </p>

            {/* Clean Single-Row Hero Search Bar */}
            <form className="hero-search-panel" onSubmit={handleHeroSearchSubmit}>
              <div className="hero-search-fields">
                <div className="hero-field">
                  <label>Тип сделки</label>
                  <select
                    value={heroSearch.dealType}
                    onChange={(e) => setHeroSearch({ ...heroSearch, dealType: e.target.value })}
                  >
                    <option value="">Любая сделка</option>
                    {DEAL_TYPES.map((dt) => (
                      <option key={dt.value} value={dt.value}>
                        {dt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="hero-field">
                  <label>Тип недвижимости</label>
                  <select
                    value={heroSearch.type}
                    onChange={(e) => setHeroSearch({ ...heroSearch, type: e.target.value })}
                  >
                    <option value="">Все типы</option>
                    {PROPERTY_TYPES.map((pt) => (
                      <option key={pt.value} value={pt.value}>
                        {pt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="hero-field">
                  <label>Район Оренбурга</label>
                  <select
                    value={heroSearch.district}
                    onChange={(e) => setHeroSearch({ ...heroSearch, district: e.target.value })}
                  >
                    <option value="">Весь Оренбург</option>
                    {ORENBURG_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="hero-field">
                  <label>Бюджет до, ₽</label>
                  <input
                    type="number"
                    placeholder="Например: 15 000 000"
                    value={heroSearch.maxPrice}
                    onChange={(e) => setHeroSearch({ ...heroSearch, maxPrice: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-gold hero-submit-btn">
                  <Search size={18} />
                  <span>Найти</span>
                </button>
              </div>
            </form>

            <div className="hero-quiz-teaser">
              <a href="#quiz-section" className="hero-quiz-btn">
                <Sparkles size={16} />
                <span>Не знаете, какой район Оренбурга выбрать? Пройдите онлайн-тест за 1 минуту</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </div>

          <div className="hero-stats-bar">
            <div className="hero-stat-card">
              <span className="hero-stat-num">12+ лет</span>
              <span className="hero-stat-label">На рынке недвижимости Оренбурга</span>
            </div>
            <div className="hero-stat-card">
              <span className="hero-stat-num">3 450+</span>
              <span className="hero-stat-label">Успешно проведённых сделок</span>
            </div>
            <div className="hero-stat-card">
              <span className="hero-stat-num">98.7%</span>
              <span className="hero-stat-label">Одобрение ипотеки в банках-партнёрах</span>
            </div>
            <div className="hero-stat-card">
              <span className="hero-stat-num">100%</span>
              <span className="hero-stat-label">Юридическая чистота и гарантия титула</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. POPULAR OFFERS SECTION */}
      <section className="home-section popular-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-subtitle">Избранная коллекция</span>
              <h2 className="section-title">Популярные предложения в Оренбурге</h2>
            </div>

            <Link to="/catalog" className="section-text-link">
              Смотреть весь каталог ({properties.length}) <ArrowRight size={17} />
            </Link>
          </div>

          <DataState isLoading={isLoading} error={loadError} onRetry={onRetry} label="Загружаем объекты...">
            {featuredProperties.length === 0 ? (
              <p className="home-empty-note">Активных предложений пока нет.</p>
            ) : (
              <div className="properties-grid">
                {featuredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    isFavorite={favorites.includes(property.id)}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
              </div>
            )}
          </DataState>
        </div>
      </section>

      {/* 3. INTERACTIVE QUIZ SECTION */}
      <section id="quiz-section" className="home-section quiz-section">
        <div className="container">
          <PropertyQuiz
            properties={properties}
            onSubmitCallback={onSubmitCallback}
          />
        </div>
      </section>

      {/* 4. ADVANTAGES OF THE AGENCY */}
      <section className="home-section advantages-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Почему выбирают нас</span>
            <h2 className="section-title">Стандарты работы агентства «Твой дом»</h2>
            <p className="section-desc">
              Глубокое знание локального рынка Оренбурга, удобный поиск и безупречная юридическая
              экспертиза.
            </p>
          </div>

          <div className="advantages-grid">
            <div className="advantage-card">
              <div className="advantage-icon">
                <ShieldCheck size={24} />
              </div>
              <h3>Многоступенчатая проверка</h3>
              <p>
                Каждый объект проверяется по 24 параметрам: история перехода прав, отсутствие
                обременений и задолженностей.
              </p>
            </div>

            <div className="advantage-card">
              <div className="advantage-icon">
                <Percent size={24} />
              </div>
              <h3>Преференции по ипотеке</h3>
              <p>
                Официальный партнёр ведущих банков в Оренбурге. Согласуем ипотеку по одному пакету
                документов за 24 часа.
              </p>
            </div>

            <div className="advantage-card">
              <div className="advantage-icon">
                <Building2 size={24} />
              </div>
              <h3>Закрытые продажи и новостройки</h3>
              <p>
                Лоты в ЖК «Ривьера», «Дубки», КП «Пригородный» и «Ростошинские пруды» по прямым
                ценам без скрытых комиссий.
              </p>
            </div>

            <div className="advantage-card">
              <div className="advantage-icon">
                <Scale size={24} />
              </div>
              <h3>Юридическое сопровождение</h3>
              <p>
                Проведение сделок с материнским капиталом, военной ипотекой, детскими долями и
                органами опеки г. Оренбурга.
              </p>
            </div>

            <div className="advantage-card">
              <div className="advantage-icon">
                <KeyRound size={24} />
              </div>
              <h3>Обмен и Trade-In</h3>
              <p>
                Бронируем выбранную вами новую квартиру или дом на время реализации вашей текущей
                недвижимости.
              </p>
            </div>

            <div className="advantage-card">
              <div className="advantage-icon">
                <Clock size={24} />
              </div>
              <h3>Индивидуальные показы</h3>
              <p>
                Организуем комфортные просмотры объектов в удобное для вас время в любом районе
                Оренбурга.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE YANDEX MAP OF ORENBURG PROPERTIES */}
      <section className="home-section map-showcase-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">География объектов</span>
            <h2 className="section-title">Недвижимость на интерактивной карте Оренбурга</h2>
          </div>

          <YandexMap
            properties={activeProperties}
            height="480px"
            title="Актуальные объекты по районам Оренбурга"
          />
        </div>
      </section>

      {/* 5. ABOUT COMPANY PREVIEW */}
      <section className="home-section about-preview-section">
        <div className="container">
          <div className="about-preview-grid">
            <div className="about-preview-visual">
              <div className="about-img-main">
                <img
                  src="/uploads/prop-102-1.jpg"
                  alt="Агентство недвижимости Твой дом Оренбург"
                />
              </div>
              <div className="about-floating-badge">
                <Award size={28} className="badge-gold-icon" />
                <div>
                  <strong>Лидер рынка Оренбуржья</strong>
                  <span>Профессиональное агентство с 2014 года</span>
                </div>
              </div>
            </div>

            <div className="about-preview-text">
              <span className="section-subtitle">О компании «Твой дом»</span>
              <h2 className="section-title">
                Мы знаем каждый дом и каждую улицу в Оренбурге
              </h2>
              <p className="about-lead">
                Риелторское агентство «Твой дом» основано в Оренбурге в 2014 году. За это время мы
                помогли более чем 3 400 семьям обрести жильё мечты — от уютных квартир в
                Северо-Восточном жилом районе до резиденций на берегу Урала и в посёлке Пригородный.
              </p>

              <ul className="about-check-list">
                <li>
                  <CheckCircle2 size={18} />
                  <span>Два офиса: в Центре (ул. Советская, 48) и СВЖР (ул. Салмышская, 67/1)</span>
                </li>
                <li>
                  <CheckCircle2 size={18} />
                  <span>Профессиональная оценка, фотосъёмка и маркетинг объектов</span>
                </li>
                <li>
                  <CheckCircle2 size={18} />
                  <span>Удобные личные кабинеты для покупателей и риелторов</span>
                </li>
              </ul>

              <Link to="/about" className="section-text-link">
                Узнать больше об агентстве <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONTACTS & CONSULTATION BANNER */}
      <section className="home-section consultation-section">
        <div className="container">
          <div className="consultation-box">
            <div className="consultation-info">
              <span className="consultation-tag">Индивидуальный подбор</span>
              <h2>Поможем найти недвижимость под ваши задачи</h2>
              <p>
                Оставьте контакты — эксперт агентства «Твой дом» подготовит персональную подборку
                объектов в Оренбурге и ответит на все вопросы.
              </p>

              <div className="consultation-contacts">
                <div className="consult-contact-item">
                  <Phone size={18} />
                  <div>
                    <small>Телефон в Оренбурге</small>
                    <strong>+7 (3532) 44-88-10</strong>
                  </div>
                </div>
                <div className="consult-contact-item">
                  <MapPin size={18} />
                  <div>
                    <small>Центральный офис</small>
                    <strong>г. Оренбург, ул. Советская, 48</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="consultation-form-wrap">
              {consultSubmitted ? (
                <div className="consult-success-state">
                  <CheckCircle2 size={42} />
                  <h3>Заявка принята</h3>
                  <p>
                    Специалист агентства «Твой дом» свяжется с вами в течение 15 минут.
                  </p>
                </div>
              ) : (
                <form className="consultation-form" onSubmit={handleConsultSubmit}>
                  <h3>Заказать консультацию</h3>
                  <div className="form-group">
                    <label className="form-label">Ваше имя *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Как к вам обращаться?"
                      required
                      value={consultForm.name}
                      onChange={(e) => setConsultForm({ ...consultForm, name: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Телефон *</label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="+7 (922) 000-00-00"
                      required
                      value={consultForm.phone}
                      onChange={(e) => setConsultForm({ ...consultForm, phone: e.target.value })}
                    />
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label">Район</label>
                      <select
                        className="form-control"
                        value={consultForm.district}
                        onChange={(e) => setConsultForm({ ...consultForm, district: e.target.value })}
                      >
                        {ORENBURG_DISTRICTS.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Вопрос</label>
                      <select
                        className="form-control"
                        value={consultForm.goal}
                        onChange={(e) => setConsultForm({ ...consultForm, goal: e.target.value })}
                      >
                        <option value="Покупка квартиры / дома">Покупка</option>
                        <option value="Продажа объекта">Продажа</option>
                        <option value="Аренда">Аренда</option>
                        <option value="Ипотечный брокер">Ипотека</option>
                      </select>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-gold" style={{ width: '100%' }}>
                    Отправить заявку
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
