import { useState, useEffect, useCallback, useRef } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { api, tokenStorage } from '../utils/api';
import {
  INITIAL_PROPERTIES,
  DEMO_USERS,
  INITIAL_REQUESTS
} from '../data/propertiesData';

const STORAGE_KEYS = {
  CURRENT_USER: 'tvoydom_orenburg_current_user_v2',
  FAVORITES: 'tvoydom_orenburg_favorites_v1',
  DEMO_PROPERTIES: 'tvoydom_static_properties_v1',
  DEMO_REQUESTS: 'tvoydom_static_requests_v1'
};

const isStaticHosting = () =>
  typeof window !== 'undefined' &&
  !import.meta.env.VITE_API_URL &&
  window.location.hostname !== 'localhost' &&
  window.location.hostname !== '127.0.0.1';

const readJsonStorage = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const useAppData = (onNotify) => {
  const [currentUser, setCurrentUser] = useLocalStorage(STORAGE_KEYS.CURRENT_USER, null);
  const [favorites, setFavorites] = useLocalStorage(STORAGE_KEYS.FAVORITES, []);

  const [properties, setProperties] = useState([]);
  const [requests, setRequests] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const demoModeRef = useRef(isStaticHosting());

  const notifyError = useCallback(
    (err) => onNotify && onNotify(err.message || 'Произошла ошибка', 'error'),
    [onNotify]
  );

  // Загрузка каталога (loading → success | error; на статическом хостинге Vercel — локальная БД)
  const loadProperties = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);

    if (demoModeRef.current) {
      const saved = readJsonStorage(STORAGE_KEYS.DEMO_PROPERTIES, INITIAL_PROPERTIES);
      setProperties(saved);
      setIsLoading(false);
      return;
    }

    try {
      setProperties(await api.getProperties());
    } catch (err) {
      if (isStaticHosting()) {
        demoModeRef.current = true;
        setProperties(readJsonStorage(STORAGE_KEYS.DEMO_PROPERTIES, INITIAL_PROPERTIES));
      } else {
        setLoadError(err.message);
      }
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
    if (demoModeRef.current) {
      const allReqs = readJsonStorage(STORAGE_KEYS.DEMO_REQUESTS, INITIAL_REQUESTS);
      setRequests(
        currentUser.role === 'realtor'
          ? allReqs
          : allReqs.filter((r) => r.userId === currentUser.id)
      );
      return;
    }
    api
      .getRequests()
      .then(setRequests)
      .catch(() => setRequests([]));
  }, [currentUser]);

  // Сессия истекла (401 от сервера)
  useEffect(() => {
    const onExpired = () => {
      setCurrentUser(null);
      onNotify && onNotify('Сессия истекла. Войдите снова.', 'info');
    };
    window.addEventListener('auth-expired', onExpired);
    return () => window.removeEventListener('auth-expired', onExpired);
  }, [setCurrentUser, onNotify]);

  // Синхронизация профиля с БД при наличии токена
  useEffect(() => {
    if (demoModeRef.current) return;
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    if (demoModeRef.current) {
      const found = DEMO_USERS.find(
        (u) =>
          u.email.toLowerCase() === email.trim().toLowerCase() &&
          u.password === password &&
          u.role === role
      );
      if (!found) {
        return { success: false, message: 'Неверный email, пароль или выбранная роль.' };
      }
      const { password: _pwd, ...safeUser } = found;
      return finishAuth({ token: 'static-demo-token', user: safeUser }, (u) => `Добро пожаловать, ${u.name}!`);
    }
    try {
      const res = await api.login(email, password, role);
      return finishAuth(res, (u) => `Добро пожаловать, ${u.name}!`);
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const handleRegister = async (userData) => {
    if (demoModeRef.current) {
      const safeUser = {
        id: `${userData.role}-${Date.now()}`,
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        role: userData.role,
        avatar: userData.role === 'realtor' ? '/uploads/realtor-1.jpg' : '/uploads/client-1.jpg',
        preferredDistrict: userData.preferredDistrict || 'Ленинский'
      };
      return finishAuth(
        { token: 'static-demo-token', user: safeUser },
        (u) => `Регистрация успешна! Добро пожаловать, ${u.name}`
      );
    }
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
    if (demoModeRef.current) {
      setCurrentUser({ ...currentUser, ...fields });
      onNotify && onNotify('Личные данные профиля обновлены');
      return;
    }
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
    if (demoModeRef.current) {
      const saved = isEdit
        ? { ...payload }
        : {
            ...payload,
            id: `prop-${Date.now()}`,
            createdAt: new Date().toISOString().slice(0, 10)
          };
      setProperties((prev) => {
        const next = isEdit ? prev.map((p) => (p.id === saved.id ? saved : p)) : [saved, ...prev];
        window.localStorage.setItem(STORAGE_KEYS.DEMO_PROPERTIES, JSON.stringify(next));
        return next;
      });
      onNotify &&
        onNotify(
          isEdit
            ? 'Изменения объекта успешно сохранены'
            : 'Новый объект опубликован в каталоге Оренбурга!'
        );
      return saved;
    }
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
    const labels = { active: 'Активно', sold: 'Продано', rented: 'Сдано' };
    if (demoModeRef.current) {
      setProperties((prev) => {
        const next = prev.map((p) => (p.id === propertyId ? { ...p, status } : p));
        window.localStorage.setItem(STORAGE_KEYS.DEMO_PROPERTIES, JSON.stringify(next));
        return next;
      });
      onNotify && onNotify(`Статус объявления изменён на «${labels[status]}»`);
      return;
    }
    try {
      const updated = await api.updatePropertyStatus(propertyId, status);
      setProperties((prev) => prev.map((p) => (p.id === propertyId ? updated : p)));
      onNotify && onNotify(`Статус объявления изменён на «${labels[status]}»`);
    } catch (err) {
      notifyError(err);
    }
  };

  const handleDeleteProperty = async (propertyId) => {
    if (demoModeRef.current) {
      setProperties((prev) => {
        const next = prev.filter((p) => p.id !== propertyId);
        window.localStorage.setItem(STORAGE_KEYS.DEMO_PROPERTIES, JSON.stringify(next));
        return next;
      });
      setFavorites((prev) => prev.filter((id) => id !== propertyId));
      onNotify && onNotify('Объявление удалено из каталога');
      return;
    }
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
    if (demoModeRef.current) {
      const created = {
        ...reqData,
        id: `req-${Date.now()}`,
        status: 'new',
        createdAt: new Date().toISOString().slice(0, 10)
      };
      setRequests((prev) => {
        const next = [created, ...prev];
        window.localStorage.setItem(STORAGE_KEYS.DEMO_REQUESTS, JSON.stringify(next));
        return next;
      });
      onNotify && onNotify('Заявка на просмотр отправлена риелтору!');
      return true;
    }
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
    if (demoModeRef.current) {
      setRequests((prev) => {
        const next = prev.map((r) => (r.id === requestId ? { ...r, status } : r));
        window.localStorage.setItem(STORAGE_KEYS.DEMO_REQUESTS, JSON.stringify(next));
        return next;
      });
      onNotify && onNotify(message, type);
      return;
    }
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
    if (demoModeRef.current) {
      onNotify && onNotify(`Спасибо, ${formInfo.name}! Ваше обращение передано специалисту.`);
      return;
    }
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
