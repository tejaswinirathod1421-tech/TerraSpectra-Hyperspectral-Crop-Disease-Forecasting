import "./SpectralPanel.css";
function SpectralPanel() {
  return (
    <section className="spectral-panel">
      <div className="spectral-header">
        <div>
          <div className="dashboard-label">Spectral Intelligence</div>
          <h2>Hyperspectral Signal Analysis</h2>
        </div>

        <div className="analysis-status">LIVE ANALYSIS</div>
      </div>

      <div className="spectral-visual">
        <div className="wave wave-one"></div>
        <div className="wave wave-two"></div>
        <div className="wave wave-three"></div>

        <div className="spectral-axis">
          <span>450</span>
          <span>550</span>
          <span>650</span>
          <span>750</span>
          <span>850</span>
          <span>950 nm</span>
        </div>
      </div>

      <div className="spectral-footer">
        <span>Visible spectrum</span>
        <span>Near infrared</span>
        <strong>AI pattern detection active</strong>
      </div>
    </section>
  );
}

export default SpectralPanel;