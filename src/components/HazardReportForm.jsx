import { useState } from 'react';
import './HazardReportForm.css';

function HazardReportForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    type: 'Pothole',
    severity: 'Medium',
    location: '',
    description: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const hazardTypes = ['Pothole', 'Waterlogging', 'Accident', 'Debris', 'Construction', 'Other'];
  const severities = ['Low', 'Medium', 'High', 'Critical'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.location.trim()) {
      alert('Please enter a location');
      return;
    }

    onSubmit(formData);
    setSubmitted(true);
    
    setTimeout(() => {
      setFormData({
        type: 'Pothole',
        severity: 'Medium',
        location: '',
        description: ''
      });
      setSubmitted(false);
    }, 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="hazard-form">
      <h2>📍 Report Hazard</h2>
      
      {submitted && <div className="success-message">✅ Hazard reported successfully!</div>}

      <div className="form-group">
        <label htmlFor="type">Hazard Type</label>
        <select
          id="type"
          name="type"
          value={formData.type}
          onChange={handleChange}
        >
          {hazardTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="severity">Severity Level</label>
        <select
          id="severity"
          name="severity"
          value={formData.severity}
          onChange={handleChange}
        >
          {severities.map(sev => (
            <option key={sev} value={sev}>{sev}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="location">Location</label>
        <input
          type="text"
          id="location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="e.g., Main Street & 5th Avenue"
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description (Optional)</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Add any additional details..."
          rows="3"
        />
      </div>

      <button type="submit" className="submit-btn">🚨 Report Hazard</button>
    </form>
  );
}

export default HazardReportForm;
