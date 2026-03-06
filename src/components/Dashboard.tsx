import React from 'react';
import { Constituency } from '../types/election';
import { getPartyColor, PARTIES } from '../data/electionData';
import './Dashboard.css';

interface DashboardProps {
  constituencies: Constituency[];
  onConstituencyClick: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({
  constituencies,
  onConstituencyClick,
}) => {
  const completed = constituencies.filter(c => c.status === 'completed');
  const counting = constituencies.filter(c => c.status === 'counting');
  const pending = constituencies.filter(c => c.status === 'pending');
  const total = constituencies.length;

  // Calculate party standings
  const partyStandings = PARTIES.map(party => {
    const seatsWon = constituencies.filter(
      c => c.status === 'completed' && c.winner?.party === party.name
    ).length;
    const seatsLeading = constituencies.filter(
      c => c.status === 'counting' && c.candidates.some(ca => ca.isLeading && ca.party === party.name)
    ).length;
    return { ...party, seatsWon, seatsLeading };
  }).filter(p => p.seatsWon > 0 || p.seatsLeading > 0)
    .sort((a, b) => b.seatsWon - a.seatsWon || b.seatsLeading - a.seatsLeading);

  // Recent updates
  const recentUpdates = constituencies
    .filter(c => c.status === 'counting')
    .slice(0, 5);

  return (
    <div className="dashboard-modern">
      {/* Hero Stats */}
      <div className="hero-stats">
        <div className="hero-stat-card primary">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <div className="stat-value">{total}</div>
            <div className="stat-label">Total Constituencies</div>
          </div>
        </div>
        <div className="hero-stat-card success">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <div className="stat-value">{completed.length}</div>
            <div className="stat-label">Results Declared</div>
          </div>
        </div>
        <div className="hero-stat-card info">
          <div className="stat-icon">🔄</div>
          <div className="stat-content">
            <div className="stat-value">{counting.length}</div>
            <div className="stat-label">Counting</div>
          </div>
        </div>
        <div className="hero-stat-card warning">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <div className="stat-value">{pending.length}</div>
            <div className="stat-label">Pending</div>
          </div>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="overall-progress">
        <div className="progress-header">
          <span className="progress-title">Overall Progress</span>
          <span className="progress-percent">
            {total > 0 ? Math.round((completed.length / total) * 100) : 0}%
          </span>
        </div>
        <div className="progress-track">
          <div
            className="progress-bar-fill"
            style={{ width: `${total > 0 ? (completed.length / total) * 100 : 0}%` }}
          >
            <div className="progress-dots">
              {completed.map((_, i) => (
                <span key={i} className="dot" />
              ))}
            </div>
          </div>
        </div>
        <div className="progress-legend">
          <span className="legend-item completed">
            <span className="legend-dot" style={{ background: '#00A651' }} />
            {completed.length} Completed
          </span>
          <span className="legend-item counting">
            <span className="legend-dot" style={{ background: '#1a73e8' }} />
            {counting.length} Counting
          </span>
          <span className="legend-item pending">
            <span className="legend-dot" style={{ background: '#808080' }} />
            {pending.length} Pending
          </span>
        </div>
      </div>

      {/* Party Standings */}
      {partyStandings.length > 0 && (
        <div className="section-card">
          <div className="section-header">
            <h2 className="section-title">🏛️ Party Standings</h2>
            <span className="section-subtitle">Seats Won / Leading</span>
          </div>
          <div className="party-standings-modern">
            {partyStandings.map(party => (
              <div key={party.id} className="party-row">
                <div className="party-info">
                  <span
                    className="party-color-dot"
                    style={{ background: party.color }}
                  />
                  <span className="party-symbol">{party.symbol}</span>
                  <span className="party-name">{party.nameNp}</span>
                </div>
                <div className="party-seats">
                  {party.seatsWon > 0 && (
                    <span className="seats-won">{party.seatsWon} won</span>
                  )}
                  {party.seatsLeading > 0 && (
                    <span className="seats-leading">{party.seatsLeading} leading</span>
                  )}
                  {party.seatsWon === 0 && party.seatsLeading === 0 && (
                    <span className="seats-none">-</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Live Updates */}
      {recentUpdates.length > 0 && (
        <div className="section-card">
          <div className="section-header">
            <h2 className="section-title">🔴 Live Updates</h2>
            <span className="section-subtitle">Real-time counting</span>
          </div>
          <div className="live-updates-list">
            {recentUpdates.map(constituency => {
              const leader = constituency.candidates.find(c => c.isLeading);
              return (
                <div
                  key={constituency.id}
                  className="live-update-item"
                  onClick={() => onConstituencyClick(constituency.id)}
                >
                  <div className="live-indicator-dot" />
                  <div className="update-content">
                    <div className="update-constituency">
                      {constituency.nameNp}
                      <span className="update-constituency-en">{constituency.name}</span>
                    </div>
                    {leader && (
                      <div className="update-leader">
                        <span
                          className="leader-party-dot"
                          style={{ background: getPartyColor(leader.party) }}
                        />
                        <span>{leader.name} ({leader.party})</span>
                      </div>
                    )}
                  </div>
                  <div className="update-progress-mini">
                    <div className="mini-progress-bar">
                      <div
                        className="mini-progress-fill"
                        style={{ width: `${constituency.reportingPercentage}%` }}
                      />
                    </div>
                    <span className="mini-progress-text">
                      {constituency.reportingPercentage}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Quick Access Constituencies */}
      <div className="section-card">
        <div className="section-header">
          <h2 className="section-title">📍 Key Constituencies</h2>
          <span className="section-subtitle">Tap to view details</span>
        </div>
        <div className="quick-constituencies">
          {constituencies.slice(0, 8).map(constituency => {
            const leader = constituency.candidates.find(c => c.isLeading);
            return (
              <button
                key={constituency.id}
                className="quick-const-btn"
                onClick={() => onConstituencyClick(constituency.id)}
              >
                <div className="quick-const-header">
                  <span className="quick-const-name">{constituency.nameNp}</span>
                  <span
                    className={`status-dot ${constituency.status}`}
                    style={{
                      background: leader ? getPartyColor(leader.party) : '#ccc'
                    }}
                  />
                </div>
                <span className="quick-const-district">{constituency.district}</span>
                {leader && (
                  <span className="quick-const-leader">
                    {leader.partySymbol} {leader.name.split(' ')[0]}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
