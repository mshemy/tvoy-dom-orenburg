import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Briefcase,
  UserPlus,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { ORENBURG_DISTRICTS } from '../../data/propertiesData';
import './Register.css';

const Register = ({ onRegister }) => {
  const navigate = useNavigate();
  const [role, setRole] = useState('user');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    preferredDistrict: 'Ленинский',
    position: 'Эксперт по жилой недвижимости Оренбурга',
    experience: '5 лет опыта',
    agencyBranch: 'Центральный офис — ул. Советская, 48'
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setError('Пожалуйста, заполните все обязательные поля: ФИО, Email и телефон.');
      return;
    }

    if (formData.password.length < 6) {
      setError('Пароль должен содержать не менее 6 символов.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Пароли не совпадают.');
      return;
    }

    const result = await onRegister({
      ...formData,
      role
    });

    if (!result.success) {
      setError(result.message || 'Ошибка при регистрации пользователя.');
      return;
    }

    navigate(role === 'realtor' ? '/realtor-dashboard' : '/user-dashboard');
  };

  return (
    <div className="register-page">
      <div className="container">
        <div className="register-card">
          <div className="register-header">
            <span className="section-subtitle">Создание аккаунта</span>
            <h1>Регистрация в сервисе «Твой дом» (г. Оренбург)</h1>
            <p>
              Выберите тип аккаунта: клиент (покупатель / арендатор) или риелтор агентства
            </p>
          </div>

          <div className="register-role-switch">
            <button
              type="button"
              className={`reg-role-card ${role === 'user' ? 'active' : ''}`}
              onClick={() => setRole('user')}
            >
              <div className="reg-role-icon">
                <User size={22} />
              </div>
              <div>
                <h3>Обычный пользователь (Клиент)</h3>
                <p>
                  Сохранение объектов в избранное, запись на просмотр недвижимости, история заявок
                </p>
              </div>
            </button>

            <button
              type="button"
              className={`reg-role-card ${role === 'realtor' ? 'active' : ''}`}
              onClick={() => setRole('realtor')}
            >
              <div className="reg-role-icon">
                <Briefcase size={22} />
              </div>
              <div>
                <h3>Риелтор агентства</h3>
                <p>
                  Размещение и редактирование объявлений, изменение статусов, управление заявками покупателей
                </p>
              </div>
            </button>
          </div>

          {error && (
            <div className="reg-error-banner">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form className="register-form" onSubmit={handleSubmit}>
            <div className="reg-grid-2">
              <div className="form-group">
                <label className="form-label">Фамилия и имя *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Например: Сергей Морозов"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Контактный телефон *</label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="+7 (922) 850-00-00"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Электронная почта (Email) *</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="name@example.ru"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              {role === 'user' ? (
                <div className="form-group">
                  <label className="form-label">Интересующий район Оренбурга</label>
                  <select
                    className="form-control"
                    value={formData.preferredDistrict}
                    onChange={(e) =>
                      setFormData({ ...formData, preferredDistrict: e.target.value })
                    }
                  >
                    {ORENBURG_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div className="form-group">
                  <label className="form-label">Филиал агентства «Твой дом»</label>
                  <select
                    className="form-control"
                    value={formData.agencyBranch}
                    onChange={(e) =>
                      setFormData({ ...formData, agencyBranch: e.target.value })
                    }
                  >
                    <option value="Центральный офис — ул. Советская, 48">
                      Центральный офис — ул. Советская, 48
                    </option>
                    <option value="Филиал СВЖР — ул. Салмышская, 67/1">
                      Филиал СВЖР — ул. Салмышская, 67/1
                    </option>
                  </select>
                </div>
              )}

              {role === 'realtor' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Специализация / должность риелтора</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.position}
                      onChange={(e) =>
                        setFormData({ ...formData, position: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Стаж работы в недвижимости</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.experience}
                      onChange={(e) =>
                        setFormData({ ...formData, experience: e.target.value })
                      }
                    />
                  </div>
                </>
              )}

              <div className="form-group">
                <label className="form-label">Пароль (не менее 6 символов) *</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Подтверждение пароля *</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({ ...formData, confirmPassword: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className="register-benefits-strip">
              <span>
                <CheckCircle2 size={16} /> Мгновенный доступ к личному кабинету
              </span>
              <span>
                <CheckCircle2 size={16} /> Сохранение в базе данных SQLite
              </span>
              <span>
                <CheckCircle2 size={16} /> Разграничение прав доступа по ролям
              </span>
            </div>

            <button type="submit" className="btn btn-gold btn-lg reg-submit-btn">
              <UserPlus size={19} />
              <span>
                Зарегистрироваться как {role === 'realtor' ? 'риелтор' : 'клиент'}
              </span>
            </button>
          </form>

          <div className="register-footer">
            <span>Уже зарегистрированы?</span>
            <Link to="/login">Войти в существующий аккаунт</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
