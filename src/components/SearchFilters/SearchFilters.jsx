import React, { useState } from 'react';
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  ArrowUpDown,
  ShieldCheck
} from 'lucide-react';
import {
  ORENBURG_DISTRICTS,
  PROPERTY_TYPES,
  DEAL_TYPES,
  AVAILABLE_FEATURES
} from '../../data/propertiesData';
import './SearchFilters.css';

const SearchFilters = ({
  filters,
  onFilterChange,
  onResetFilters,
  totalCount = 0
}) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleInputChange = (field, value) => {
    onFilterChange({
      ...filters,
      [field]: value
    });
  };

  const handleRoomToggle = (roomVal) => {
    const currentRooms = filters.rooms || [];
    const exists = currentRooms.includes(roomVal);
    const updated = exists
      ? currentRooms.filter((r) => r !== roomVal)
      : [...currentRooms, roomVal];
    handleInputChange('rooms', updated);
  };

  const handleFeatureToggle = (feat) => {
    const currentFeatures = filters.features || [];
    const exists = currentFeatures.includes(feat);
    const updated = exists
      ? currentFeatures.filter((f) => f !== feat)
      : [...currentFeatures, feat];
    handleInputChange('features', updated);
  };

  const hasActiveFilters = Boolean(
    filters.searchQuery ||
      filters.type ||
      filters.dealType ||
      filters.district ||
      filters.minPrice ||
      filters.maxPrice ||
      filters.minArea ||
      filters.maxArea ||
      filters.onlyActive ||
      filters.onlyFloodSafe ||
      (filters.rooms && filters.rooms.length > 0) ||
      (filters.features && filters.features.length > 0)
  );

  return (
    <section className="search-filters-card">
      {/* Main Filter Grid */}
      <div className="filters-main-grid">
        <div className="filter-box filter-box-search">
          <label className="filter-label">Поиск по улице, ЖК или описанию</label>
          <div className="search-input-wrap">
            <Search size={16} className="search-input-icon" />
            <input
              type="text"
              className="filter-input with-icon"
              placeholder="Чкалова, ЖК Дубки, Пригородный..."
              value={filters.searchQuery || ''}
              onChange={(e) => handleInputChange('searchQuery', e.target.value)}
            />
          </div>
        </div>

        <div className="filter-box">
          <label className="filter-label">Тип сделки</label>
          <select
            className="filter-select"
            value={filters.dealType || ''}
            onChange={(e) => handleInputChange('dealType', e.target.value)}
          >
            <option value="">Все типы сделок</option>
            {DEAL_TYPES.map((deal) => (
              <option key={deal.value} value={deal.value}>
                {deal.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-box">
          <label className="filter-label">Тип недвижимости</label>
          <select
            className="filter-select"
            value={filters.type || ''}
            onChange={(e) => handleInputChange('type', e.target.value)}
          >
            <option value="">Все объекты</option>
            {PROPERTY_TYPES.map((pt) => (
              <option key={pt.value} value={pt.value}>
                {pt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-box">
          <label className="filter-label">Район Оренбурга</label>
          <select
            className="filter-select"
            value={filters.district || ''}
            onChange={(e) => handleInputChange('district', e.target.value)}
          >
            <option value="">Все районы</option>
            {ORENBURG_DISTRICTS.map((dist) => (
              <option key={dist} value={dist}>
                {dist}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-box">
          <label className="filter-label">Стоимость, ₽</label>
          <div className="range-inputs">
            <input
              type="number"
              className="filter-input"
              placeholder="От"
              min="0"
              value={filters.minPrice || ''}
              onChange={(e) => handleInputChange('minPrice', e.target.value)}
            />
            <span className="range-sep">—</span>
            <input
              type="number"
              className="filter-input"
              placeholder="До"
              min="0"
              value={filters.maxPrice || ''}
              onChange={(e) => handleInputChange('maxPrice', e.target.value)}
            />
          </div>
        </div>

        <div className="filter-box">
          <label className="filter-label">Площадь, м²</label>
          <div className="range-inputs">
            <input
              type="number"
              className="filter-input"
              placeholder="От"
              min="0"
              value={filters.minArea || ''}
              onChange={(e) => handleInputChange('minArea', e.target.value)}
            />
            <span className="range-sep">—</span>
            <input
              type="number"
              className="filter-input"
              placeholder="До"
              min="0"
              value={filters.maxArea || ''}
              onChange={(e) => handleInputChange('maxArea', e.target.value)}
            />
          </div>
        </div>

        <div className="filter-box">
          <label className="filter-label">Комнат</label>
          <div className="rooms-btn-group">
            {[
              { value: 1, label: '1' },
              { value: 2, label: '2' },
              { value: 3, label: '3' },
              { value: 4, label: '4+' }
            ].map((rm) => {
              const isSelected = (filters.rooms || []).includes(rm.value);
              return (
                <button
                  key={rm.value}
                  type="button"
                  className={`room-chip-btn ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleRoomToggle(rm.value)}
                >
                  {rm.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Expandable Additional Characteristics */}
      {showAdvanced && (
        <div className="filters-advanced-panel animate-fade-in">
          <div className="features-checkbox-list">
            {AVAILABLE_FEATURES.map((feat) => {
              const checked = (filters.features || []).includes(feat);
              return (
                <label key={feat} className="feature-checkbox-label">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleFeatureToggle(feat)}
                  />
                  <span>{feat}</span>
                </label>
              );
            })}
            <label className="feature-checkbox-label">
              <input
                type="checkbox"
                checked={Boolean(filters.onlyActive)}
                onChange={(e) => handleInputChange('onlyActive', e.target.checked)}
              />
              <span>Только со статусом «Активно»</span>
            </label>
            <label className="feature-checkbox-label flood-safe-filter-item">
              <input
                type="checkbox"
                checked={Boolean(filters.onlyFloodSafe)}
                onChange={(e) => handleInputChange('onlyFloodSafe', e.target.checked)}
              />
              <span className="flood-filter-text">
                <ShieldCheck size={14} className="flood-filter-icon" /> Только вне зоны паводка 2024
              </span>
            </label>
          </div>
        </div>
      )}

      {/* Bottom Controls Bar */}
      <div className="filters-bottom-bar">
        <div className="filters-bottom-left">
          <button
            type="button"
            className="advanced-toggle-link"
            onClick={() => setShowAdvanced(!showAdvanced)}
          >
            <SlidersHorizontal size={15} />
            <span>Дополнительные характеристики</span>
            {showAdvanced ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              className="reset-filters-link"
              onClick={onResetFilters}
            >
              <RotateCcw size={14} />
              Сбросить
            </button>
          )}
        </div>

        <div className="filters-bottom-right">
          <div className="sort-control-wrap">
            <ArrowUpDown size={15} className="sort-icon" />
            <select
              className="sort-select"
              value={filters.sortBy || 'date-desc'}
              onChange={(e) => handleInputChange('sortBy', e.target.value)}
            >
              <option value="date-desc">Сначала новые</option>
              <option value="price-asc">Сначала дешевле</option>
              <option value="price-desc">Сначала дороже</option>
              <option value="area-desc">По площади (убывание)</option>
              <option value="area-asc">По площади (возрастание)</option>
            </select>
          </div>

          <span className="found-results-text">
            Найдено: <strong>{totalCount}</strong>
          </span>
        </div>
      </div>
    </section>
  );
};

export default SearchFilters;
