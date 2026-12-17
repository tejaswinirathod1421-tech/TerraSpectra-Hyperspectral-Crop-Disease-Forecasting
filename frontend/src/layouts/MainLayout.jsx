import Dashboard from "../pages/Dashboard";

function MainLayout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-name">TERRASPECTRA</div>
          <div className="brand-tagline">
            SEE BEYOND THE VISIBLE
          </div>
        </div>

        <nav className="navigation">
          <a className="nav-item active">Intelligence</a>
          <a className="nav-item">Spectral Lab</a>
          <a className="nav-item">Disease Forecast</a>
          <a className="nav-item">Field Explorer</a>
          <a className="nav-item">Model Intelligence</a>
          <a className="nav-item">Reports</a>
        </nav>
      </aside>

      <div className="main-content">
        <div className="top-bar">
          <div>
            <strong>Crop Intelligence Center</strong>
          </div>

          <div className="system-status">
            <span className="status-dot"></span>
            System Online
          </div>
        </div>

        <Dashboard />
      </div>
    </div>
  );
}

export default MainLayout;