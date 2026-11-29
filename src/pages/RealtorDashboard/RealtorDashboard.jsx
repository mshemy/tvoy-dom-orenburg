import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  PlusCircle,
  Building2,
  Users,
  Edit3,
  Trash2,
  Phone,
  Mail,
  MapPin,
  ShieldAlert,
  Calendar,
  Filter
} from 'lucide-react';
import { formatPrice, getStatusBadge } from '../../data/propertiesData';
import './RealtorDashboard.css';

const RealtorDashboard = ({
  currentUser,
  properties = [],
  onUpdatePropertyStatus,
  onDeleteProperty,
  requests = [],
  onUpdateRequestStatus
}) => {
  const [activeTab, setActiveTab] = useState('listings');
  const [statusFilter, setStatusFilter] = useState('all');

  if (!currentUser || currentUser.role !== 'realtor') {
    return (
      <div className="container realtor-guard-panel">
        <div className="realtor-guard-card">
          <ShieldAlert size={48} className="realtor-guard-icon" />
          <h2>Доступ только для риелторов агентства «Твой дом»</h2>
          <p>
            {currentUser
              ? `Вы вошли как покупатель (${currentUser.name}). Размещение объектов и управление заявками доступны только пользователям с ролью «Риелтор».`
              : 'Войдите с учётной записью риелтора для управления объектами недвижимости и заявками покупателей.'}
          </p>
          <div className="realtor-guard-actions">
            <Link to="/login" className="btn btn-primary">
              Войти как риелтор
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const displayedListings = properties.filter((p) =>
    statusFilter === 'all' ? true : p.status === statusFilter
  );

  const activeCount = properties.filter((p) => p.status === 'active').length;
  const closedCount = properties.filter(
    (p) => p.status === 'sold' || p.status === 'rented'
  ).length;
  const newRequestsCount = requests.filter((r) => r.status === 'new').length;

  return (
    <div className="realtor-dashboard-page">
      <div className="realtor-header-banner">
        <div className="container realtor-banner-inner">
          <div className="realtor-profile-summary">
            <img
              src={
                currentUser.avatar ||
                '/uploads/realtor-1.jpg'
              }
              alt={currentUser.name}
              className="realtor-banner-avatar"
            />
            <div>
              <span className="realtor-role-chip">
                <Briefcase size={13} /> Кабинет риелтора • Оренбург
              </span>
              <h1>{currentUser.name}</h1>
              <p className="realtor-sub-position">
                {currentUser.position || 'Ведущий эксперт агентства «Твой дом»'}
              </p>
            </div>
          </div>

          <Link to="/add-property" className="btn btn-gold">
            <PlusCircle size={18} />
            <span>Добавить объект</span>
          </Link>
        </div>
      </div>

      <div className="container realtor-dashboard-content">
        <div className="realtor-kpi-grid">
          <div className="kpi-card">
            <span className="kpi-label">Всего объектов</span>
            <strong className="kpi-value">{properties.length}</strong>
            <small className="kpi-sub">В каталоге Оренбурга</small>
          </div>

          <div className="kpi-card">
            <span className="kpi-label">Активно</span>
            <strong className="kpi-value kpi-green">{activeCount}</strong>
            <small className="kpi-sub">Доступны для покупки и аренды</small>
          </div>

          <div className="kpi-card">
            <span className="kpi-label">Продано / Сдано</span>
            <strong className="kpi-value kpi-gold">{closedCount}</strong>
            <small className="kpi-sub">Завершённые сделки</small>
          </div>

          <div className="kpi-card">
            <span className="kpi-label">Заявки клиентов</span>
            <strong className="kpi-value">{requests.length}</strong>
            <small className="kpi-sub">Новых: {newRequestsCount}</small>
          </div>
        </div>

        <div className="realtor-nav-tabs">
          <button
            type="button"
            className={`r-tab-btn ${activeTab === 'listings' ? 'active' : ''}`}
            onClick={() => setActiveTab('listings')}
          >
            <Building2 size={17} />
            <span>Объекты недвижимости ({displayedListings.length})</span>
          </button>

          <button
            type="button"
            className={`r-tab-btn ${activeTab === 'requests' ? 'active' : ''}`}
            onClick={() => setActiveTab('requests')}
          >
            <Users size={17} />
            <span>Заявки на просмотр ({requests.length})</span>
            {newRequestsCount > 0 && <span className="r-tab-badge">{newRequestsCount}</span>}
          </button>
        </div>

        {/* TAB 1: PROPERTY LISTINGS */}
        {activeTab === 'listings' && (
          <div className="realtor-section animate-fade-in">
            <div className="listings-toolbar">
              <div className="status-filter-group">
                <Filter size={15} />
                <span>Фильтр по статусу:</span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="status-filter-select"
                >
                  <option value="all">Все объекты</option>
                  <option value="active">Активно</option>
                  <option value="sold">Продано</option>
                  <option value="rented">Сдано</option>
                </select>
              </div>
            </div>

            {displayedListings.length === 0 ? (
              <div className="realtor-empty-box">
                <Building2 size={40} />
                <h3>Объекты не найдены</h3>
                <p>Добавьте новое объявление или измените фильтр статуса.</p>
              </div>
            ) : (
              <div className="realtor-listings-table-wrap">
                {displayedListings.map((prop) => {
                  const statusBadge = getStatusBadge(prop.status);
                  return (
                    <div key={prop.id} className="realtor-property-row">
                      <img
                        src={prop.images?.[0]}
                        alt={prop.title}
                        className="r-prop-thumb"
                      />

                      <div className="r-prop-main">
                        <div className="r-prop-badges">
                          <span className="deal-badge">{prop.dealType}</span>
                          <span className={`status-badge ${statusBadge.className}`}>
                            {statusBadge.label}
                          </span>
                        </div>

                        <Link to={`/property/${prop.id}`} className="r-prop-title">
                          {prop.title}
                        </Link>

                        <div className="r-prop-location">
                          <MapPin size={14} />
                          <span>
                            г. Оренбург, {prop.district} р-н, {prop.address}
                          </span>
                        </div>

                        <div className="r-prop-specs">
                          <strong>{formatPrice(prop.price, prop.dealType)}</strong>
                          <span>•</span>
                          <span>{prop.rooms} комн.</span>
                          <span>•</span>
                          <span>{prop.area} м²</span>
                        </div>
                      </div>

                      <div className="r-prop-controls">
                        <div className="status-change-control">
                          <label>Статус:</label>
                          <select
                            className={`status-select status-select-${prop.status}`}
                            value={prop.status}
                            onChange={(e) =>
                              onUpdatePropertyStatus(prop.id, e.target.value)
                            }
                          >
                            <option value="active">Активно</option>
                            <option value="sold">Продано</option>
                            <option value="rented">Сдано</option>
                          </select>
                        </div>

                        <div className="r-prop-action-btns">
                          <Link
                            to={`/edit-property/${prop.id}`}
                            className="btn btn-outline btn-sm"
                          >
                            <Edit3 size={14} /> Изменить
                          </Link>

                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => onDeleteProperty(prop.id)}
                          >
                            <Trash2 size={14} /> Удалить
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: BUYER VIEWING REQUESTS */}
        {activeTab === 'requests' && (
          <div className="realtor-section animate-fade-in">
            {requests.length === 0 ? (
              <div className="realtor-empty-box">
                <Users size={40} />
                <h3>Входящих заявок пока нет</h3>
                <p>Новые обращения покупателей со страниц объектов появятся здесь.</p>
              </div>
            ) : (
              <div className="realtor-requests-grid">
                {requests.map((req) => (
                  <div key={req.id} className="realtor-request-card">
                    <div className="r-req-header">
                      <div>
                        <span className="r-req-date">{req.createdAt}</span>
                        <h3 className="r-req-client-name">{req.clientName}</h3>
                      </div>

                      <select
                        className={`status-select req-status-${req.status}`}
                        value={req.status}
                        onChange={(e) => onUpdateRequestStatus(req.id, e.target.value)}
                      >
                        <option value="new">Новая заявка</option>
                        <option value="confirmed">Просмотр подтверждён</option>
                        <option value="completed">Показ проведён</option>
                        <option value="cancelled">Отклонена</option>
                      </select>
                    </div>

                    <div className="r-req-contacts">
                      <a href={`tel:${req.clientPhone}`} className="r-req-contact-chip">
                        <Phone size={14} /> {req.clientPhone}
                      </a>
                      {req.clientEmail && (
                        <a href={`mailto:${req.clientEmail}`} className="r-req-contact-chip">
                          <Mail size={14} /> {req.clientEmail}
                        </a>
                      )}
                      <span className="r-req-contact-chip">
                        <Calendar size={14} /> {req.preferredDate} в {req.preferredTime}
                      </span>
                    </div>

                    <div className="r-req-property-box">
                      <img
                        src={
                          req.propertyImage ||
                          '/uploads/prop-101-1.jpg'
                        }
                        alt={req.propertyTitle}
                      />
                      <div>
                        <Link to={`/property/${req.propertyId}`}>
                          <strong>{req.propertyTitle}</strong>
                        </Link>
                        <span>
                          г. Оренбург, {req.propertyAddress} • {formatPrice(req.propertyPrice)}
                        </span>
                      </div>
                    </div>

                    {req.comment && (
                      <div className="r-req-comment">«{req.comment}»</div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RealtorDashboard;
