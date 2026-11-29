import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Briefcase,
  Lock,
  Mail,
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import './Login.css';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('user');
  const [email, setEmail] = useState('client@tvoydom56.ru');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  const handleRoleSwitch = (role) => {
    setSelectedRole(role);
    setError('');
    if (role === 'realtor') {
      setEmail('realtor@tvoydom56.ru');
      setPassword('password123');
    } else {
      setEmail('client@tvoydom56.ru');
      setPassword('password123');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Пожалуйста, заполните электронную почту и пароль.');
      return;
    }

    const result = await onLogin(email.trim(), password, selectedRole);
    if (!result.success) {
      setError(result.message || 'Неверный email, пароль или выбранная роль.');
      return;
    }

    navigate(result.user.role === 'realtor' ? '/realtor-dashboard' : '/user-dashboard');
  };

  return (
    <div className="auth-page">
      <div className="container auth-container">
        <div className="auth-card">
          <div className="auth-visual-side">
            <div className="auth-visual-content">
              <span className="auth-badge">Личный кабинет «Твой дом»</span>
              <h2>Сервис недвижимости города Оренбург</h2>
              <p>
                Войдите как клиент, чтобы управлять избранными объектами и заявками на просмотр,
                или авторизуйтесь как риелтор для публикации и ведения объявлений.
              </p>
            </div>
          </div>

          <div className="auth-form-side">
            <div className="auth-form-header">
              <h1>Вход в систему</h1>
              <p>Выберите роль для входа в личный кабинет</p>
            </div>

            <div className="role-selector-tabs">
              <button
                type="button"
                className={`role-tab-btn ${selectedRole === 'user' ? 'active' : ''}`}
                onClick={() => handleRoleSwitch('user')}
              >
                <User size={18} />
                <div>
                  <strong>Покупатель / Клиент</strong>
                  <small>Избранное и заявки</small>
                </div>
              </button>

              <button
                type="button"
                className={`role-tab-btn ${selectedRole === 'realtor' ? 'active' : ''}`}
                onClick={() => handleRoleSwitch('realtor')}
              >
                <Briefcase size={18} />
                <div>
                  <strong>Риелтор агентства</strong>
                  <small>Управление объектами</small>
                </div>
              </button>
            </div>

            {error && (
              <div className="auth-alert-error">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Электронная почта (Email)</label>
                <div className="input-with-icon">
                  <Mail size={17} className="input-icon" />
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Введите ваш email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Пароль</label>
                <div className="input-with-icon">
                  <Lock size={17} className="input-icon" />
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Введите пароль"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-lg auth-submit-btn">
                <span>Войти</span>
                <ArrowRight size={18} />
              </button>
            </form>

            <div className="auth-footer-switch">
              <span>Нет аккаунта?</span>
              <Link to="/register">Зарегистрироваться</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
