import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  PlusCircle,
  Save,
  Image as ImageIcon,
  Trash2,
  MapPin,
  ShieldAlert,
  ArrowLeft,
  Upload,
  Loader2
} from 'lucide-react';
import { api } from '../../utils/api';
import {
  ORENBURG_DISTRICTS,
  PROPERTY_TYPES,
  DEAL_TYPES,
  AVAILABLE_FEATURES
} from '../../data/propertiesData';
import './AddProperty.css';

const DISTRICT_COORDS_PRESETS = {
  'Ленинский': [51.7654, 55.1380],
  'Центральный': [51.7682, 55.0970],
  'Дзержинский': [51.8325, 55.1685],
  'Промышленный': [51.7980, 55.0810],
  'Оренбургский район (Пригород)': [51.7845, 55.2610]
};

const AddProperty = ({
  currentUser,
  properties = [],
  onSaveProperty
}) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);
  const existingProp = isEditMode ? properties.find((p) => p.id === id) : null;

  const [formData, setFormData] = useState({
    title: '',
    type: 'apartment',
    dealType: 'Покупка',
    status: 'active',
    price: '',
    area: '',
    livingArea: '',
    kitchenArea: '',
    plotArea: '',
    rooms: 2,
    floor: 5,
    totalFloors: 16,
    yearBuilt: 2024,
    ceilingHeight: '2.95 м',
    bathroom: 'Раздельный',
    district: 'Ленинский',
    address: '',
    residentialComplex: '',
    lat: 51.7654,
    lon: 55.1380,
    description: '',
    features: ['Дизайнерский ремонт', 'Панорамные окна'],
    images: [
      '/uploads/prop-101-1.jpg',
      '/uploads/prop-101-2.jpg'
    ]
  });

  const [newImageUrl, setNewImageUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (existingProp) {
      setFormData({
        title: existingProp.title || '',
        type: existingProp.type || 'apartment',
        dealType: existingProp.dealType || 'Покупка',
        status: existingProp.status || 'active',
        price: existingProp.price || '',
        area: existingProp.area || '',
        livingArea: existingProp.livingArea || '',
        kitchenArea: existingProp.kitchenArea || '',
        plotArea: existingProp.plotArea || '',
        rooms: existingProp.rooms || 2,
        floor: existingProp.floor || 1,
        totalFloors: existingProp.totalFloors || 10,
        yearBuilt: existingProp.yearBuilt || 2024,
        ceilingHeight: existingProp.ceilingHeight || '2.85 м',
        bathroom: existingProp.bathroom || 'Совмещенный',
        district: existingProp.district || 'Ленинский',
        address: existingProp.address || '',
        residentialComplex: existingProp.residentialComplex || '',
        lat: existingProp.coordinates?.[0] || 51.7682,
        lon: existingProp.coordinates?.[1] || 55.0970,
        description: existingProp.description || '',
        features: existingProp.features || [],
        images: existingProp.images || []
      });
    }
  }, [existingProp]);

  if (!currentUser || currentUser.role !== 'realtor') {
    return (
      <div className="container add-prop-guard">
        <div className="add-prop-guard-card">
          <ShieldAlert size={48} className="guard-alert-icon" />
          <h2>Доступ только для риелторов</h2>
          <p>
            Обычный пользователь не может размещать или редактировать объекты недвижимости.
          </p>
          <Link to="/login" className="btn btn-primary">
            Войти как риелтор
          </Link>
        </div>
      </div>
    );
  }

  const handleDistrictChange = (newDistrict) => {
    const coords = DISTRICT_COORDS_PRESETS[newDistrict] || [51.7682, 55.0970];
    setFormData((prev) => ({
      ...prev,
      district: newDistrict,
      lat: coords[0],
      lon: coords[1]
    }));
  };

  const handleFeatureToggle = (feat) => {
    setFormData((prev) => {
      const exists = prev.features.includes(feat);
      return {
        ...prev,
        features: exists
          ? prev.features.filter((f) => f !== feat)
          : [...prev.features, feat]
      };
    });
  };

  const handleAddImage = () => {
    if (!newImageUrl.trim()) return;
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, newImageUrl.trim()]
    }));
    setNewImageUrl('');
  };

  const handleFilesUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setIsUploading(true);
    try {
      const data = await api.uploadPhotos(files);
      if (data.urls && data.urls.length > 0) {
        setFormData((prev) => ({
          ...prev,
          images: [...prev.images, ...data.urls]
        }));
      }
    } catch (err) {
      alert(err.message || 'Ошибка загрузки файлов');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleRemoveImage = (idx) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx)
    }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) errs.title = 'Укажите название объекта недвижимости';
    if (!formData.price || Number(formData.price) <= 0) errs.price = 'Укажите корректную стоимость';
    if (!formData.area || Number(formData.area) <= 0) errs.area = 'Укажите площадь объекта';
    if (!formData.address.trim()) errs.address = 'Укажите улицу и номер дома в Оренбурге';
    if (!formData.description.trim()) errs.description = 'Добавьте подробное описание объекта';
    if (formData.images.length === 0) errs.images = 'Добавьте хотя бы одну фотографию';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const typeObj = PROPERTY_TYPES.find((t) => t.value === formData.type);

    const payload = {
      id: existingProp ? existingProp.id : `prop-${Date.now()}`,
      title: formData.title.trim(),
      type: formData.type,
      typeLabel: typeObj ? typeObj.label : 'Квартира',
      dealType: formData.dealType,
      status: formData.status,
      price: Number(formData.price),
      area: Number(formData.area),
      livingArea: formData.livingArea ? Number(formData.livingArea) : null,
      kitchenArea: formData.kitchenArea ? Number(formData.kitchenArea) : null,
      plotArea: formData.plotArea.trim() || null,
      rooms: Number(formData.rooms),
      floor: Number(formData.floor),
      totalFloors: Number(formData.totalFloors),
      yearBuilt: Number(formData.yearBuilt) || 2024,
      ceilingHeight: formData.ceilingHeight || '2.85 м',
      bathroom: formData.bathroom || 'Совмещенный',
      district: formData.district,
      address: formData.address.trim(),
      residentialComplex: formData.residentialComplex.trim(),
      coordinates: [Number(formData.lat) || 51.7682, Number(formData.lon) || 55.0970],
      description: formData.description.trim(),
      features: formData.features,
      images: formData.images,
      createdAt: existingProp
        ? existingProp.createdAt
        : new Date().toISOString().split('T')[0],
      isFeatured: true,
      realtorId: currentUser.id,
      realtorName: currentUser.name,
      realtorPhone: currentUser.phone || '+7 (3532) 44-88-10',
      realtorEmail: currentUser.email,
      realtorAvatar:
        currentUser.avatar ||
        '/uploads/realtor-1.jpg'
    };

    const saved = await onSaveProperty(payload, isEditMode);
    if (saved) navigate(`/property/${saved.id}`);
  };

  return (
    <div className="add-property-page">
      <div className="container">
        <div className="add-prop-top-bar">
          <Link to="/realtor-dashboard" className="back-link-btn">
            <ArrowLeft size={16} /> В кабинет риелтора
          </Link>
        </div>

        <div className="add-property-card">
          <div className="add-prop-header">
            <h1>
              {isEditMode
                ? 'Редактирование объекта недвижимости'
                : 'Добавление нового объекта'}
            </h1>
            <p>Заполните основные параметры, адрес в Оренбурге и фотографии.</p>
          </div>

          <form className="add-prop-form" onSubmit={handleSubmit} noValidate>
            <div className="form-section-box">
              <h3>1. Основная информация</h3>

              <div className="form-group">
                <label className="form-label">Заголовок объявления *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Например: 3-комнатная квартира на ул. Чкалова в ЖК «Ривьера»"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
                {errors.title && <span className="form-error">{errors.title}</span>}
              </div>

              <div className="form-grid-4">
                <div className="form-group">
                  <label className="form-label">Тип недвижимости *</label>
                  <select
                    className="form-control"
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  >
                    {PROPERTY_TYPES.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Тип сделки *</label>
                  <select
                    className="form-control"
                    value={formData.dealType}
                    onChange={(e) => setFormData({ ...formData, dealType: e.target.value })}
                  >
                    {DEAL_TYPES.map((d) => (
                      <option key={d.value} value={d.value}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Стоимость (₽) *</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="8500000"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  />
                  {errors.price && <span className="form-error">{errors.price}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Статус</label>
                  <select
                    className="form-control"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  >
                    <option value="active">Активно</option>
                    <option value="sold">Продано</option>
                    <option value="rented">Сдано</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="form-section-box">
              <h3>
                <MapPin size={18} /> 2. Адрес в Оренбурге
              </h3>

              <div className="form-grid-3">
                <div className="form-group">
                  <label className="form-label">Район *</label>
                  <select
                    className="form-control"
                    value={formData.district}
                    onChange={(e) => handleDistrictChange(e.target.value)}
                  >
                    {ORENBURG_DISTRICTS.map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Улица и дом *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="ул. Салмышская, 64"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  />
                  {errors.address && <span className="form-error">{errors.address}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Жилой комплекс / КП</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="ЖК «Дубки»"
                    value={formData.residentialComplex}
                    onChange={(e) =>
                      setFormData({ ...formData, residentialComplex: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="form-section-box">
              <h3>3. Параметры объекта</h3>

              <div className="form-grid-4">
                <div className="form-group">
                  <label className="form-label">Общая площадь, м² *</label>
                  <input
                    type="number"
                    step="0.1"
                    className="form-control"
                    placeholder="72.5"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  />
                  {errors.area && <span className="form-error">{errors.area}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Количество комнат</label>
                  <input
                    type="number"
                    min="1"
                    max="15"
                    className="form-control"
                    value={formData.rooms}
                    onChange={(e) => setFormData({ ...formData, rooms: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Этаж</label>
                  <input
                    type="number"
                    min="1"
                    className="form-control"
                    value={formData.floor}
                    onChange={(e) => setFormData({ ...formData, floor: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Этажей в доме</label>
                  <input
                    type="number"
                    min="1"
                    className="form-control"
                    value={formData.totalFloors}
                    onChange={(e) => setFormData({ ...formData, totalFloors: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="form-section-box">
              <h3>4. Описание и удобства</h3>

              <div className="form-group" style={{ marginBottom: '18px' }}>
                <label className="form-label">Описание *</label>
                <textarea
                  rows="4"
                  className="form-control"
                  placeholder="Опишите планировку, состояние ремонта и инфраструктуру..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
                {errors.description && <span className="form-error">{errors.description}</span>}
              </div>

              <div className="features-checkbox-list">
                {AVAILABLE_FEATURES.map((feat) => {
                  const checked = formData.features.includes(feat);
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
              </div>
            </div>

            <div className="form-section-box">
              <h3>
                <ImageIcon size={18} /> 5. Фотографии объекта
              </h3>

              <div className="photo-upload-dropzone">
                <label className={`file-attach-btn ${isUploading ? 'uploading' : ''}`}>
                  {isUploading ? (
                    <>
                      <Loader2 size={18} className="spin-icon" />
                      <span>Загрузка фото на сервер...</span>
                    </>
                  ) : (
                    <>
                      <Upload size={18} />
                      <span>Прикрепить фотографии с компьютера</span>
                    </>
                  )}
                  <input
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp"
                    disabled={isUploading}
                    onChange={handleFilesUpload}
                    style={{ display: 'none' }}
                  />
                </label>
                <span className="upload-dropzone-hint">
                  Выберите одно или несколько фото (.jpg, .png, .webp). Файлы сохранятся в базе данных.
                </span>
              </div>

              <div className="photo-url-divider">
                <span>или добавьте по ссылке</span>
              </div>

              <div className="photo-url-adder">
                <input
                  type="url"
                  className="form-control"
                  placeholder="Вставьте ссылку (URL) на фото..."
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                />
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={handleAddImage}
                >
                  <PlusCircle size={16} /> Добавить ссылку
                </button>
              </div>

              {errors.images && <span className="form-error">{errors.images}</span>}

              <div className="uploaded-photos-grid">
                {formData.images.map((imgUrl, idx) => (
                  <div key={idx} className="uploaded-photo-item">
                    <img src={imgUrl} alt={`Фото ${idx + 1}`} />
                    <button
                      type="button"
                      className="remove-photo-btn"
                      onClick={() => handleRemoveImage(idx)}
                      title="Удалить фото"
                    >
                      <Trash2 size={14} />
                    </button>
                    {idx === 0 && <span className="main-photo-tag">Главное фото</span>}
                  </div>
                ))}
              </div>
            </div>

            <div className="add-prop-submit-bar">
              <button type="submit" className="btn btn-gold btn-lg">
                <Save size={18} />
                <span>{isEditMode ? 'Сохранить изменения' : 'Опубликовать объект'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProperty;
