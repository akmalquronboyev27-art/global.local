import countries from "../data/countries";
import "./GlobalNews.css";

function GlobalNews() {
  return (
    <div className="global-container">
      <h2 className="section-title">🌍 Dunyo Davlatlari</h2>
      <div className="countries-grid">
        {countries.map((country) => (
          <div key={country.id} className="country-card">
            <div className="country-header">
              <span className="flag">{country.flag}</span>
              <h3 className="country-name">{country.name}</h3>
            </div>
            <div className="country-info">
              <div className="info-row">
                <span className="label">🏛 Poytaxt:</span>
                <span className="value">{country.capital}</span>
              </div>
              <div className="info-row">
                <span className="label">👥 Aholi:</span>
                <span className="value">{country.population}</span>
              </div>
              <div className="info-row">
                <span className="label">📐 Maydon:</span>
                <span className="value">{country.area}</span>
              </div>
              <div className="info-row">
                <span className="label">💰 Valyuta:</span>
                <span className="value">{country.currency}</span>
              </div>
              <div className="info-row">
                <span className="label">🗣 Til:</span>
                <span className="value">{country.language}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GlobalNews;
