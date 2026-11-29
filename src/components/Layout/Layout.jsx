import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import './Layout.css';

const Layout = ({
  children,
  currentUser,
  favorites,
  onLogout,
  onQuickDemoLogin,
  notification,
  onCloseNotification
}) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return (
    <div className="app-layout">
      <Header
        currentUser={currentUser}
        favorites={favorites}
        onLogout={onLogout}
        onQuickDemoLogin={onQuickDemoLogin}
      />

      {notification && (
        <div className={`toast-notification toast-${notification.type || 'success'}`}>
          <div className="toast-content">
            {notification.type === 'info' ? (
              <Info size={19} />
            ) : notification.type === 'error' ? (
              <AlertCircle size={19} />
            ) : (
              <CheckCircle2 size={19} />
            )}
            <span>{notification.message}</span>
          </div>
          <button
            type="button"
            className="toast-close"
            onClick={onCloseNotification}
            aria-label="Закрыть уведомление"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <main className="main-content">{children}</main>

      <Footer />
    </div>
  );
};

export default Layout;
