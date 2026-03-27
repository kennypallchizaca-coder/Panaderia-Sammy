import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, User, ShoppingCart, ChevronDown, Menu, X } from 'lucide-react';
import Logo from '../../common/Logo/Logo';
import './Navbar.css';

const navItems = [
  { label: 'Inicio', href: '#hero', type: 'link' },
  { label: 'Categorías', href: '#categories', type: 'dropdown' },
  { label: 'Nosotros', href: '#about', type: 'link' },
  { label: 'Contacto', href: '#contact', type: 'link' },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="navbar-container">
      <nav className="navbar">
        <Link to="/" className="navbar-brand" aria-label="Panadería Sxmmy" onClick={closeMenu}>
          <Logo />
        </Link>

        {/* Desktop Links */}
        <ul className="navbar-links desktop-only">
          {navItems.map((item, index) => (
            <li key={item.href}>
              <a href={item.href} className={index === 0 ? 'active' : ''}>
                {item.label}
                {item.type === 'dropdown' && (
                  <ChevronDown size={14} className="dropdown-icon" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <label className="search-bar desktop-only" aria-label="Buscar productos">
            <input type="text" placeholder="Buscar aquí" />
            <span className="search-icon-btn" aria-hidden="true">
              <Search size={16} />
            </span>
          </label>

          <div className="action-icons">
            <button className="icon-btn" aria-label="Perfil de cliente">
              <User size={18} strokeWidth={1.8} />
            </button>
            <button className="icon-btn cart-btn" aria-label="Carrito de compras">
              <ShoppingCart size={18} strokeWidth={1.8} />
              <span className="cart-badge">1</span>
            </button>
            
            {/* Mobile Menu Toggle */}
            <button 
              className="icon-btn mobile-menu-btn" 
              onClick={toggleMenu}
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          <a className="btn-primary order-btn desktop-only" href="#contact">Pedir ahora</a>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div className={`mobile-drawer ${isMenuOpen ? 'active' : ''}`} aria-hidden={!isMenuOpen}>
        <div className="drawer-content">
          <ul className="mobile-nav-links">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={closeMenu}>{item.label}</a>
              </li>
            ))}
          </ul>
          <div className="drawer-footer">
            <a className="btn-primary full-width" href="#contact" onClick={closeMenu}>Pedir ahora</a>
          </div>
        </div>
        <div className="drawer-backdrop" onClick={closeMenu}></div>
      </div>
    </header>
  );
};

export default Navbar;
