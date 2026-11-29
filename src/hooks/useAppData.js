import { useState, useEffect, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { api, tokenStorage } from '../utils/api';

const STORAGE_KEYS = {
  CURRENT_USER: 'tvoydom_orenburg_current_user_v2',
  FAVORITES: 'tvoydom_orenburg_favorites_v1'
};

export const useAppData = (onNotify) => {
  const [currentUser, setCurrentUser] = useLocalStorage(STORAGE_KEYS.CURRENT_USER, null);
  const [favorites, setFavorites] = useLocalStorage(STORAGE_KEYS.FAVORITES, []);

  const [properties, setProperties] = useState([]);
  const [requests, setRequests] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  const notifyError = useCallback(
    (err) => onNotify && onNotify(err.message || 'Произошла ошибка', 'error'),
    [onNotify]
  );

  // Загрузка каталога (loading → success | error)
  const loadProperties = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      setProperties(await api.getProperties());
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProperties();
  }, [loadProperties]);

  // Заявки доступны только авторизованным пользователям
  useEffect(() => {
    if (!currentUser) {
      setRequests([]);
      return;
    }
    api
      .getRequests()
      .then(setRequests)
      .catch(() => setRequests([]));
  }, [currentUser?.id]);

  // Сессия истекла (401 от сервера)
  useEffect(() => {
    const onExpired = () => {
      setCurrentUser(null);
      onNotify && onNotify('Сессия истекла. Войдите снова.', 'info');
    };
    window.addEventListener('auth-expired', onExpired);
    return () => window.removeEventListener('auth-expired', onExpired);
  }, [setCurrentUser, onNotify]);

  // Если токена нет, а пользователь сохранён — сбрасываем; если токен есть — синхронизируем профиль с БД
  useEffect(() => {
    if (currentUser && !tokenStorage.get()) {
      setCurrentUser(null);
      return;
    }
    if (tokenStorage.get()) {
      api
        .me()
        .then((res) => {
          if (res?.user) setCurrentUser(res.user);
        })
        .catch(() => {});
    }
  }, []);

  const handleToggleFavorite = useCallback(
    (propertyId) => {
      setFavorites((prev) => {
        const exists = prev.includes(propertyId);
        onNotify &&
          onNotify(exists ? 'Объект удалён из списка избранного' : 'Объект сохранён в избранное');
        return exists ? prev.filter((id) => id !== propertyId) : [...prev, propertyId];
      });
    },
    [setFavorites, onNotify]
  );

  // ---------- Авторизация ----------
  const finishAuth = (res, welcome) => {
    tokenStorage.set(res.token);
    setCurrentUser(res.user);
    onNotify && onNotify(welcome(res.user));
    return { success: true, user: res.user };
  };

  const handleLogin = async (email, password, role) => {
    try {
      const res = await api.login(email, password, role);
      return finishAuth(res, (u) => `Добро пожаловать, ${u.name}!`);
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const handleRegister = async (userData) => {
    try {
      const res = await api.register(userData);
      return finishAuth(res, (u) => `Регистрация успешна! Добро пожаловать, ${u.name}`);
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const handleLogout = () => {
    tokenStorage.clear();
    setCurrentUser(null);
    onNotify && onNotify('Вы вышли из учётной записи', 'info');
  };

  const handleUpdateProfile = async (fields) => {
    if (!currentUser) return;
    try {
      const res = await api.updateUserProfile(currentUser.id, fields);
      setCurrentUser(res.user);
      onNotify && onNotify('Личные данные профиля обновлены');
    } catch (err) {
      notifyError(err);
    }
  };

  // ---------- Объекты (CRUD, только риелтор) ----------
  const handleSaveProperty = async (payload, isEdit) => {
    try {
      const saved = isEdit
        ? await api.updateProperty(payload.id, payload)
        : await api.createProperty(payload);
      setProperties((prev) =>
        isEdit ? prev.map((p) => (p.id === saved.id ? saved : p)) : [saved, ...prev]
      );
      onNotify &&
        onNotify(
          isEdit
            ? 'Изменения объекта успешно сохранены'
            : 'Новый объект опубликован в каталоге Оренбурга!'
        );
      return saved;
    } catch (err) {
      notifyError(err);
      return null;
    }
  };

  const handleUpdatePropertyStatus = async (propertyId, status) => {
    try {
      const updated = await api.updatePropertyStatus(propertyId, status);
      setProperties((prev) => prev.map((p) => (p.id === propertyId ? updated : p)));
      const labels = { active: 'Активно', sold: 'Продано', rented: 'Сдано' };
      onNotify && onNotify(`Статус объявления изменён на «${labels[status]}»`);
    } catch (err) {
      notifyError(err);
    }
  };

  const handleDeleteProperty = async (propertyId) => {
    try {
      await api.deleteProperty(propertyId);
      setProperties((prev) => prev.filter((p) => p.id !== propertyId));
      setFavorites((prev) => prev.filter((id) => id !== propertyId));
      onNotify && onNotify('Объявление удалено из каталога');
    } catch (err) {
      notifyError(err);
    }
  };

  // ---------- Заявки ----------
  const handleCreateRequest = async (reqData) => {
    try {
      const created = await api.createRequest(reqData);
      setRequests((prev) => [created, ...prev]);
      onNotify && onNotify('Заявка на просмотр отправлена риелтору!');
      return true;
    } catch (err) {
      notifyError(err);
      return false;
    }
  };

  const updateRequestStatus = async (requestId, status, message, type) => {
    try {
      const updated = await api.updateRequestStatus(requestId, status);
      setRequests((prev) => prev.map((r) => (r.id === requestId ? updated : r)));
      onNotify && onNotify(message, type);
    } catch (err) {
      notifyError(err);
    }
  };

  const handleUpdateRequestStatus = (id, status) =>
    updateRequestStatus(id, status, 'Статус заявки обновлён');

  const handleCancelRequest = (id) =>
    updateRequestStatus(id, 'cancelled', 'Заявка на просмотр отменена', 'info');

  const handleSubmitCallback = async (formInfo) => {
    try {
      await api.submitCallback(formInfo);
      onNotify && onNotify(`Спасибо, ${formInfo.name}! Ваше обращение передано специалисту.`);
    } catch (err) {
      notifyError(err);
    }
  };

  return {
    properties,
    currentUser,
    favorites,
    requests,
    isLoading,
    loadError,
    retryLoad: loadProperties,
    handleToggleFavorite,
    handleLogin,
    handleRegister,
    handleLogout,
    handleUpdateProfile,
    handleSaveProperty,
    handleUpdatePropertyStatus,
    handleDeleteProperty,
    handleCreateRequest,
    handleUpdateRequestStatus,
    handleCancelRequest,
    handleSubmitCallback
  };
};
