import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Award,
  Building2,
  CheckCircle2,
  Phone,
  Scale,
  Briefcase
} from 'lucide-react';
import './About.css';

const TEAM_MEMBERS = [
  {
    name: 'Алексей Воронцов',
    role: 'Генеральный директор, ведущий эксперт по элитной недвижимости',
    experience: '12 лет опыта в Оренбурге',
    deals: '680+ сделок',
    phone: '+7 (3532) 44-88-10',
    image: '/uploads/realtor-1.jpg'
  },
  {
    name: 'Екатерина Смирнова',
    role: 'Руководитель департамента загородной и коммерческой недвижимости',
    experience: '9 лет опыта',
    deals: '510+ сделок',
    phone: '+7 (3532) 44-88-15',
    image: '/uploads/realtor-2.jpg'
  },
  {
    name: 'Ольга Державина',
    role: 'Руководитель юридического департамента и ипотечного брокериджа',
    experience: '11 лет практики',
    deals: '1 200+ договоров',
    phone: '+7 (3532) 44-88-19',
    image: '/uploads/realtor-3.jpg'
  },
  {
    name: 'Алина Романова',
    role: 'Старший специалист по новостройкам Ленинского и Дзержинского р-нов',
    experience: '6 лет опыта',
    deals: '390+ сделок',
    phone: '+7 (3532) 44-88-22',
    image: '/uploads/realtor-4.jpg'
  }
];

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <span className="about-eyebrow">С 2014 года в Оренбурге</span>
          <h1 className="about-hero-title">
            Агентство недвижимости «Твой дом» — надёжность и экспертиза в Оренбурге
          </h1>
          <p className="about-hero-desc">
            Мы создаём прозрачную, технологичную и комфортную среду для покупки, продажи и аренды
            недвижимости в каждом районе нашего города.
          </p>
        </div>
      </section>

      <section className="about-story-section">
        <div className="container">
          <div className="about-story-grid">
            <div className="about-story-content">
              <span className="section-subtitle">История и миссия</span>
              <h2 className="section-title">Больше чем просто агентство недвижимости</h2>
              <p>
                Компания «Твой дом» начала свою работу в 2014 году с небольшого офиса на улице
                Советской. Сегодня это сертифицированное риелторское агентство Оренбурга с двумя
                офисами, собственным юридическим отделом и цифровой платформой подбора объектов.
              </p>
              <p>
                Мы глубоко знаем специфику каждого микрорайона Оренбурга — от исторического центра
                и Северо-Восточного жилого района (ул. Салмышская, Поляничко) до загородных локаций
                в посёлках Пригородный, Экодолье, Ростоши и Ростошинские пруды.
              </p>

              <div className="about-pillars">
                <div className="pillar-item">
                  <ShieldCheck size={24} />
                  <div>
                    <strong>Финансовая ответственность</strong>
                    <span>Каждая сделка застрахована на сумму до 25 000 000 рублей.</span>
                  </div>
                </div>
                <div className="pillar-item">
                  <Scale size={24} />
                  <div>
                    <strong>Чистота правового титула</strong>
                    <span>Полный аудит собственников, истории объекта и технических паспортов.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="about-metrics-mosaic">
              <div className="mosaic-card mosaic-dark">
                <span className="mosaic-number">12 лет</span>
                <span className="mosaic-caption">Безупречной репутации в г. Оренбурге</span>
              </div>
              <div className="mosaic-card mosaic-gold">
                <span className="mosaic-number">3 450+</span>
                <span className="mosaic-caption">Семей переехали в новые квартиры и дома</span>
              </div>
              <div className="mosaic-card">
                <span className="mosaic-number">24 банка</span>
                <span className="mosaic-caption">Ипотечных партнёра в регионе</span>
              </div>
              <div className="mosaic-card">
                <span className="mosaic-number">0 ₽</span>
                <span className="mosaic-caption">Комиссия при покупке квартир в новостройках</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-services-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Компетенции агентства</span>
            <h2 className="section-title">Услуги агентства «Твой дом»</h2>
          </div>

          <div className="services-cards-grid">
            <div className="service-detail-card">
              <Building2 size={26} className="service-card-icon" />
              <h3>Покупка недвижимости</h3>
              <ul>
                <li><CheckCircle2 size={15} /> Подбор квартир в новостройках и на вторичном рынке</li>
                <li><CheckCircle2 size={15} /> Осмотр домов и коттеджей</li>
                <li><CheckCircle2 size={15} /> Сопровождение сделки под ключ</li>
              </ul>
            </div>

            <div className="service-detail-card">
              <Briefcase size={26} className="service-card-icon" />
              <h3>Продажа объектов</h3>
              <ul>
                <li><CheckCircle2 size={15} /> Рыночная оценка недвижимости в Оренбурге</li>
                <li><CheckCircle2 size={15} /> Профессиональная фотосъёмка</li>
                <li><CheckCircle2 size={15} /> Поиск покупателей и подготовка документов</li>
              </ul>
            </div>

            <div className="service-detail-card">
              <Award size={26} className="service-card-icon" />
              <h3>Ипотека и субсидии</h3>
              <ul>
                <li><CheckCircle2 size={15} /> Семейная, IT и сельская ипотека</li>
                <li><CheckCircle2 size={15} /> Материнский и региональный капитал</li>
                <li><CheckCircle2 size={15} /> Военная ипотека и жилищные сертификаты</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="about-team-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Команда экспертов</span>
            <h2 className="section-title">Специалисты агентства «Твой дом»</h2>
          </div>

          <div className="team-grid">
            {TEAM_MEMBERS.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-img-wrap">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-card-body">
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <div className="team-meta">
                    <span>{member.experience}</span>
                    <span>•</span>
                    <span>{member.deals}</span>
                  </div>
                  <a href={`tel:${member.phone}`} className="team-phone">
                    <Phone size={14} /> {member.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta-banner">
        <div className="container">
          <div className="about-cta-box">
            <div>
              <h2>Ждём вас в офисах агентства «Твой дом» в Оренбурге</h2>
              <p>
                Центральный офис: ул. Советская, 48 • Офис в СВЖР: ул. Салмышская, 67/1
              </p>
            </div>
            <Link to="/contacts" className="btn btn-gold">
              Связаться с нами
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
