import React from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  MapPin,
  Maximize2,
  BedDouble,
  Layers,
  ArrowUpRight,
  ShieldCheck
} from 'lucide-react';
import { formatPrice, formatPricePerSqm, getStatusBadge } from '../../data/propertiesData';
import './PropertyCard.css';

const PropertyCard = ({
  property,
  isFavorite = false,
  onToggleFavorite
}) => {
  const mainImage =
    property.images && property.images.length > 0
      ? property.images[0]
      : '/uploads/prop-101-1.jpg';

  const statusInfo = getStatusBadge(property.status);
  const pricePerSqm = formatPricePerSqm(property.price, property.area, property.dealType);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite(property.id);
    }
  };

  return (
    <article className="property-card">
      <div className="property-card-media">
        <Link to={`/property/${property.id}`} className="property-image-link">
          <img
            src={mainImage}
            alt={property.title}
            className="property-card-img"
            loading="lazy"
          />
          <div className="property-image-overlay" />
        </Link>

        <div className="property-card-badges">
          <span className="deal-badge">{property.dealType}</span>
          {property.status !== 'active' && (
            <span className={`status-badge ${statusInfo.className}`}>
              {statusInfo.label}
            </span>
          )}
          {property.isFloodSafe !== false && (
            <span
              className="flood-safe-badge"
              title="Объект находится на возвышенности вне зоны паводка 2024 года"
            >
              <ShieldCheck size={12} /> Вне зоны паводка
            </span>
          )}
        </div>

        <button
          type="button"
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleFavoriteClick}
          aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        >
          <Heart size={17} />
        </button>
      </div>

      <div className="property-card-body">
        <div className="property-price-row">
          <div className="property-price">
            {formatPrice(property.price, property.dealType)}
          </div>
          {pricePerSqm && <span className="property-price-sqm">{pricePerSqm}</span>}
        </div>

        <Link to={`/property/${property.id}`} className="property-title-link">
          <h3 className="property-title">{property.title}</h3>
        </Link>

        <div className="property-location">
          <MapPin size={14} className="location-icon" />
          <span>
            {property.district} р-н, {property.address}
          </span>
        </div>

        <div className="property-specs">
          <div className="spec-item">
            <BedDouble size={15} className="spec-icon" />
            <span>{property.rooms} комн.</span>
          </div>
          <div className="spec-item">
            <Maximize2 size={14} className="spec-icon" />
            <span>{property.area} м²</span>
          </div>
          <div className="spec-item">
            <Layers size={14} className="spec-icon" />
            <span>
              {property.type === 'cottage' || property.type === 'house'
                ? `${property.totalFloors} эт.${property.plotArea ? ` • ${property.plotArea}` : ''}`
                : `${property.floor}/${property.totalFloors} эт.`}
            </span>
          </div>
        </div>

        <div className="property-card-footer">
          <span className="property-type-text">{property.typeLabel}</span>
          <Link to={`/property/${property.id}`} className="property-details-link">
            Подробнее <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default PropertyCard;
