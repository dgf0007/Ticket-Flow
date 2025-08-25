import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import '../../styles/Sidebar.css';
import '../../styles/theme.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function Sidebar() {
  // Estado para el tema (dark o light), inicializado desde localStorage
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  // Al cambiar el theme, actualizamos el atributo data-theme en <html> y lo guardamos en localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Alterna entre dark y light
  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Estado para submenús y colapso
  const [openMenu, setOpenMenu] = useState(null);
  const [collapsed, setCollapsed] = useState(false);

  // Auto-collapse en móvil
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCollapsed(true);
        setOpenMenu(null);
      } else {
        setCollapsed(false);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSubmenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const toggleCollapse = () => {
    setCollapsed(!collapsed);
    if (!collapsed) setOpenMenu(null);
  };

  // Definición de menús
  const menus = [
    { key: 'tickets', label: 'Tickets', icon: 'fa-ticket-alt', items: [
      { to: '/tickets/open', label: 'Abiertos' },
      { to: '/tickets/closed', label: 'Cerrados' },
      { to: '/tickets/priority', label: 'Por Prioridad' },
      { to: '/tickets/create', label: 'Crear Ticket' },
    ]},
    { key: 'tasks', label: 'Tareas', icon: 'fa-tasks', items: [
      { to: '/tasks/kanban', label: 'Ver Kanban' },
      { to: '/tasks/assigned', label: 'Tareas Asignadas' },
      { to: '/tasks/create', label: 'Crear Tarea' },
    ]},
    { key: 'users', label: 'Usuarios', icon: 'fa-users', items: [
      { to: '/users', label: 'Ver Usuarios' },
      { to: '/roles', label: 'Gestionar Roles' },
      { to: '/users/create', label: 'Crear Usuario' },
    ]},
    { key: 'config', label: 'Configuración', icon: 'fa-cogs', items: [
      { to: '/roles/config', label: 'Configurar Roles' },
      { to: '/ticket-statuses', label: 'Configurar Estados' },
    ]},
  ];

  return (
    <>
      {/* Backdrop para móvil */}
      <div
        className={`sidebar-backdrop ${!collapsed ? 'visible' : ''}`}
        onClick={toggleCollapse}
      />

      {/* Sidebar */}
      <nav className={collapsed ? 'sidebar collapsed' : 'sidebar'} aria-label="Menú principal">
        <div className="sidebar-header">
          <h2>TicketFlow</h2>
        </div>

        <ul className="menu" role="menu">
          {/* Logo (solo en collapsed) */}
          <li className="logo" role="none">
            <img src="/images/favicon.png" alt="Logo de la empresa" className="sidebar-logo" />
          </li>

          {/* Dashboard */}
          <li role="none">
            <NavLink
              to="/"
              end
              role="menuitem"
              data-tooltip="Dashboard"
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              <i className="fa fa-tachometer-alt" aria-hidden="true" />
              <span>Dashboard</span>
            </NavLink>
          </li>

          {/* Menús con submenú */}
          {menus.map(({ key, label, icon, items }) => (
            <li
              key={key}
              className={openMenu === key ? 'has-submenu open' : 'has-submenu'}
              role="none"
            >
              <button
                id={`${key}-toggle`}
                className="submenu-toggle"
                onClick={() => toggleSubmenu(key)}
                aria-haspopup="true"
                aria-expanded={openMenu === key}
                aria-controls={`${key}-submenu`}
                data-tooltip={label}
              >
                <i className={`fa ${icon}`} aria-hidden="true" />
                <span>{label}</span>
                <i className="fa fa-chevron-down arrow" aria-hidden="true" />
              </button>
              <ul
                id={`${key}-submenu`}
                className="submenu"
                role="menu"
                aria-labelledby={`${key}-toggle`}
                aria-hidden={openMenu !== key}
              >
                {items.map(({ to, label: subLabel }) => (
                  <li key={to} role="none">
                    <NavLink
                      to={to}
                      role="menuitem"
                      data-tooltip={subLabel}
                      className={({ isActive }) => (isActive ? 'active' : undefined)}
                    >
                      <span>{subLabel}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>
          ))}

          {/* Toggle de tema */}
          <li role="none">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              role="menuitem"
              data-tooltip={theme === 'dark' ? 'Tema Claro' : 'Tema Oscuro'}
              aria-label="Cambiar tema"
            >
              <i className={`fa ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`} aria-hidden="true" />
              <span>{theme === 'dark' ? 'Tema Claro' : 'Tema Oscuro'}</span>
            </button>
          </li>

          {/* Perfil */}
          <li role="none">
            <NavLink
              to="/profile"
              role="menuitem"
              data-tooltip="Perfil"
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              <i className="fa fa-user-circle" aria-hidden="true" />
              <span>Perfil</span>
            </NavLink>
          </li>

          {/* Salir */}
          <li className="session" role="none">
            <NavLink
              to="/logout"
              role="menuitem"
              data-tooltip="Salir"
            >
              <i className="fa fa-sign-out-alt" aria-hidden="true" />
              <span>Salir</span>
            </NavLink>
          </li>
        </ul>

        {/* Botón para colapsar/expandir */}
        <button
          className="collapse-toggle"
          onClick={toggleCollapse}
          aria-label={collapsed ? 'Expandir sidebar' : 'Colapsar sidebar'}
        >
          <i className={`fa ${collapsed ? 'fa-angle-double-right' : 'fa-angle-double-left'}`} />
        </button>
      </nav>
    </>
  );
}
