import { useState } from "react";
import MetricCard from "../components/MetricCard";
import GISMap from "../components/GISMap";
import "./Dashboard.css";
function Dashboard() {
  const [alertStatus, setAlertStatus] = useState("");
  return (
    <main className="farm-dashboard">
      <header className="farm-header">
        <div>
          <p className="farm-eyebrow">TERRASPECTRA INTELLIGENCE</p>
          <h1>Farm Monitoring Center</h1>
          <p>Real-time agricultural health and field intelligence</p>
        </div>
        <span className="farm-status">● SYSTEM ONLINE</span>
      </header>
       <div className="field-stat"><span>Sample ID</span><strong>1855</strong></div>
<div className="field-stat"><span>Crop</span><strong>Tomato</strong></div>
<div className="field-stat"><span>Spectral bands</span><strong>204</strong></div>
<div className="field-stat"><span>Sample status</span><strong>Inoculated</strong></div>
      <section className="farm-summary">
        <MetricCard label="ACTIVE FIELDS" value="6" />
        <MetricCard label="RGB OBSERVATIONS" value="1,000" />
        <MetricCard label="HYPERSPECTRAL BANDS" value="204" />
        <MetricCard label="HS SAMPLES" value="3" />
      </section>

      <section className="farm-content">
        <aside className="field-details">
          <p className="farm-eyebrow">SELECTED FIELD</p>
          <h2>Plot 3 – Tomato</h2>
          <div className="stress-score">N/A</div>
          <p className="medium-risk">MODEL VALIDATION PENDING</p>
          <div className="stress-alert">
             <strong>Hyperspectral Data Limitation</strong>
<p>
  Only three hyperspectral samples are currently available.
  All three are inoculated samples; control hyperspectral
  samples are unavailable.
</p>
          </div>
           <div className="field-actions">
  <button onClick={() => setAlertStatus("Alert snoozed (demo)")}>
    Snooze
  </button>
  <button onClick={() => setAlertStatus("Irrigation scheduled (demo)")}>
    Watering
  </button>
</div>
{alertStatus && (
  <p className="action-status">{alertStatus}</p>
)}
        </aside>

        <section className="field-map-panel">
          <div className="panel-heading">
            <div>
              <p className="farm-eyebrow">GEOSPATIAL INTELLIGENCE</p>
              <h2>Field Map</h2>
            </div>
             <span>6 DEMO TOMATO PLOTS</span>
          </div>
          <GISMap />
          <div className="map-legend">
          <span><i className="legend-green"></i> Demo zone – low risk</span>
          <span><i className="legend-yellow"></i> Demo zone – moderate risk</span>
          <span><i className="legend-red"></i> Demo alert zone</span>
          </div>
          <p className="map-disclaimer">
             Demonstration visualization · Plot colors are illustrative,
             not validated disease predictions.
          </p>
        </section>

        <aside className="farm-overview">
          <p className="farm-eyebrow">FARM OVERVIEW</p>
           <h2>Tomato Research Fields</h2>
           <p>Latvia · Research Dataset</p>
          <div className="overview-stat">
            <strong>6</strong><span>Demo tomato plots</span>
          </div>
          <div className="overview-stat">
            <strong>112.5 ha</strong><span>Total area</span>
          </div>
          <div className="farm-note">
            Soil moisture is slightly below optimal. Crop growth is stable.
          </div>
          <h3>Scheduled Activities</h3>
          <p>08:00 AM · Irrigation</p>
          <p>10:30 AM · Pesticide application</p>
          <p>02:00 PM · Soil analysis</p>
          <h3>Dataset Information</h3>
          <p>Crop · Tomato</p>
          <p>Disease focus · Alternaria protenta</p>
          <p>HS samples · 3</p>
          <p>Spectral bands · 204</p>
          <p>RGB observations · 1,000</p>
        </aside>
      </section>

      <section className="ai-insights">
        <p className="farm-eyebrow">AI INSIGHTS</p>
        <h2>Alternaria protenta Monitoring</h2>
        <p>
          Exploratory analysis of tomato leaf samples associated with
          Alternaria protenta infection. Further validation is required
                  before confirming disease predictions.
        </p>
        <span>MONITOR FIELD 3</span>
      </section>
    </main>
  );
}
export default Dashboard;