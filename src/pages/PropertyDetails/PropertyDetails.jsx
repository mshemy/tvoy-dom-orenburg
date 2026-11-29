import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Heart,
  BedDouble,
  Maximize2,
  Layers,
  Calendar,
  CheckCircle2,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
  Edit3,
  ShieldCheck,
  ArrowLeft
} from 'lucide-react';
import YandexMap from '../../components/YandexMap/YandexMap';
import PropertyCard from '../../components/PropertyCard/PropertyCard';
import {
  formatPrice,
  formatPricePerSqm,
  getStatusBadge
} from '../../data/propertiesData';
import './PropertyDetails.css';

const PropertyDetails = ({
  properties = [],
  favorites = [],
  onToggleFavorite,
  currentUser,
  onCreateRequest
}) => {
  const { id } = useParams();

  const property = properties.find((p) => p.id === id);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const [requestForm, setRequestForm] = useState({
    clientName: currentUser?.name || '',
    clientPhone: currentUser?.phone || '',
    clientEmail: currentUser?.email || '',
    preferredDate: '2026-11-20',
    preferredTime: '17:00',
    comment: ''
  });
  const [requestSubmitted, setRequestSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    setActiveImageIdx(0);
    setRequestSubmitted(false);
    setFormError('');
  }, [id]);

  useEffect(() => {
    if (currentUser) {
      setRequestForm((prev) => ({
        ...prev,
        clientName: currentUser.name || prev.clientName,
        clientPhone: currentUser.phone || prev.clientPhone,
        clientEmail: currentUser.email || prev.clientEmail
      }));
    }
  }, [currentUser]);

  if (!property) {
    return (
      <div className="container property-not-found">
        <h2>Объект недвижимости не найден</h2>
        <p>Возможно, объявление было удалено или перемещено в архив.</p>
        <Link to="/catalog" className="btn btn-primary">
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  const images =
    property.images && property.images.length > 0
      ? property.images
      : ['/uploads/prop-101-1.jpg'];

  const isFavorite = favorites.includes(property.id);
  const statusInfo = getStatusBadge(property.status);
  const pricePerSqm = formatPricePerSqm(property.price, property.area, property.dealType);

  const handlePrevImage = () => {
    setActiveImageIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleViewingSubmit = async (e) => {
    e.preventDefault();
    if (!requestForm.clientName.trim() || !requestForm.clientPhone.trim()) {
      setFormError('Пожалуйста, укажите ваше имя и контактный телефон.');
      return;
    }

    const ok = await onCreateRequest({
      propertyId: property.id,
      propertyTitle: property.title,
      propertyAddress: property.address,
      propertyPrice: property.price,
      propertyImage: images[0],
      userId: currentUser?.id || 'guest',
      clientName: requestForm.clientName.trim(),
      clientPhone: requestForm.clientPhone.trim(),
      clientEmail: requestForm.clientEmail.trim(),
      realtorId: property.realtorId || 'realtor-1',
      realtorName: property.realtorName || 'Алексей Воронцов',
      preferredDate: requestForm.preferredDate,
      preferredTime: requestForm.preferredTime,
      comment:
        requestForm.comment.trim() ||
        'Заявка на индивидуальный показ объекта в г. Оренбурге.'
    });

    if (ok) {
      setRequestSubmitted(true);
      setFormError('');
    } else {
      setFormError('Не удалось отправить заявку. Попробуйте ещё раз.');
    }
  };

  const similarProperties = properties
    .filter((p) => p.id !== property.id && (p.type === property.type || p.district === property.district))
    .slice(0, 3);

  return (
    <div className="property-details-page">
      <div className="container">
        <div className="details-top-nav">
          <Link to="/catalog" className="back-link-btn">
            <ArrowLeft size={16} /> В каталог недвижимости
          </Link>
        </div>

        {/* Title & Price Header */}
        <div className="details-header-card">
          <div className="details-header-left">
            <div className="details-badges-row">
              <span className="deal-badge">{property.dealType}</span>
              <span className="type-badge">{property.typeLabel}</span>
              <span className={`status-badge ${statusInfo.className}`}>
                {statusInfo.label}
              </span>
              {property.residentialComplex && (
                <span className="complex-pill">{property.residentialComplex}</span>
              )}
            </div>

            <h1 className="details-main-title">{property.title}</h1>

            <div className="details-location-line">
              <MapPin size={18} className="location-pin-gold" />
              <span>
                г. Оренбург, {property.district} район, {property.address}
              </span>
            </div>
          </div>

          <div className="details-header-right">
            <div className="details-price-box">
              <div className="details-price-main">
                {formatPrice(property.price, property.dealType)}
              </div>
              {pricePerSqm && <div className="details-price-sub">{pricePerSqm}</div>}
            </div>

            <div className="details-quick-actions">
              <button
                type="button"
                className={`btn ${isFavorite ? 'btn-danger' : 'btn-outline'} btn-sm`}
                onClick={() => onToggleFavorite(property.id)}
              >
                <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
                <span>{isFavorite ? 'В избранном' : 'В избранное'}</span>
              </button>

              {currentUser?.role === 'realtor' && (
                <Link
                  to={`/edit-property/${property.id}`}
                  className="btn btn-gold btn-sm"
                >
                  <Edit3 size={15} />
                  <span>Редактировать</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Main Two-Column Content */}
        <div className="details-main-grid">
          <div className="details-left-col">
            {/* Photo Gallery */}
            <div className="gallery-showcase">
              <div className="gallery-main-stage">
                <img
                  src={images[activeImageIdx]}
                  alt={`${property.title} — фото ${activeImageIdx + 1}`}
                  className="gallery-main-img"
                  onClick={() => setLightboxOpen(true)}
                />

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="gallery-arrow gallery-arrow-left"
                      onClick={handlePrevImage}
                      aria-label="Предыдущее фото"
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <button
                      type="button"
                      className="gallery-arrow gallery-arrow-right"
                      onClick={handleNextImage}
                      aria-label="Следующее фото"
                    >
                      <ChevronRight size={22} />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  className="gallery-fullscreen-btn"
                  onClick={() => setLightboxOpen(true)}
                >
                  <Expand size={15} />
                  <span>Увеличить</span>
                </button>
              </div>

              {images.length > 1 && (
                <div className="gallery-thumbs-row">
                  {images.map((imgUrl, index) => (
                    <button
                      key={index}
                      type="button"
                      className={`gallery-thumb-btn ${index === activeImageIdx ? 'active' : ''}`}
                      onClick={() => setActiveImageIdx(index)}
                    >
                      <img src={imgUrl} alt={`Миниатюра ${index + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Key Specs Highlights Bar */}
            <div className="key-metrics-strip">
              <div className="metric-box">
                <BedDouble size={22} className="metric-icon" />
                <div>
                  <span className="metric-val">{property.rooms}</span>
                  <span className="metric-lbl">Комнат</span>
                </div>
              </div>
              <div className="metric-box">
                <Maximize2 size={22} className="metric-icon" />
                <div>
                  <span className="metric-val">{property.area} м²</span>
                  <span className="metric-lbl">Общая площадь</span>
                </div>
              </div>
              <div className="metric-box">
                <Layers size={22} className="metric-icon" />
                <div>
                  <span className="metric-val">
                    {property.floor}/{property.totalFloors}
                  </span>
                  <span className="metric-lbl">Этажность</span>
                </div>
              </div>
              <div className="metric-box">
                <Calendar size={22} className="metric-icon" />
                <div>
                  <span className="metric-val">{property.yearBuilt || 2024} г.</span>
                  <span className="metric-lbl">Год постройки</span>
                </div>
              </div>
            </div>

            {/* Description Block */}
            <div className="details-content-card">
              <h2 className="card-block-title">Описание объекта</h2>
              <p className="property-full-description">{property.description}</p>

              {property.features && property.features.length > 0 && (
                <div className="details-features-block">
                  <h3>Особенности и комплектация</h3>
                  <div className="details-features-grid">
                    {property.features.map((feat, idx) => (
                      <div key={idx} className="details-feature-item">
                        <CheckCircle2 size={17} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Geo-Safety Guarantee Banner */}
            <div className="flood-safety-banner">
              <div className="flood-safety-icon-wrap">
                <ShieldCheck size={28} />
              </div>
              <div className="flood-safety-info">
                <h4>Гарантия гео-безопасности • Вне зоны паводка 2024 года</h4>
                <p>
                  Объект и подъездные пути расположены на естественной геодезической возвышенности ({property.district} район).
                  По данным гидрологического мониторинга рек Урал и Сакмара весной 2024 года, данный микрорайон не подвергался подтоплению.
                </p>
              </div>
            </div>

            {/* Detailed Technical Table */}
            <div className="details-content-card">
              <h2 className="card-block-title">Характеристики</h2>
              <div className="specs-table-grid">
                <div className="spec-row">
                  <span>Тип объекта</span>
                  <strong>{property.typeLabel}</strong>
                </div>
                <div className="spec-row">
                  <span>Тип сделки</span>
                  <strong>{property.dealType}</strong>
                </div>
                <div className="spec-row">
                  <span>Район Оренбурга</span>
                  <strong>{property.district}</strong>
                </div>
                <div className="spec-row">
                  <span>Адрес</span>
                  <strong>{property.address}</strong>
                </div>
                <div className="spec-row">
                  <span>Общая площадь</span>
                  <strong>{property.area} м²</strong>
                </div>
                {property.livingArea && (
                  <div className="spec-row">
                    <span>Жилая площадь</span>
                    <strong>{property.livingArea} м²</strong>
                  </div>
                )}
                {property.kitchenArea && (
                  <div className="spec-row">
                    <span>Площадь кухни</span>
                    <strong>{property.kitchenArea} м²</strong>
                  </div>
                )}
                {property.plotArea && (
                  <div className="spec-row">
                    <span>Площадь участка</span>
                    <strong>{property.plotArea}</strong>
                  </div>
                )}
                <div className="spec-row">
                  <span>Высота потолков</span>
                  <strong>{property.ceilingHeight || '2.85 м'}</strong>
                </div>
                <div className="spec-row">
                  <span>Санузел</span>
                  <strong>{property.bathroom || 'Совмещенный'}</strong>
                </div>
                <div className="spec-row">
                  <span>Дата публикации</span>
                  <strong>{property.createdAt}</strong>
                </div>
                <div className="spec-row">
                  <span>Статус</span>
                  <strong>{statusInfo.label}</strong>
                </div>
              </div>
            </div>

            {/* Interactive Yandex Map Location */}
            <div className="details-map-block">
              <YandexMap
                singleProperty={property}
                height="400px"
                title={`Расположение: г. Оренбург, ${property.address}`}
              />
            </div>
          </div>

          {/* Right Column: Sticky Realtor Profile & Viewing Request Form */}
          <aside className="details-sidebar">
            <div className="realtor-sticky-card">
              <div className="realtor-card-header">
                <img
                  src={
                    property.realtorAvatar ||
                    '/uploads/realtor-1.jpg'
                  }
                  alt={property.realtorName}
                  className="realtor-card-avatar"
                />
                <div>
                  <span className="realtor-badge">Ответственный риелтор</span>
                  <h3 className="realtor-card-name">
                    {property.realtorName || 'Алексей Воронцов'}
                  </h3>
                  <p className="realtor-card-agency">Агентство «Твой дом»</p>
                </div>
              </div>

              <div className="realtor-direct-contacts">
                <a
                  href={`tel:${property.realtorPhone || '+73532448810'}`}
                  className="realtor-contact-line"
                >
                  <Phone size={16} />
                  <span>{property.realtorPhone || '+7 (3532) 44-88-10'}</span>
                </a>
                <a
                  href={`mailto:${property.realtorEmail || 'realtor@tvoydom56.ru'}`}
                  className="realtor-contact-line"
                >
                  <Mail size={16} />
                  <span>{property.realtorEmail || 'realtor@tvoydom56.ru'}</span>
                </a>
              </div>

              <div className="viewing-form-divider">
                <span>Записаться на просмотр</span>
              </div>

              {requestSubmitted ? (
                <div className="viewing-success-box animate-fade-in">
                  <CheckCircle2 size={36} className="success-icon" />
                  <h4>Заявка отправлена</h4>
                  <p>
                    Риелтор <strong>{property.realtorName}</strong> свяжется с вами для
                    подтверждения времени показа.
                  </p>
                </div>
              ) : (
                <form className="viewing-request-form" onSubmit={handleViewingSubmit}>
                  {formError && <div className="form-error">{formError}</div>}

                  <div className="form-group">
                    <label className="form-label">Ваше имя *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Введите ваше имя"
                      required
                      value={requestForm.clientName}
                      onChange={(e) =>
                        setRequestForm({ ...requestForm, clientName: e.target.value })
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Телефон *</label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="+7 (922) 000-00-00"
                      required
                      value={requestForm.clientPhone}
                      onChange={(e) =>
                        setRequestForm({ ...requestForm, clientPhone: e.target.value })
                      }
                    />
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label">Дата</label>
                      <input
                        type="date"
                        className="form-control"
                        value={requestForm.preferredDate}
                        onChange={(e) =>
                          setRequestForm({ ...requestForm, preferredDate: e.target.value })
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Время</label>
                      <select
                        className="form-control"
                        value={requestForm.preferredTime}
                        onChange={(e) =>
                          setRequestForm({ ...requestForm, preferredTime: e.target.value })
                        }
                      >
                        <option value="10:00">10:00</option>
                        <option value="12:00">12:00</option>
                        <option value="14:30">14:30</option>
                        <option value="17:00">17:00</option>
                        <option value="19:00">19:00</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Комментарий</label>
                    <textarea
                      rows="2"
                      className="form-control"
                      placeholder="Пожелания по просмотру..."
                      value={requestForm.comment}
                      onChange={(e) =>
                        setRequestForm({ ...requestForm, comment: e.target.value })
                      }
                    />
                  </div>

                  <button type="submit" className="btn btn-gold" style={{ width: '100%' }}>
                    Отправить заявку
                  </button>
                </form>
              )}

              <div className="security-guarantee-note">
                <ShieldCheck size={16} />
                <span>Документы объекта проверены юристами агентства</span>
              </div>
            </div>
          </aside>
        </div>

        {/* Similar Properties */}
        {similarProperties.length > 0 && (
          <section className="similar-properties-section">
            <div className="section-header">
              <span className="section-subtitle">Рекомендации</span>
              <h2 className="section-title">Похожие объекты в Оренбурге</h2>
            </div>
            <div className="similar-grid">
              {similarProperties.map((simProp) => (
                <PropertyCard
                  key={simProp.id}
                  property={simProp}
                  isFavorite={favorites.includes(simProp.id)}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div className="lightbox-overlay" onClick={() => setLightboxOpen(false)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightboxOpen(false)}
            >
              <X size={26} />
            </button>

            <img
              src={images[activeImageIdx]}
              alt={property.title}
              className="lightbox-img"
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className="lightbox-nav lightbox-prev"
                  onClick={handlePrevImage}
                >
                  <ChevronLeft size={28} />
                </button>
                <button
                  type="button"
                  className="lightbox-nav lightbox-next"
                  onClick={handleNextImage}
                >
                  <ChevronRight size={28} />
                </button>
              </>
            )}

            <div className="lightbox-caption">
              <span>
                {property.title} — Фото {activeImageIdx + 1} из {images.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyDetails;
