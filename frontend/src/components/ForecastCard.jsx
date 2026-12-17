import "./ForecastCard.css";
function ForecastCard() {
  return (
    <section className="forecast-grid">
      <div className="forecast-card">
        <div className="dashboard-label">Disease Forecast</div>

        <div className="risk-row">
          <div>
            <p className="risk-caption">CURRENT RISK</p>
            <h2>High Risk</h2>
          </div>

          <div className="risk-score">94.7%</div>
        </div>

        <div className="risk-bar">
          <div className="risk-progress"></div>
        </div>

        <p className="forecast-text">
          Spectral patterns indicate a possible early-stage crop disease signature.
        </p>
      </div>

      <div className="insight-card">
        <div className="dashboard-label">AI Insight</div>

        <h2>Early Detection Signal</h2>

        <p>
          TerraSpectra identified abnormal spectral behavior across selected wavelength bands.
        </p>

        <div className="insight-tag">MONITOR CLOSELY</div>
      </div>
    </section>
  );
}

export default ForecastCard;