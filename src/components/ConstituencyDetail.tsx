import { useState, useEffect } from 'react';
import { Constituency } from '../types/election';
import { electionService } from '../services/electionService';
import { getPartyColor } from '../data/electionData';
import './ConstituencyDetail.css';

interface ConstituencyDetailProps {
  constituencyId: string;
  onBack: () => void;
  onClose: () => void;
}

const ConstituencyDetail: React.FC<ConstituencyDetailProps> = ({
  constituencyId,
  onBack,
  onClose,
}) => {
  const [constituency, setConstituency] = useState<Constituency | null>(null);
  const [isTracking, setIsTracking] = useState(false);

  useEffect(() => {
    const updateConstituency = () => {
      const c = electionService.getConstituencyDetails(constituencyId);
      if (c) {
        setConstituency(c);
      }
    };

    updateConstituency();
    const unsubscribe = electionService.subscribe(updateConstituency);

    const settings = electionService.getNotificationSettings();
    setIsTracking(settings.constituencyId === constituencyId);

    return () => {
      unsubscribe();
    };
  }, [constituencyId]);

  const handleToggleTracking = () => {
    if (isTracking) {
      electionService.setTrackedConstituency(undefined);
      setIsTracking(false);
    } else {
      electionService.setTrackedConstituency(constituencyId);
      setIsTracking(true);
    }
  };

  if (!constituency) {
    return (
      <div className="constituency-detail-modal">
        <div className="detail-loading">
          <div className="spinner" />
          <p>Loading results...</p>
        </div>
      </div>
    );
  }

  const sortedCandidates = [...constituency.candidates].sort((a, b) => b.votes - a.votes);
  const maxVotes = Math.max(...constituency.candidates.map(c => c.votes), 1);
  const leader = sortedCandidates[0];

  return (
    <div className="constituency-detail-modal">
      <div className="detail-overlay" onClick={onClose} />
      
      <div className="detail-content">
        <div className="detail-header">
          <div className="header-left">
            <button className="back-btn" onClick={onBack}>
              ←
            </button>
            <div>
              <h2 className="constituency-title">
                {constituency.nameNp}
                <span className="constituency-name-en">{constituency.name}</span>
              </h2>
              <p className="constituency-location">
                📍 {constituency.district}, {constituency.province}
              </p>
            </div>
          </div>
          <button className="close-btn-large" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Status Banner */}
        <div className={`status-banner ${constituency.status}`}>
          {constituency.status === 'completed' && (
            <>
              <span className="status-icon">🏆</span>
              <span>Result Declared</span>
            </>
          )}
          {constituency.status === 'counting' && (
            <>
              <span className="status-icon">📊</span>
              <span>Vote Counting in Progress</span>
            </>
          )}
          {constituency.status === 'pending' && (
            <>
              <span className="status-icon">⏳</span>
              <span>Awaiting Results</span>
            </>
          )}
        </div>

        {/* Leader Card */}
        {constituency.status !== 'pending' && leader && (
          <div className="leader-card-modern">
            <div className="leader-badge">
              <span className="badge-icon">👑</span>
              <span>Currently Leading</span>
            </div>
            <div className="leader-info-modern">
              <div className="leader-avatar">
                {leader.partySymbol}
              </div>
              <div className="leader-details">
                <h3 className="leader-name">{leader.name}</h3>
                <p className="leader-party">{leader.party}</p>
                <div className="leader-stats">
                  <span className="votes-count">{leader.votes.toLocaleString()} votes</span>
                  {constituency.totalVotes > 0 && (
                    <span className="vote-percentage">
                      {((leader.votes / constituency.totalVotes) * 100).toFixed(1)}%
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Progress Section */}
        <div className="progress-section-modern">
          <div className="progress-header">
            <span>Counting Progress</span>
            <span className="progress-percentage">{constituency.reportingPercentage}%</span>
          </div>
          <div className="progress-bar-modern">
            <div
              className="progress-fill-modern"
              style={{ width: `${constituency.reportingPercentage}%` }}
            >
              <div className="progress-shimmer" />
            </div>
          </div>
          <div className="progress-stats">
            <div className="progress-stat">
              <span className="label">Total Votes</span>
              <span className="value">{constituency.totalVotes.toLocaleString()}</span>
            </div>
            <div className="progress-stat">
              <span className="label">Registered Voters</span>
              <span className="value">{constituency.totalRegisteredVoters.toLocaleString()}</span>
            </div>
            <div className="progress-stat">
              <span className="label">Turnout</span>
              <span className="value">
                {constituency.totalRegisteredVoters > 0
                  ? ((constituency.totalVotes / constituency.totalRegisteredVoters) * 100).toFixed(1)
                  : 0}%
              </span>
            </div>
          </div>
        </div>

        {/* Candidates List */}
        <div className="candidates-section">
          <h3 className="section-title">All Candidates</h3>
          <div className="candidates-list">
            {sortedCandidates.map((candidate, index) => {
              const percentage = constituency.totalVotes > 0
                ? ((candidate.votes / constituency.totalVotes) * 100).toFixed(1)
                : '0';
              const barWidth = (candidate.votes / maxVotes) * 100;

              return (
                <div
                  key={candidate.id}
                  className={`candidate-card ${candidate.isLeading ? 'leading' : ''}`}
                >
                  <div className="candidate-rank">
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                  </div>
                  <div className="candidate-info">
                    <div className="candidate-main">
                      <div
                        className="candidate-party-symbol"
                        style={{ background: getPartyColor(candidate.party) }}
                      >
                        {candidate.partySymbol}
                      </div>
                      <div className="candidate-text">
                        <div className="candidate-name-row">
                          <span className="candidate-name">{candidate.name}</span>
                          {candidate.isLeading && (
                            <span className="leading-badge">Leading</span>
                          )}
                        </div>
                        <span className="candidate-party">{candidate.party}</span>
                      </div>
                    </div>
                    <div className="candidate-votes">
                      <div className="votes-row">
                        <span className="vote-count">{candidate.votes.toLocaleString()}</span>
                        <span className="vote-percent">{percentage}%</span>
                      </div>
                      <div className="vote-bar-container">
                        <div
                          className="vote-bar-fill"
                          style={{
                            width: `${barWidth}%`,
                            background: getPartyColor(candidate.party),
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tracking Button */}
        <div className="tracking-section-modern">
          <button
            className={`tracking-btn-modern ${isTracking ? 'active' : ''}`}
            onClick={handleToggleTracking}
          >
            <span className="tracking-icon">{isTracking ? '🔔' : '🔕'}</span>
            <span>{isTracking ? 'Tracking this constituency' : 'Track this constituency'}</span>
          </button>
          <p className="tracking-hint">
            {isTracking
              ? 'You will receive notifications only for this constituency'
              : 'Enable to get alerts when results change'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConstituencyDetail;
