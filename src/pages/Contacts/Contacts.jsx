import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Building,
  Sparkles
} from 'lucide-react';
import YandexMap from '../../components/YandexMap/YandexMap';
import './Contacts.css';

const OFFICE_LOCATIONS = [
  {
    id: 'office-1',
    title: 'Центральный офис агентства «Твой дом» на Советской',
    type: 'commercial',
    typeLabel: 'Центральный офис',
    dealType: 'Консультации и сделки',
    price: 0,
    area: 240,
    rooms: 6,
    district: 'Центральный',
    address: 'ул. Советская, 48 (2 этаж)',
    coordinates: [51.7628, 55.1012],
    images: [
      '/uploads/prop-105-1.jpg'
    ]
  },
  {
    id: 'office-2',
    title: 'Филиал «Твой дом» в Северо-Восточном жилом районе',
    type: 'commercial',
    typeLabel: 'Офис в СВЖР',
    dealType: 'Новостройки и загородная недвижимость',
    price: 0,
    area: 185,
    rooms: 5,
    district: 'Дзержинский',
    address: 'ул. Салмышская, 67/1',
    coordinates: [51.8358, 55.1631],
    images: [
      '/uploads/prop-109-1.jpg'
    ]
  }
];

const Contacts = ({ onSubmitCallback }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    topic: 'Подбор недвижимости в Оренбурге',
    office: 'Центральный офис — ул. Советская, 48',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSent, setIsSent] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Пожалуйста, укажите ваше имя';
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 10) {
      newErrors.phone = 'Введите корректный номер телефона (минимум 10 цифр)';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Пожалуйста, напишите ваш вопрос или пожелание';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (onSubmitCallback) {
      onSubmitCallback(formData);
    }
    setIsSent(true);
    setFormData({
      name: '',
      phone: '',
      email: '',
      topic: 'Подбор недвижимости в Оренбурге',
      office: 'Центральный офис — ул. Советская, 48',
      message: ''
    });
  };

  return (
    <div className="contacts-page">
      <section className="contacts-hero">
        <div className="container">
          <span className="contacts-eyebrow">
            <Sparkles size={15} /> Всегда на связи с жителями Оренбурга
          </span>
          <h1 className="contacts-title">Контакты и офисы агентства «Твой дом»</h1>
          <p className="contacts-subtitle">
            Посетите один из наших комфортных офисов в Оренбурге или оставьте обращение через
            форму обратной связи — мы ответим в течение 15 минут.
          </p>
        </div>
      </section>

      <div className="container contacts-main-container">
        <div className="contacts-grid">
          {/* Left Column: Offices Info */}
          <div className="offices-column">
            <div className="office-card">
              <div className="office-card-badge">Головной офис • Исторический центр</div>
              <h3>Центральное отделение на Советской</h3>
              <div className="office-info-list">
                <div className="office-info-item">
                  <MapPin size={18} />
                  <span>460000, г. Оренбург, ул. Советская, д. 48, 2 этаж (рядом с Драмтеатром)</span>
                </div>
                <div className="office-info-item">
                  <Phone size={18} />
                  <a href="tel:+73532448810">+7 (3532) 44-88-10 (многоканальный)</a>
                </div>
                <div className="office-info-item">
                  <Mail size={18} />
                  <a href="mailto:center@tvoydom56.ru">center@tvoydom56.ru</a>
                </div>
                <div className="office-info-item">
                  <Clock size={18} />
                  <span>Пн–Пт: 09:00 – 21:00, Сб–Вс: 10:00 – 19:00</span>
                </div>
              </div>
            </div>

            <div className="office-card">
              <div className="office-card-badge">Филиал СВЖР • Дзержинский район</div>
              <h3>Отделение в Северо-Восточном районе</h3>
              <div className="office-info-list">
                <div className="office-info-item">
                  <MapPin size={18} />
                  <span>460052, г. Оренбург, ул. Салмышская, д. 67/1 (напротив ТРЦ «Кит»)</span>
                </div>
                <div className="office-info-item">
                  <Phone size={18} />
                  <a href="tel:+73532448815">+7 (3532) 44-88-15</a>
                </div>
                <div className="office-info-item">
                  <Mail size={18} />
                  <a href="mailto:svzhr@tvoydom56.ru">svzhr@tvoydom56.ru</a>
                </div>
                <div className="office-info-item">
                  <Clock size={18} />
                  <span>Пн–Пт: 09:00 – 20:00, Сб–Вс: 10:00 – 18:00</span>
                </div>
              </div>
            </div>

            <div className="legal-requisites-box">
              <div className="legal-header">
                <Building size={20} />
                <h4>Реквизиты компании</h4>
              </div>
              <p>ООО «Риелторское агентство "Твой дом" Оренбург»</p>
              <p>ИНН 5610248910 / КПП 561001001 / ОГРН 1145658019482</p>
              <p>Член Ассоциации «Российская Гильдия Риелторов» (сертификат № РОСС RU РГР ОС 56.014)</p>
            </div>
          </div>

          {/* Right Column: Interactive Feedback Form */}
          <div className="feedback-form-card">
            <span className="section-subtitle">Обратная связь</span>
            <h2 className="feedback-card-title">Напишите нам или запишитесь на встречу</h2>
            <p className="feedback-card-desc">
              Задайте вопрос юристу, ипотечному брокеру или закажите оценку вашей недвижимости в Оренбурге.
            </p>

            {isSent ? (
              <div className="feedback-success-panel animate-fade-in">
                <CheckCircle2 size={48} />
                <h3>Ваше сообщение успешно отправлено!</h3>
                <p>
                  Благодарим за обращение в агентство недвижимости «Твой дом». Наш специалист
                  свяжется с вами по указанному номеру телефона в ближайшее время.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setIsSent(false)}
                >
                  Отправить новое сообщение
                </button>
              </div>
            ) : (
              <form className="feedback-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Ваше имя *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Иван Петров"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Контактный телефон *</label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="+7 (922) 800-00-00"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Электронная почта</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="example@mail.ru"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Удобный офис в Оренбурге</label>
                    <select
                      className="form-control"
                      value={formData.office}
                      onChange={(e) => setFormData({ ...formData, office: e.target.value })}
                    >
                      <option value="Центральный офис — ул. Советская, 48">
                        Центральный офис (ул. Советская, 48)
                      </option>
                      <option value="Филиал СВЖР — ул. Салмышская, 67/1">
                        Филиал в СВЖР (ул. Салмышская, 67/1)
                      </option>
                      <option value="Онлайн-консультация">Онлайн / По телефону</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Тема обращения</label>
                  <select
                    className="form-control"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  >
                    <option value="Подбор недвижимости в Оренбурге">
                      Подбор квартиры, дома или коттеджа
                    </option>
                    <option value="Оценка и продажа объекта">
                      Хочу продать или сдать свою недвижимость
                    </option>
                    <option value="Одобрение ипотеки / Юридический вопрос">
                      Одобрение ипотеки / Юридическая консультация
                    </option>
                    <option value="Коммерческая недвижимость">
                      Покупка или аренда коммерческого помещения
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Текст сообщения *</label>
                  <textarea
                    rows="4"
                    className="form-control"
                    placeholder="Опишите ваш вопрос, желаемый район Оренбурга, бюджет или удобное время для звонка..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-gold btn-lg">
                  <Send size={17} /> Отправить обращение
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Interactive Map of Orenburg Offices */}
        <div className="contacts-map-section">
          <YandexMap
            properties={OFFICE_LOCATIONS}
            height="440px"
            title="Офисы риелторского агентства «Твой дом» на карте Оренбурга"
          />
        </div>
      </div>
    </div>
  );
};

export default Contacts;
