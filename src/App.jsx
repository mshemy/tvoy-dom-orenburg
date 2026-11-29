import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import DataState from './components/DataState/DataState';
import Home from './pages/Home/Home';
import Catalog from './pages/Catalog/Catalog';
import PropertyDetails from './pages/PropertyDetails/PropertyDetails';
import About from './pages/About/About';
import Contacts from './pages/Contacts/Contacts';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import UserDashboard from './pages/UserDashboard/UserDashboard';
import RealtorDashboard from './pages/RealtorDashboard/RealtorDashboard';
import AddProperty from './pages/AddProperty/AddProperty';
import NotFound from './pages/NotFound/NotFound';
import { useAppData } from './hooks/useAppData';
import './App.css';

const App = () => {
  const [notification, setNotification] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setNotification({ message, type });
  }, []);

  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => setNotification(null), 4000);
    return () => clearTimeout(timer);
  }, [notification]);

  const {
    properties,
    currentUser,
    favorites,
    requests,
    isLoading,
    loadError,
    retryLoad,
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
  } = useAppData(showToast);

  // Страницы, зависящие от списка объектов: показываем loading / error
  const withData = (label, element) => (
    <DataState isLoading={isLoading} error={loadError} onRetry={retryLoad} label={label}>
      {element}
    </DataState>
  );

  return (
    <Router>
      <Layout
        currentUser={currentUser}
        favorites={favorites}
        onLogout={handleLogout}
        notification={notification}
        onCloseNotification={() => setNotification(null)}
      >
        <Routes>
          <Route
            path="/"
            element={
              <Home
                properties={properties}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onSubmitCallback={handleSubmitCallback}
                isLoading={isLoading}
                loadError={loadError}
                onRetry={retryLoad}
              />
            }
          />
          <Route
            path="/catalog"
            element={
              <Catalog
                properties={properties}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                isLoading={isLoading}
                loadError={loadError}
                onRetry={retryLoad}
              />
            }
          />
          <Route
            path="/property/:id"
            element={withData(
              'Загружаем объект...',
              <PropertyDetails
                properties={properties}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                currentUser={currentUser}
                onCreateRequest={handleCreateRequest}
              />
            )}
          />
          <Route path="/about" element={<About />} />
          <Route
            path="/contacts"
            element={<Contacts onSubmitCallback={handleSubmitCallback} />}
          />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register onRegister={handleRegister} />} />
          <Route
            path="/user-dashboard"
            element={withData(
              'Загружаем личный кабинет...',
              <UserDashboard
                currentUser={currentUser}
                properties={properties}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                requests={requests}
                onCancelRequest={handleCancelRequest}
                onUpdateProfile={handleUpdateProfile}
              />
            )}
          />
          <Route
            path="/realtor-dashboard"
            element={withData(
              'Загружаем панель риелтора...',
              <RealtorDashboard
                currentUser={currentUser}
                properties={properties}
                onUpdatePropertyStatus={handleUpdatePropertyStatus}
                onDeleteProperty={handleDeleteProperty}
                requests={requests}
                onUpdateRequestStatus={handleUpdateRequestStatus}
              />
            )}
          />
          <Route
            path="/add-property"
            element={
              <AddProperty
                currentUser={currentUser}
                properties={properties}
                onSaveProperty={handleSaveProperty}
              />
            }
          />
          <Route
            path="/edit-property/:id"
            element={withData(
              'Загружаем объект...',
              <AddProperty
                currentUser={currentUser}
                properties={properties}
                onSaveProperty={handleSaveProperty}
              />
            )}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
