import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  Heart,
  User,
  Briefcase,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import './Header.css';

const Header = ({
  currentUser,
  favorites = [],
  onLogout
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleLogoutClick = () => {
    onLogout();
    navigate('/');
  };

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-main">
        <div className="container header-main-inner">
          <Link to="/" className="brand-logo">
            <div className="brand-emblem">
              <Home size={20} />
            </div>
            <div className="brand-text">
              <span className="brand-name">ТВОЙ ДОМ</span>
              <span className="brand-city">Оренбург</span>
            </div>
          </Link>

          <nav className={`main-nav ${mobileMenuOpen ? 'open' : ''}`}>
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Главная
            </NavLink>
            <NavLink to="/catalog" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Каталог
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              О компании
            </NavLink>
            <NavLink to="/contacts" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Контакты
            </NavLink>
          </nav>

          <div className="header-actions">
            <Link
              to={currentUser?.role === 'user' ? '/user-dashboard' : '/catalog'}
              className="favorites-pill"
              title="Избранные объекты"
            >
              <Heart size={18} className={favorites.length > 0 ? 'heart-filled' : ''} />
              {favorites.length > 0 && (
                <span className="favorites-count">{favorites.length}</span>
              )}
            </Link>

            {currentUser ? (
              <div className="user-menu-group">
                <Link
                  to={currentUser.role === 'realtor' ? '/realtor-dashboard' : '/user-dashboard'}
                  className="profile-chip"
                >
                  <span className="profile-icon-wrap">
                    {currentUser.role === 'realtor' ? <Briefcase size={15} /> : <User size={15} />}
                  </span>
                  <span className="profile-chip-name">{currentUser.name.split(' ')[0]}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogoutClick}
                  className="logout-icon-btn"
                  title="Выйти"
                >
                  <LogOut size={17} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm">
                Войти
              </Link>
            )}

            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Открыть меню"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
