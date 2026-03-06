import React, { useState } from 'react';
import { PROVINCES } from '../data/electionData';
import { Constituency } from '../types/election';
import './NepalMap.css';

interface NepalMapProps {
  constituencies: Constituency[];
  selectedProvince: string | null;
  selectedConstituency: string | null;
  onProvinceSelect: (provinceId: string | null) => void;
  onConstituencySelect: (constituencyId: string) => void;
}

const NepalMap: React.FC<NepalMapProps> = ({
  constituencies,
  selectedProvince,
  selectedConstituency,
  onProvinceSelect,
  onConstituencySelect,
}) => {
  const [hoveredProvince, setHoveredProvince] = useState<string | null>(null);

  const getProvinceStatus = (provinceId: string) => {
    const provinceConst = constituencies.filter(c => c.provinceId === provinceId);
    const completed = provinceConst.filter(c => c.status === 'completed').length;
    const counting = provinceConst.filter(c => c.status === 'counting').length;
    const total = provinceConst.length;
    
    return { completed, counting, total };
  };

  const getConstituenciesInProvince = (provinceId: string) => {
    return constituencies.filter(c => c.provinceId === provinceId);
  };

  return (
    <div className="nepal-map-container">
      <svg
        viewBox="0 0 280 180"
        className="nepal-map"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#667eea', stopOpacity: 0.1 }} />
            <stop offset="100%" style={{ stopColor: '#764ba2', stopOpacity: 0.1 }} />
          </linearGradient>
        </defs>

        {/* Background */}
        <rect x="0" y="0" width="280" height="180" fill="url(#mapGradient)" rx="10" />

        {/* Province paths */}
        {PROVINCES.map((province) => {
          const isHovered = hoveredProvince === province.id;
          const isSelected = selectedProvince === province.id;

          return (
            <g key={province.id}>
              <path
                d={province.path}
                className={`province-path ${isSelected ? 'selected' : ''} ${isHovered ? 'hovered' : ''}`}
                fill={isSelected || isHovered ? province.color : `${province.color}66`}
                stroke={isSelected ? '#fff' : '#fff'}
                strokeWidth={isSelected ? 2 : 1}
                filter={isSelected ? 'url(#glow)' : undefined}
                onClick={() => onProvinceSelect(isSelected ? null : province.id)}
                onMouseEnter={() => setHoveredProvince(province.id)}
                onMouseLeave={() => setHoveredProvince(null)}
                style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
              />
              
              {/* Province label */}
              <text
                x={province.path.split(' ').filter((_, i) => i % 3 === 1)[Math.floor(Math.random() * 3)] || 50}
                y={province.path.split(' ').filter((_, i) => i % 3 === 2)[Math.floor(Math.random() * 3)] || 50}
                className="province-label"
                textAnchor="middle"
                fontSize="6"
                fill={isSelected ? '#fff' : '#333'}
                style={{ pointerEvents: 'none', fontWeight: isSelected ? 'bold' : 'normal' }}
              >
                {province.nameNp}
              </text>

              {/* Constituency dots */}
              {getConstituenciesInProvince(province.id).map((constituency) => {
                if (!constituency.coordinates) return null;
                const isConstSelected = selectedConstituency === constituency.id;
                const leader = constituency.candidates.find(c => c.isLeading);
                
                return (
                  <g key={constituency.id}>
                    <circle
                      cx={constituency.coordinates.x}
                      cy={constituency.coordinates.y}
                      r={isConstSelected ? 6 : 4}
                      className={`constituency-dot ${constituency.status} ${isConstSelected ? 'selected' : ''}`}
                      fill={leader ? getPartyColor(leader.party) : '#ccc'}
                      stroke={isConstSelected ? '#fff' : 'none'}
                      strokeWidth={2}
                      onClick={(e) => {
                        e.stopPropagation();
                        onConstituencySelect(constituency.id);
                      }}
                      style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
                    />
                    {constituency.status === 'completed' && (
                      <text
                        x={constituency.coordinates.x}
                        y={constituency.coordinates.y}
                        className="checkmark"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize="8"
                        fill="#fff"
                      >
                        ✓
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Legend */}
        <g className="map-legend" transform="translate(10, 155)">
          <rect x="0" y="0" width="260" height="22" fill="#fff" opacity="0.9" rx="4" />
          <text x="8" y="15" fontSize="9" fill="#333" fontWeight="600">
            📍 Click provinces to filter • Click dots for details
          </text>
        </g>
      </svg>

      {/* Province info panel */}
      {selectedProvince && (
        <div className="province-info-panel">
          {PROVINCES.filter(p => p.id === selectedProvince).map(province => {
            const status = getProvinceStatus(province.id);
            return (
              <div key={province.id} className="province-info">
                <div className="province-header">
                  <h3>{province.nameNp}</h3>
                  <button
                    className="close-btn"
                    onClick={() => onProvinceSelect(null)}
                  >
                    ✕
                  </button>
                </div>
                <p className="province-capital">Capital: {province.capital}</p>
                <div className="province-stats">
                  <div className="stat">
                    <span className="stat-value">{status.total}</span>
                    <span className="stat-label">Constituencies</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value completed">{status.completed}</span>
                    <span className="stat-label">Completed</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value counting">{status.counting}</span>
                    <span className="stat-label">Counting</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

const getPartyColor = (partyName: string): string => {
  const colors: Record<string, string> = {
    'राष्ट्रिय स्वतन्त्र पार्टी': '#FFD700',
    'नेकपा (एमाले)': '#DC143C',
    'नेपाली काँग्रेस': '#00A651',
    'नेपाली कम्युनिष्ट पार्टी': '#E31E24',
    'जनता समाजवादी पार्टी, नेपाल': '#FF69B4',
    'स्वतन्त्र': '#808080',
  };
  return colors[partyName] || '#808080';
};

export default NepalMap;
