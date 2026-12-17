import MetricCard from "../components/MetricCard";
import SpectralPanel from "../components/SpectralPanel";
import ForecastCard from "../components/ForecastCard";

function Dashboard() {
  return (
    <main>
      <div className="dashboard-intro">
        <div className="dashboard-label">TerraSpectra Intelligence</div>

        <h1 className="dashboard-title">
          See Beyond the Visible.
        </h1>

        <p className="dashboard-description">
          Hyperspectral intelligence for smarter crop disease forecasting.
        </p>
      </div>

      <section className="metrics">
        <MetricCard label="ACTIVE FIELDS" value="24" />
        <MetricCard label="SPECTRAL SAMPLES" value="1,842" />
        <MetricCard label="MODEL ACCURACY" value="87.4%" />
      </section>

      <SpectralPanel />

      <ForecastCard />
    </main>
  );
}

export default Dashboard;