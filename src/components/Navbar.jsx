import { useState } from 'react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'daftar', label: 'Daftar Tugas' },
  { id: 'tambah', label: 'Tambah Tugas' },
];

export default function Navbar({ title = 'dailyTaskNote', activePage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleClick = (pageId) => {
    onNavigate(pageId);
    setMenuOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-primary">
      <div className="container">
        <a
          className="navbar-brand fw-semibold"
          href="#dashboard"
          onClick={(e) => {
            e.preventDefault();
            handleClick('dashboard');
          }}
        >
          {title}
        </a>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navbarNav"
          aria-expanded={menuOpen}
          aria-label="Toggle navigasi"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {NAV_ITEMS.map((item) => (
              <li className="nav-item" key={item.id}>
                <a
                  className={`nav-link ${activePage === item.id ? 'active fw-semibold' : ''}`}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleClick(item.id);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
