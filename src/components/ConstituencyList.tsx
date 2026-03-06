import React, { useState, useMemo } from 'react';
import { Constituency } from '../types/election';
import './ConstituencyList.css';

interface ConstituencyListProps {
  constituencies: Constituency[];
  onConstituencyClick: (id: string) => void;
}

const ConstituencyList: React.FC<ConstituencyListProps> = ({
  constituencies,
  onConstituencyClick,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvince, setSelectedProvince] = useState<string>('all');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('all');

  const provinces = useMemo(() => {
    const provs = new Set(constituencies.map(c => c.province));
    return ['all', ...Array.from(provs)];
  }, [constituencies]);

  const districts = useMemo(() => {
    const filtered = selectedProvince === 'all'
      ? constituencies
      : constituencies.filter(c => c.province === selectedProvince);
    const dists = new Set(filtered.map(c => c.district));
    return ['all', ...Array.from(dists)];
  }, [constituencies, selectedProvince]);

  const filteredConstituencies = useMemo(() => {
    return constituencies.filter(c => {
      const matchesSearch =
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.province.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesProvince = selectedProvince === 'all' || c.province === selectedProvince;
      const matchesDistrict = selectedDistrict === 'all' || c.district === selectedDistrict;
      return matchesSearch && matchesProvince && matchesDistrict;
    });
  }, [constituencies, searchQuery, selectedProvince, selectedDistrict]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return '✅';
      case 'counting':
        return '📊';
      default:
        return '⏳';
    }
  };

  return (
    <div className="constituency-list">
      <div className="search-section">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search constituencies, districts..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filters">
          <select
            value={selectedProvince}
            onChange={e => {
              setSelectedProvince(e.target.value);
              setSelectedDistrict('all');
            }}
            className="filter-select"
          >
            {provinces.map(p => (
              <option key={p} value={p}>
                {p === 'all' ? 'All Provinces' : p}
              </option>
            ))}
          </select>

          <select
            value={selectedDistrict}
            onChange={e => setSelectedDistrict(e.target.value)}
            className="filter-select"
            disabled={selectedProvince === 'all'}
          >
            {districts.map(d => (
              <option key={d} value={d}>
                {d === 'all' ? 'All Districts' : d}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="results-count">
        Showing {filteredConstituencies.length} of {constituencies.length} constituencies
      </div>

      <div className="constituencies-grid">
        {filteredConstituencies.map(constituency => {
          const leader = constituency.candidates.find(c => c.isLeading);
          return (
            <div
              key={constituency.id}
              className="constituency-card"
              onClick={() => onConstituencyClick(constituency.id)}
            >
              <div className="card-header">
                <h3>{constituency.name}</h3>
                <span className="status-icon">{getStatusIcon(constituency.status)}</span>
              </div>
              <div className="card-location">
                <span>📍 {constituency.district}, {constituency.province}</span>
              </div>
              {leader && (
                <div className="card-leader">
                  <div className="leader-label">Leading:</div>
                  <div className="leader-name">{leader.name}</div>
                  <div className="leader-party">{leader.party}</div>
                </div>
              )}
              <div className="card-stats">
                <div className="stat">
                  <span className="stat-label">Votes</span>
                  <span className="stat-value">{constituency.totalVotes.toLocaleString()}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Reporting</span>
                  <span className="stat-value">{constituency.reportingPercentage}%</span>
                </div>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${constituency.reportingPercentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {filteredConstituencies.length === 0 && (
        <div className="no-results">
          <p>No constituencies found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default ConstituencyList;
