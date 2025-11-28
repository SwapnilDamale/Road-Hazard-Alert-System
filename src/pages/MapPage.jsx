import { useState } from 'react';
import HazardMap from '../components/HazardMap';
import HazardReportForm from '../components/HazardReportForm';
import HazardList from '../components/HazardList';
import './MapPage.css';

function MapPage() {
  const [hazards, setHazards] = useState([]);

  const handleReportHazard = (formData) => {
    const newHazard = {
      id: hazards.length + 1,
      ...formData,
      reported: 'just now'
    };
    setHazards([newHazard, ...hazards]);
    console.log('Hazard reported:', newHazard);
  };

  return (
    <div className="map-page">
      <div className="map-container">
        <div className="map-section">
          <HazardMap hazards={hazards} />
        </div>
        <div className="sidebar">
          <div className="form-section">
            <HazardReportForm onSubmit={handleReportHazard} />
          </div>
          <div className="list-section">
            <HazardList hazards={hazards} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MapPage;
