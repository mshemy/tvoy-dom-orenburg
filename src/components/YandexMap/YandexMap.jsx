import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  ExternalLink,
  ArrowUpRight,
  BedDouble,
  Maximize2
} from 'lucide-react';
import { formatPrice } from '../../data/propertiesData';
import './YandexMap.css';

const YandexMap = ({
  properties = [],
  singleProperty = null,
  height = '480px',
  title = 'Карта объектов недвижимости Оренбурга'
}) => {
  const items = singleProperty ? [singleProperty] : properties;
  const [selectedProp, setSelectedProp] = useState(items[0] || null);

  useEffect(() => {
    if (singleProperty) {
      setSelectedProp(singleProperty);
    } else if (
      properties.length > 0 &&
      (!selectedProp || !properties.some((p) => p.id === selectedProp.id))
    ) {
      setSelectedProp(properties[0]);
    }
  }, [properties, singleProperty]);

  const activeCoords = selectedProp?.coordinates || [51.7682, 55.0970];
  const lat = activeCoords[0];
  const lon = activeCoords[1];

  const ptParam = items
    .slice(0, 15)
    .map((p) => {
      const c = p.coordinates || [51.7682, 55.0970];
      const isSelected = selectedProp && p.id === selectedProp.id;
      return `${c[1]},${c[0]},${isSelected ? 'pm2rdl' : 'pm2gnm'}`;
    })
    .join('~');

  const zoomLevel = singleProperty ? 16 : selectedProp ? 14 : 12;
  const widgetUrl = `https://yandex.ru/map-widget/v1/?ll=${lon}%2C${lat}&z=${zoomLevel}&pt=${ptParam}`;
  const externalYandexUrl = `https://yandex.ru/maps/48/orenburg/?ll=${lon}%2C${lat}&z=${zoomLevel}&pt=${lon}%2C${lat}`;

  return (
    <div className="yandex-map-wrapper">
      <div className="yandex-map-header">
        <h3 className="yandex-map-heading">{title}</h3>
        <a
          href={externalYandexUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="yandex-external-link"
        >
          Яндекс Карты <ExternalLink size={14} />
        </a>
      </div>

      <div
        className={`yandex-map-body ${singleProperty ? 'single-mode' : ''}`}
        style={{ minHeight: height }}
      >
        {!singleProperty && items.length > 0 && (
          <div className="map-objects-sidebar">
            <div className="map-sidebar-header">
              <span>Объекты ({items.length})</span>
            </div>
            <div className="map-objects-list">
              {items.map((prop) => {
                const isSelected = selectedProp?.id === prop.id;
                return (
                  <button
                    key={prop.id}
                    type="button"
                    className={`map-object-item ${isSelected ? 'active' : ''}`}
                    onClick={() => setSelectedProp(prop)}
                  >
                    <img
                      src={prop.images?.[0]}
                      alt={prop.title}
                      className="map-object-thumb"
                    />
                    <div className="map-object-info">
                      <span className="map-object-price">
                        {formatPrice(prop.price, prop.dealType)}
                      </span>
                      <span className="map-object-address">{prop.address}</span>
                      <span className="map-object-meta">
                        {prop.district} р-н • {prop.rooms} комн.
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="map-viewport" style={{ height }}>
          <iframe
            title="Яндекс Карта недвижимости Оренбурга"
            src={widgetUrl}
            width="100%"
            height="100%"
            frameBorder="0"
            allowFullScreen={true}
            className="yandex-iframe"
          />

          {selectedProp && !singleProperty && (
            <div className="map-floating-card">
              <div className="map-floating-main">
                <div>
                  <div className="map-floating-coords">
                    <MapPin size={13} />
                    <span>
                      {selectedProp.district} р-н, {selectedProp.address}
                    </span>
                  </div>
                  <div className="map-floating-price">
                    {formatPrice(selectedProp.price, selectedProp.dealType)}
                  </div>
                  <div className="map-floating-specs">
                    <span>
                      <BedDouble size={14} /> {selectedProp.rooms} комн.
                    </span>
                    <span>
                      <Maximize2 size={13} /> {selectedProp.area} м²
                    </span>
                  </div>
                </div>
                <Link to={`/property/${selectedProp.id}`} className="map-open-link">
                  Подробнее <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default YandexMap;
