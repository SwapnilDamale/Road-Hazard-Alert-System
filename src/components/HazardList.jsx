import './HazardList.css';

function HazardList({ hazards = [] }) {
  const mockHazards = [
    {
      id: 1,
      type: 'Pothole',
      location: '5th Avenue & Main St',
      severity: 'High',
      reported: '2 hours ago',
      description: 'Large pothole on the right lane'
    },
    {
      id: 2,
      type: 'Accident',
      location: 'Highway 101 North',
      severity: 'Critical',
      reported: '15 minutes ago',
      description: 'Traffic collision reported'
    },
    {
      id: 3,
      type: 'Construction',
      location: 'Downtown Bridge',
      severity: 'Medium',
      reported: '4 hours ago',
      description: 'Road maintenance in progress'
    },
    {
      id: 4,
      type: 'Debris',
      location: 'Oak Street',
      severity: 'Low',
      reported: '1 hour ago',
      description: 'Debris on shoulder'
    }
  ];

  const displayHazards = hazards.length > 0 ? hazards : mockHazards;

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Critical': return '#dc2626';
      case 'High': return '#f97316';
      case 'Medium': return '#eab308';
      case 'Low': return '#22c55e';
      default: return '#6b7280';
    }
  };

  return (
    <div className="hazard-list">
      <h2>Active Hazard Reports</h2>
      <div className="hazard-items">
        {displayHazards.map(hazard => (
          <div key={hazard.id} className="hazard-card">
            <div className="hazard-header">
              <span
                className="severity-badge"
                style={{ backgroundColor: getSeverityColor(hazard.severity) }}
              >
                {hazard.severity}
              </span>
              <span className="hazard-type">{hazard.type}</span>
            </div>
            <p className="hazard-location">📍 {hazard.location}</p>
            <p className="hazard-description">{hazard.description}</p>
            <p className="hazard-time">{hazard.reported}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HazardList;
