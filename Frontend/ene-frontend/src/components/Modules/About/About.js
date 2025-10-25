import { Car, Globe, Github, Linkedin, Shield, AlertTriangle, Map } from 'lucide-react';
import './About.css'; // Assuming you have a CSS file for styling

const About = () => {
  return (
    <div className="about-container">
      <div className="about-card">
        <div className="about-center-text about-mb-large">
          <div className="about-icon-circle about-bg-indigo about-mb-small">
            <Car className="about-icon-indigo" />
          </div>
          <h1 className="about-title">About SafeRoadAI</h1>
          <p className="about-description">
            An open-source road safety platform leveraging modern web technologies and AI to make roads safer for everyone.
          </p>
        </div>

        <div className="about-grid-2 about-mb-large">
          <div>
            <h2 className="about-subtitle">Our Mission</h2>
            <p className="about-text about-mb-small">
              SafeRoadAI aims to reduce road accidents and improve safety by providing AI-powered tools that are accessible to everyone, completely free of charge.
            </p>
            <p className="about-text">
              We believe that road safety technology should not be limited to premium vehicles or paid services. By leveraging open data and machine learning, we're democratizing access to life-saving information and insights.
            </p>
          </div>

          <div>
            <h2 className="about-subtitle">Key Features</h2>
            <ul className="about-feature-list">
              <li><Map className="about-icon about-icon-indigo" /> Predictive risk mapping for safer route planning</li>
              <li><AlertTriangle className="about-icon about-icon-amber" /> Accident hotspot detection using historical data</li>
              <li><Shield className="about-icon about-icon-green" /> Smart brake warnings for proactive safety</li>
              <li><Globe className="about-icon about-icon-blue" /> Community-powered hazard reporting system</li>
            </ul>
          </div>
        </div>

        <div className="about-mb-large">
          <h2 className="about-subtitle">Technology Stack</h2>
          <div className="about-grid-4">
            <TechItem title="Frontend" items={["React.js", "React Hook Form", "Tailwind CSS"]} />
            <TechItem title="Maps & Geo" items={["Leaflet.js", "OpenStreetMap", "Nominatim API", "OSRM API"]} />
            <TechItem title="Data Processing" items={["Node.js", "Express", "SQLite"]} />
            <TechItem title="Real-time" items={["Socket.IO", "Web Speech API", "React Toastify"]} />
          </div>
        </div>

        <div className="about-mb-large">
          <h2 className="about-subtitle">Open Source</h2>
          <p className="about-text about-mb-small">
            SafeRoadAI is completely open-source under the MIT license. We welcome contributions from developers, data scientists, UX designers, and road safety experts.
          </p>

          <div className="about-open-source-box">
            <h3 className="about-subheading">Why Open Source?</h3>
            <p className="about-text-small about-mb-small">
              We believe in the power of community collaboration to solve critical safety challenges. By making our code freely available, we can:
            </p>
            <ul className="about-text-small about-list-disc">
              <li>Encourage transparency and trust in safety-critical systems</li>
              <li>Allow customization for specific regional needs</li>
              <li>Enable continuous improvement through community feedback</li>
              <li>Ensure the platform remains accessible to everyone</li>
            </ul>
          </div>
        </div>

        <div>
          <h2 className="about-subtitle">Team</h2>
          <div className="about-grid-2">
            <TeamMember 
              name="CodeWithSanthosh" 
              role="AI & Data Specialist"
              github="https://github.com/Santhoshkumar2001"
              linkedin="https://www.linkedin.com/in/santhoshKumar/"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const TechItem = ({ title, items }) => (
  <div className="about-tech-card">
    <h3 className="about-tech-title">{title}</h3>
    <ul className="about-tech-list">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  </div>
);

const TeamMember = ({ name, role, github, linkedin }) => (
  <div className="about-team-card">
    <div className="about-avatar about-bg-indigo">
      <span>{name.charAt(0)}</span>
    </div>
    <h3 className="about-team-name">{name}</h3>
    <p className="about-team-role">{role}</p>
    <div className="about-social-links">
      <a href={github} target="_blank" rel="noreferrer" aria-label={`${name}'s GitHub`}>
        <Github className="about-social-icon" />
      </a>
      <a href={linkedin} target="_blank" rel="noreferrer" aria-label={`${name}'s LinkedIn`}>
        <Linkedin className="about-social-icon" />
      </a>
    </div>
  </div>
);

export default About;