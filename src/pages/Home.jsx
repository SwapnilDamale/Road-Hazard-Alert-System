import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">🚨 Road Hazard Alert System</h1>
          <p className="hero-subtitle">Real-time reporting and tracking of road hazards</p>
          <p className="hero-description">
            Stay safe on the road. Report potholes, accidents, debris, and other hazards in real-time. 
            Help your community navigate safely with live hazard alerts.
          </p>
          <div className="hero-actions">
            <Link to="/map" className="btn btn-primary">
              🗺️ View Live Map
            </Link>
            <Link to="/register" className="btn btn-secondary">
              📝 Get Started
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Key Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📍</div>
            <h3>Real-time Location</h3>
            <p>Report hazards with precise GPS coordinates</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Live Map View</h3>
            <p>See all reported hazards on an interactive map</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚠️</div>
            <h3>Severity Levels</h3>
            <p>Categorize hazards by impact level</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Mobile Friendly</h3>
            <p>Access on any device, anytime, anywhere</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Community Driven</h3>
            <p>Join thousands of users reporting hazards</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⏱️</div>
            <h3>Real-time Updates</h3>
            <p>Get instant notifications of new hazards</p>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Report</h3>
            <p>Spot a hazard? Report it with details and location</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Verify</h3>
            <p>Community verifies and confirms the hazard</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Alert</h3>
            <p>Other drivers receive alerts about the hazard</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Resolve</h3>
            <p>Once fixed, hazards are marked as resolved</p>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Ready to Make Roads Safer?</h2>
        <p>Join our community and help report road hazards</p>
        <Link to="/register" className="btn btn-primary btn-large">
          Get Started Now
        </Link>
      </section>
    </div>
  );
}

export default Home;
