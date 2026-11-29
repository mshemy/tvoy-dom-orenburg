import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  LayoutGrid,
  Map,
  SearchX,
  RotateCcw,
  AlertTriangle
} from 'lucide-react';
import SearchFilters from '../../components/SearchFilters/SearchFilters';
import PropertyCard from '../../components/PropertyCard/PropertyCard';
import YandexMap from '../../components/YandexMap/YandexMap';
import './Catalog.css';

const DEFAULT_FILTERS = {
  searchQuery: '',
  type: '',
  dealType: '',
  district: '',
  minPrice: '',
  maxPrice: '',
  rooms: [],
  minArea: '',
  maxArea: '',
  features: [],
  onlyActive: false,
  onlyFloodSafe: false,
  sortBy: 'date-desc'
};

const Catalog = ({
  properties = [],
  favorites = [],
  onToggleFavorite,
  isLoading = false,
  loadError = null,
  onRetry
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showMap, setShowMap] = useState(searchParams.get('view') === 'map');

  const [filters, setFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    searchQuery: searchParams.get('q') || '',
    type: searchParams.get('type') || '',
    dealType: searchParams.get('dealType') || '',
    district: searchParams.get('district') || '',
    maxPrice: searchParams.get('maxPrice') || ''
  }));

  useEffect(() => {
    const q = searchParams.get('q');
    const type = searchParams.get('type');
    const dealType = searchParams.get('dealType');
    const district = searchParams.get('district');
    const maxPrice = searchParams.get('maxPrice');

    if (q || type || dealType || district || maxPrice) {
      setFilters((prev) => ({
        ...prev,
        searchQuery: q !== null ? q : prev.searchQuery,
        type: type !== null ? type : prev.type,
        dealType: dealType !== null ? dealType : prev.dealType,
        district: district !== null ? district : prev.district,
        maxPrice: maxPrice !== null ? maxPrice : prev.maxPrice
      }));
    }
  }, [searchParams]);

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setSearchParams({});
  };

  const filteredAndSortedProperties = useMemo(() => {
    return properties
      .filter((prop) => {
        if (filters.onlyActive && prop.status !== 'active') return false;
        if (filters.onlyFloodSafe && prop.isFloodSafe === false) return false;
        if (filters.type && prop.type !== filters.type) return false;
        if (filters.dealType && prop.dealType !== filters.dealType) return false;
        if (filters.district && prop.district !== filters.district) return false;
        if (filters.minPrice !== '' && Number(prop.price) < Number(filters.minPrice)) return false;
        if (filters.maxPrice !== '' && Number(prop.price) > Number(filters.maxPrice)) return false;
        if (filters.minArea !== '' && Number(prop.area) < Number(filters.minArea)) return false;
        if (filters.maxArea !== '' && Number(prop.area) > Number(filters.maxArea)) return false;

        if (filters.rooms && filters.rooms.length > 0) {
          const matchesRoom = filters.rooms.some((r) =>
            r === 4 ? Number(prop.rooms) >= 4 : Number(prop.rooms) === Number(r)
          );
          if (!matchesRoom) return false;
        }

        if (filters.features && filters.features.length > 0) {
          const propFeatures = prop.features || [];
          const hasAllFeatures = filters.features.every((f) => propFeatures.includes(f));
          if (!hasAllFeatures) return false;
        }

        if (filters.searchQuery && filters.searchQuery.trim() !== '') {
          const q = filters.searchQuery.toLowerCase().trim();
          const searchable = [
            prop.title,
            prop.address,
            prop.district,
            prop.residentialComplex,
            prop.description,
            prop.typeLabel
          ]
            .filter(Boolean)
            .join(' ')
            .toLowerCase();

          if (!searchable.includes(q)) return false;
        }

        return true;
      })
      .sort((a, b) => {
        switch (filters.sortBy) {
          case 'price-asc':
            return Number(a.price) - Number(b.price);
          case 'price-desc':
            return Number(b.price) - Number(a.price);
          case 'area-desc':
            return Number(b.area) - Number(a.area);
          case 'area-asc':
            return Number(a.area) - Number(b.area);
          case 'date-asc':
            return new Date(a.createdAt) - new Date(b.createdAt);
          case 'date-desc':
          default:
            return new Date(b.createdAt) - new Date(a.createdAt);
        }
      });
  }, [properties, filters]);

  return (
    <div className="catalog-page">
      <div className="catalog-banner">
        <div className="container catalog-banner-inner">
          <div>
            <h1 className="catalog-title">Каталог недвижимости Оренбурга</h1>
            <p className="catalog-subtitle">
              Квартиры, дома, коттеджи и коммерческие помещения
            </p>
          </div>

          <button
            type="button"
            className="map-toggle-pill"
            onClick={() => setShowMap(!showMap)}
          >
            {showMap ? <LayoutGrid size={16} /> : <Map size={16} />}
            <span>{showMap ? 'Скрыть карту' : 'Показать на карте'}</span>
          </button>
        </div>
      </div>

      <div className="container catalog-content">
        <SearchFilters
          filters={filters}
          onFilterChange={setFilters}
          onResetFilters={handleResetFilters}
          totalCount={filteredAndSortedProperties.length}
        />

        {showMap && !isLoading && (
          <div className="catalog-map-section animate-fade-in">
            <YandexMap
              properties={filteredAndSortedProperties}
              height="480px"
              title={`Объекты на карте Оренбурга (${filteredAndSortedProperties.length})`}
            />
          </div>
        )}

        {/* 1. LOADING STATE */}
        {isLoading ? (
          <div className="catalog-grid-layout">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="skeleton-card">
                <div className="skeleton-media" />
                <div className="skeleton-body">
                  <div className="skeleton-line skeleton-line-lg" />
                  <div className="skeleton-line skeleton-line-md" />
                  <div className="skeleton-line skeleton-line-sm" />
                </div>
              </div>
            ))}
          </div>
        ) : loadError ? (
          /* 2. ERROR STATE */
          <div className="catalog-empty-state animate-fade-in">
            <div className="empty-icon-wrap">
              <AlertTriangle size={38} />
            </div>
            <h3>Ошибка загрузки данных</h3>
            <p>{loadError}</p>
            {onRetry && (
              <button type="button" className="btn btn-primary btn-sm" onClick={onRetry}>
                Повторить попытку
              </button>
            )}
          </div>
        ) : filteredAndSortedProperties.length === 0 ? (
          /* 3. EMPTY STATE */
          <div className="catalog-empty-state animate-fade-in">
            <div className="empty-icon-wrap">
              <SearchX size={38} />
            </div>
            <h3>По заданным параметрам объекты не найдены</h3>
            <p>Попробуйте изменить диапазон цены, площадь или район Оренбурга.</p>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={handleResetFilters}
            >
              <RotateCcw size={15} /> Сбросить фильтры
            </button>
          </div>
        ) : (
          /* 4. DATA GRID */
          <div className="catalog-grid-layout animate-fade-in">
            {filteredAndSortedProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                isFavorite={favorites.includes(property.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;
