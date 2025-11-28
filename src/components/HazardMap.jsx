import './HazardMap.css';

function HazardMap({ hazards = [] }) {
  return (
    <div className="hazard-map">
      <div className="map-placeholder">
        <div className="map-content">
          <div className="map-icon">🗺️</div>
          <p>Interactive Map View</p>
          <p className="map-subtitle">Mapbox integration (Add your token in .env)</p>
          {hazards.length > 0 && (
            <p className="hazard-count">{hazards.length} active hazard{hazards.length !== 1 ? 's' : ''}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default HazardMap;
