import { useState, useEffect } from 'react';
import { Send, AlertTriangle, MapPin, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import './CrowdFeedback.css';

const CrowdFeedbackCollection = () => {
  const [reportType, setReportType] = useState('Near-Miss');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [urgency, setUrgency] = useState('Medium');
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const sampleReports = [
      {
        id: '1',
        type: 'Pothole',
        description: 'Large pothole in right lane causing vehicles to swerve suddenly',
        location: 'Main St & 5th Ave',
        urgency: 'High',
        date: '2025-04-29',
        votes: 12
      },
      {
        id: '2',
        type: 'Near-Miss',
        description: 'Cars not yielding at unmarked intersection',
        location: 'Oak Rd & Pine St',
        urgency: 'Medium',
        date: '2025-04-28',
        votes: 5
      },
      {
        id: '3',
        type: 'Debris',
        description: 'Construction debris scattered across left lane',
        location: 'Highway 101, Mile 237',
        urgency: 'Low',
        date: '2025-04-27',
        votes: 3
      }
    ];
    setReports(sampleReports);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !location) {
      toast.error('Please fill in all required fields');
      return;
    }
    const newReport = {
      id: Date.now().toString(),
      type: reportType,
      description,
      location,
      urgency,
      date: new Date().toISOString().split('T')[0],
      votes: 1
    };
    setReports([newReport, ...reports]);
    setDescription('');
    setLocation('');
    setUrgency('Medium');
    toast.success('Report submitted successfully!');
  };

  const handleVote = (id) => {
    setReports(reports.map(report =>
      report.id === id ? { ...report, votes: report.votes + 1 } : report
    ));
    toast.success('Vote recorded!');
  };

  const getUrgencyClass = (urgency) => {
    if (urgency === 'High') return 'high';
    if (urgency === 'Medium') return 'medium';
    return 'low';
  };

  return (
    <div className="crowd-container">
      <div className="crowd-grid">
        <div className="crowd-form">
          <h2>Submit Feedback</h2>
          <form onSubmit={handleSubmit}>
            <label>Report Type
              <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
                <option>Near-Miss</option>
                <option>Pothole</option>
                <option>Debris</option>
                <option>Traffic Light</option>
                <option>Flooding</option>
                <option>Missing Sign</option>
                <option>Other</option>
              </select>
            </label>
            <label>Description
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the issue..."
                required
              />
            </label>
            <label>Location
              <div className="icon-input">
                <MapPin className="icon" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Street address or intersection"
                  required
                />
              </div>
            </label>
            <fieldset>
              <legend>Urgency Level</legend>
              {['Low', 'Medium', 'High'].map(level => (
                <label key={level}>
                  <input
                    type="radio"
                    value={level}
                    checked={urgency === level}
                    onChange={() => setUrgency(level)}
                  /> {level}
                </label>
              ))}
            </fieldset>
            <button type="submit">
              <Send className="icon" /> Submit Feedback
            </button>
          </form>
        </div>

        <div className="crowd-reports">
          <h2>Community Reports</h2>
          {reports.length > 0 ? (
            reports.map(report => (
              <div key={report.id} className="report-card">
                <div className="report-header">
                  <div className="report-type">
                    <AlertTriangle className="icon" /> {report.type}
                  </div>
                  <span className={`urgency ${getUrgencyClass(report.urgency)}`}>{report.urgency}</span>
                </div>
                <p>{report.description}</p>
                <div className="report-meta">
                  <span><MapPin className="icon" /> {report.location}</span>
                  <span><Clock className="icon" /> {report.date}</span>
                </div>
                <div className="report-footer">
                  <button onClick={() => handleVote(report.id)}>
                    ↑ Upvote ({report.votes})
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-reports">
              <AlertTriangle className="icon" />
              <p>No reports yet. Be the first to submit feedback about road hazards in your area!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CrowdFeedbackCollection;