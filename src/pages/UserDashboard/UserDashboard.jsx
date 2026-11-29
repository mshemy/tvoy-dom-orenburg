import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Heart,
  CalendarClock,
  Settings,
  MapPin,
  Phone,
  Mail,
  Trash2,
  ShieldAlert,
  CheckCircle2,
  Clock,
  XCircle
} from 'lucide-react';
import PropertyCard from '../../components/PropertyCard/PropertyCard';
import { ORENBURG_DISTRICTS, formatPrice } from '../../data/propertiesData';
import './UserDashboard.css';

const UserDashboard = ({
  currentUser,
  properties = [],
  favorites = [],
  onToggleFavorite,
  requests = [],
  onCancelRequest,
  onUpdateProfile
}) => {
  const [activeTab, setActiveTab] = useState('favorites');
  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    email: currentUser?.email || '',
    preferredDistrict: currentUser?.preferredDistrict || 'Ленинский'
  });
  const [profileSaved, setProfileSaved] = useState(false);

  if (!currentUser) {
    return (
      <div className="container dashboard-guard-box">
        <ShieldAlert size={46} className="guard-icon" />
        <h2>Требуется авторизация</h2>
        <p>Войдите в аккаунт покупателя, чтобы открыть личный кабинет.</p>
        <Link to="/login" className="btn btn-primary">
          Войти в личный кабинет
        </Link>
      </div>
    );
  }

  const favoriteProperties = properties.filter((p) => favorites.includes(p.id));
  const userRequests = requests.filter(
    (r) =>
      r.userId === currentUser.id ||
      r.clientEmail?.toLowerCase() === currentUser.email?.toLowerCase()
  );

  const handleProfileSave = (e) => {
    e.preventDefault();
    if (onUpdateProfile) {
      onUpdateProfile(profileForm);
    }
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  const getRequestStatusInfo = (status) => {
    switch (status) {
      case 'confirmed':
        return {
          label: 'Просмотр подтверждён',
          className: 'req-status-confirmed',
          icon: <CheckCircle2 size={14} />
        };
      case 'completed':
        return {
          label: 'Показ проведён',
          className: 'req-status-completed',
          icon: <CheckCircle2 size={14} />
        };
      case 'cancelled':
        return {
          label: 'Отменена',
          className: 'req-status-cancelled',
          icon: <XCircle size={14} />
        };
      case 'new':
      default:
        return {
          label: 'На рассмотрении',
          className: 'req-status-new',
          icon: <Clock size={14} />
        };
    }
  };

  return (
    <div className="user-dashboard-page">
      <div className="dashboard-banner">
        <div className="container dashboard-banner-inner">
          <div className="user-banner-profile">
            <img
              src={
                currentUser.avatar ||
                '/uploads/client-1.jpg'
              }
              alt={currentUser.name}
              className="user-banner-avatar"
            />
            <div>
              <span className="role-pill-badge">Личный кабинет клиента</span>
              <h1>{currentUser.name}</h1>
              <div className="user-banner-meta">
                <span>
                  <Phone size={14} /> {currentUser.phone}
                </span>
                <span>
                  <Mail size={14} /> {currentUser.email}
                </span>
                <span>
                  <MapPin size={14} /> {currentUser.preferredDistrict || 'Ленинский'} р-н
                </span>
              </div>
            </div>
          </div>

          <div className="user-banner-stats">
            <div className="u-stat-box">
              <strong>{favoriteProperties.length}</strong>
              <span>Избранное</span>
            </div>
            <div className="u-stat-box">
              <strong>{userRequests.length}</strong>
              <span>Заявки</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container dashboard-body">
        {currentUser.role === 'realtor' && (
          <div className="role-notice-bar">
            <span>
              Вы авторизованы как риелтор. Управление объектами доступно в панели риелтора.
            </span>
            <Link to="/realtor-dashboard" className="btn btn-primary btn-sm">
              Панель риелтора
            </Link>
          </div>
        )}

        <div className="dashboard-tabs">
          <button
            type="button"
            className={`dash-tab-btn ${activeTab === 'favorites' ? 'active' : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            <Heart size={17} />
            <span>Избранное ({favoriteProperties.length})</span>
          </button>

          <button
            type="button"
            className={`dash-tab-btn ${activeTab === 'requests' ? 'active' : ''}`}
            onClick={() => setActiveTab('requests')}
          >
            <CalendarClock size={17} />
            <span>Мои заявки ({userRequests.length})</span>
          </button>

          <button
            type="button"
            className={`dash-tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <Settings size={17} />
            <span>Профиль</span>
          </button>
        </div>

        {/* TAB 1: FAVORITES */}
        {activeTab === 'favorites' && (
          <div className="dash-section animate-fade-in">
            {favoriteProperties.length === 0 ? (
              <div className="dash-empty-box">
                <Heart size={38} />
                <h3>Список избранного пуст</h3>
                <p>Отмечайте понравившиеся объекты в каталоге, чтобы сохранять их здесь.</p>
                <Link to="/catalog" className="btn btn-primary btn-sm">
                  Перейти в каталог
                </Link>
              </div>
            ) : (
              <div className="favorites-grid">
                {favoriteProperties.map((prop) => (
                  <PropertyCard
                    key={prop.id}
                    property={prop}
                    isFavorite={true}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: VIEWING REQUESTS HISTORY */}
        {activeTab === 'requests' && (
          <div className="dash-section animate-fade-in">
            {userRequests.length === 0 ? (
              <div className="dash-empty-box">
                <CalendarClock size={38} />
                <h3>Заявок на просмотр пока нет</h3>
                <p>Вы можете записаться на показ на странице любого объекта недвижимости.</p>
                <Link to="/catalog" className="btn btn-primary btn-sm">
                  Выбрать объект
                </Link>
              </div>
            ) : (
              <div className="user-requests-list">
                {userRequests.map((req) => {
                  const st = getRequestStatusInfo(req.status);
                  return (
                    <div key={req.id} className="user-request-card">
                      <img
                        src={
                          req.propertyImage ||
                          '/uploads/prop-101-1.jpg'
                        }
                        alt={req.propertyTitle}
                        className="req-card-thumb"
                      />

                      <div className="req-card-body">
                        <div className="req-card-top">
                          <span className={`req-status-pill ${st.className}`}>
                            {st.icon}
                            <span>{st.label}</span>
                          </span>
                          <span className="req-created-date">{req.createdAt}</span>
                        </div>

                        <Link to={`/property/${req.propertyId}`} className="req-prop-title">
                          {req.propertyTitle}
                        </Link>

                        <div className="req-prop-meta">
                          <span>г. Оренбург, {req.propertyAddress}</span>
                          <span>•</span>
                          <strong>{formatPrice(req.propertyPrice)}</strong>
                        </div>

                        <div className="req-visit-details">
                          <div>
                            <small>Дата и время показа:</small>
                            <strong>
                              {req.preferredDate} в {req.preferredTime}
                            </strong>
                          </div>
                          <div>
                            <small>Риелтор:</small>
                            <strong>{req.realtorName}</strong>
                          </div>
                        </div>

                        {req.comment && (
                          <p className="req-comment-text">«{req.comment}»</p>
                        )}
                      </div>

                      {req.status !== 'cancelled' && req.status !== 'completed' && (
                        <div className="req-card-actions">
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => onCancelRequest(req.id)}
                          >
                            <Trash2 size={14} /> Отменить
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PROFILE SETTINGS */}
        {activeTab === 'profile' && (
          <div className="dash-section animate-fade-in">
            <div className="profile-settings-card">
              <h2>Личные данные</h2>
              <p>Контактная информация для связи с риелторами агентства «Твой дом».</p>

              {profileSaved && (
                <div className="profile-saved-alert">
                  <CheckCircle2 size={17} />
                  <span>Изменения сохранены</span>
                </div>
              )}

              <form className="profile-edit-form" onSubmit={handleProfileSave}>
                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">ФИО</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profileForm.name}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, name: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Телефон</label>
                    <input
                      type="tel"
                      className="form-control"
                      value={profileForm.phone}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, phone: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={profileForm.email}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, email: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Предпочтительный район Оренбурга</label>
                    <select
                      className="form-control"
                      value={profileForm.preferredDistrict}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, preferredDistrict: e.target.value })
                      }
                    >
                      {ORENBURG_DISTRICTS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="role-security-box">
                  <User size={17} />
                  <div>
                    <strong>Роль: Клиент (Покупатель / Арендатор)</strong>
                    <span>
                      Публикация объектов недвижимости доступна только сотрудникам с ролью
                      «Риелтор».
                    </span>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary">
                  Сохранить
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
