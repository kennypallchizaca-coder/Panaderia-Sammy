import { Link } from 'react-router-dom';
import { Search, User, ShoppingCart, ChevronDown } from 'lucide-react';
import Logo from '../../common/Logo/Logo';
import './Navbar.css';

const navItems = [
  { label: 'Inicio', href: '#hero', type: 'link' },
  { label: 'Categorías', href: '#categories', type: 'dropdown' },
  { label: 'Nosotros', href: '#about', type: 'link' },
  { label: 'Contacto', href: '#contact', type: 'link' },
];

const Navbar = () => {
  return (
    <header className="navbar-container">
      <nav className="navbar">
        <Link to="/" className="navbar-brand" aria-label="Panadería Sxmmy">
          <Logo />
        </Link>

        <ul className="navbar-links">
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
          <label className="search-bar" aria-label="Buscar productos">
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
          </div>

          <a className="btn-primary order-btn" href="#contact">Pedir ahora</a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
