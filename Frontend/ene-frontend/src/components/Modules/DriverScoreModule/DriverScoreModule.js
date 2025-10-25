import { useState } from 'react';
import { Activity, Fuel, AlertTriangle, Eye, Clock, Moon } from 'lucide-react';
import './DriverScoreModule.css';

const DriverScore = () => {
  // State variables
  const [speedingEvents, setSpeedingEvents] = useState(2);
  const [hardBraking, setHardBraking] = useState(1);
  const [laneDepartures, setLaneDepartures] = useState(0);
  const [attentionLosses, setAttentionLosses] = useState(1);
  const [nightDriving, setNightDriving] = useState(2);
  const [fatigue, setFatigue] = useState(0);
  
  const [score, setScore] = useState(null);
  const [recommendation, setRecommendation] = useState('');

  // Helper functions
  const getScoreColorClass = () => {
    if (score === null) return '';
    if (score >= 80) return 'score-green';
    if (score >= 60) return 'score-amber';
    return 'score-red';
  };

  const getProgressBarColor = () => {
    if (score === null) return '';
    if (score >= 80) return 'progress-green';
    if (score >= 60) return 'progress-amber';
    return 'progress-red';
  };

  const analyzeScore = () => {
    const maxScore = 100;

    // Weighted calculations
    const weightedSpeedingEvents = speedingEvents * 5;
    const weightedHardBraking = hardBraking * 3;
    const weightedLaneDepartures = laneDepartures * 4;
    const weightedAttentionLosses = attentionLosses * 6;
    const weightedNightDriving = nightDriving * 2;
    const weightedFatigue = fatigue * 4;

    const totalPenalty = weightedSpeedingEvents + weightedHardBraking +
                         weightedLaneDepartures + weightedAttentionLosses +
                         weightedNightDriving + weightedFatigue;

    const cappedPenalty = Math.min(totalPenalty, maxScore);
    const calculatedScore = maxScore - cappedPenalty;
    setScore(calculatedScore);

    if (calculatedScore >= 90) {
      setRecommendation('Excellent driving! Keep maintaining your safe driving habits.');
    } else if (calculatedScore >= 70) {
      setRecommendation('Good driving overall. Consider reducing speeding incidents for improved safety.');
    } else if (calculatedScore >= 50) {
      setRecommendation('Several risky behaviors detected. Focus on maintaining consistent speed and staying attentive.');
    } else {
      setRecommendation('High-risk driving detected. Consider defensive driving training to improve safety and reduce accident risk.');
    }
  };

  return (
    <div className="driver-score-container">
      <div className="card">
        <h1 className="title">Driver Score Analysis</h1>

        <div className="input-grid">
          {[
            { 
              label: "Speeding Events", 
              icon: <Fuel />, 
              value: speedingEvents, 
              setter: setSpeedingEvents,
              lowRisk: "0 (Safe)",
              highRisk: "10 (Dangerous)"
            },
            { 
              label: "Hard Braking", 
              icon: <AlertTriangle />, 
              value: hardBraking, 
              setter: setHardBraking,
              lowRisk: "0 (Safe)",
              highRisk: "10 (Dangerous)"
            },
            { 
              label: "Lane Departures", 
              icon: <Activity />, 
              value: laneDepartures, 
              setter: setLaneDepartures,
              lowRisk: "0 (Safe)",
              highRisk: "10 (Dangerous)"
            },
            { 
              label: "Attention Losses", 
              icon: <Eye />, 
              value: attentionLosses, 
              setter: setAttentionLosses,
              lowRisk: "0 (Safe)",
              highRisk: "10 (Dangerous)"
            },
            { 
              label: "Night Driving Hours", 
              icon: <Moon />, 
              value: nightDriving, 
              setter: setNightDriving,
              lowRisk: "0 (Safe)",
              highRisk: "10 (Risky)"
            },
            { 
              label: "Fatigue Indications", 
              icon: <Clock />, 
              value: fatigue, 
              setter: setFatigue,
              lowRisk: "0 (Safe)",
              highRisk: "10 (Dangerous)"
            },
          ].map(({ label, icon, value, setter, lowRisk, highRisk }, idx) => (
            <div className="input-group" key={idx}>
              <label>{label}</label>
              <div className="input-row">
                <div className="icon">{icon}</div>
                <div className="slider-container">
                  <span className="risk-label">{lowRisk}</span>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={value}
                    onChange={(e) => setter(parseInt(e.target.value))}
                  />
                  <span className="risk-label">{highRisk}</span>
                </div>
                <span className="input-value">{value}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="analyze-btn-wrapper">
          <button className="analyze-btn" onClick={analyzeScore}>
            Analyze
          </button>
        </div>
      </div>

      <div className="result-grid">
        <div className="card">
          <h2 className="subtitle">Driver Score</h2>
          {score !== null ? (
            <div className="score-wrapper">
              <div className="circular-progress">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" className="circle-bg" />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    className={`circle-progress ${getProgressBarColor()}`}
                    strokeDasharray="283"
                    strokeDashoffset={283 - (283 * score) / 100}
                  />
                </svg>
                <div className="score-value">
                  <span className={`score-text ${getScoreColorClass()}`}>{score}</span>
                </div>
              </div>

              <div className="progress-bar">
                <div className={`progress-fill ${getProgressBarColor()}`} style={{ width: `${score}%` }}></div>
              </div>
              <div className="scale-labels">
                <span>0</span><span>25</span><span>50</span><span>75</span><span>100</span>
              </div>
              <div className="score-label">
                {score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : score >= 40 ? 'Needs Improvement' : 'Poor'}
              </div>
            </div>
          ) : (
            <p className="info-text">Adjust sliders and click "Analyze" to view the score.</p>
          )}
        </div>

        <div className="card">
          <h2 className="subtitle">Safety Recommendations</h2>
          {score !== null ? (
            <div>
              <p className="recommend-text">{recommendation}</p>

              <div className="recommend-cards">
                {[
                  {
                    title: `Speeding Events (${speedingEvents})`,
                    color: 'indigo',
                    condition: speedingEvents > 3,
                    bad: 'High frequency of speeding events detected. Maintain consistent speeds and observe speed limits.',
                    good: 'Good speed management. Continue to observe speed limits.',
                  },
                  {
                    title: `Hard Braking (${hardBraking})`,
                    color: 'red',
                    condition: hardBraking > 2,
                    bad: 'Frequent hard braking detected. Maintain safe following distance and anticipate stops.',
                    good: 'Good braking habits. Continue to anticipate stops.',
                  },
                  {
                    title: `Lane Departures (${laneDepartures})`,
                    color: 'amber',
                    condition: laneDepartures > 2,
                    bad: 'Multiple lane departures detected. Stay focused on road and avoid distractions.',
                    good: 'Good lane discipline. Continue maintaining lane position.',
                  },
                  {
                    title: `Attention Losses (${attentionLosses})`,
                    color: 'blue',
                    condition: attentionLosses > 2,
                    bad: 'Attention losses detected. Avoid distractions and stay alert.',
                    good: 'Good attention level. Keep avoiding distractions.',
                  },
                  {
                    title: `Fatigue Indications (${fatigue})`,
                    color: 'gray',
                    condition: fatigue > 1,
                    bad: 'Signs of fatigue detected. Get proper rest before driving and take breaks on long trips.',
                    good: 'Good alertness level. Remember to take breaks on long drives.',
                  },
                ].map(({ title, color, condition, bad, good }, i) => (
                  <div className={`recommend-box ${color}`} key={i}>
                    <h3>{title}</h3>
                    <p>{condition ? bad : good}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="info-text">Click "Analyze" to see recommendations.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DriverScore;