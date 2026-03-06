import { useState, useEffect } from 'react';
import { electionService } from './services/electionService';
import { Constituency } from './types/election';
import Dashboard from './components/Dashboard';
import NepalMap from './components/NepalMap';
import ConstituencyDetail from './components/ConstituencyDetail';
import Notifications from './components/Notifications';
import Settings from './components/Settings';
import DebugPanel from './components/DebugPanel';
import './App.css';

type View = 'dashboard' | 'map' | 'notifications' | 'settings';

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedConstituencyId, setSelectedConstituencyId] = useState<string | null>(null);
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);
  const [constituencies, setConstituencies] = useState<Constituency[]>([]);
  const [notifications, setNotifications] = useState(electionService.getUnreadNotifications());
  const [showDebug, setShowDebug] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Constituency[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const unsubscribe = electionService.subscribe(() => {
      const allConstituencies = electionService.getAllConstituencies();
      setConstituencies(allConstituencies);
      
      // Update search results if searching
      if (isSearching && searchQuery) {
        const filtered = allConstituencies.filter(c =>
          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.nameNp.includes(searchQuery) ||
          c.district.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setSearchResults(filtered);
      }
    });
    
    electionService.initialize();
    electionService.startSimulation();
    const initialData = electionService.getAllConstituencies();
    setConstituencies(initialData);

    return () => {
      unsubscribe();
      electionService.stopSimulation();
    };
  }, [isSearching, searchQuery]);

  useEffect(() => {
    const unsubscribe = electionService.subscribeToNotifications(() => {
      setNotifications(electionService.getUnreadNotifications());
    });
    return () => unsubscribe();
  }, []);

  const handleConstituencyClick = (id: string) => {
    setSelectedConstituencyId(id);
  };

  const handleCloseDetail = () => {
    setSelectedConstituencyId(null);
  };

  const handleBackFromDetail = () => {
    setSelectedConstituencyId(null);
  };

  const handleProvinceSelect = (provinceId: string | null) => {
    setSelectedProvince(provinceId);
  };

  const unreadCount = notifications.length;

  const handleRefresh = async () => {
    console.log('[App] Manual refresh triggered');
    await electionService.refreshFromAPI();
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    console.log('[Search] Query:', query);
    
    if (query.trim()) {
      setIsSearching(true);
      const allConstituencies = electionService.getAllConstituencies();
      console.log('[Search] Total constituencies:', allConstituencies.length);
      
      const filtered = allConstituencies.filter(c =>
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.nameNp.includes(query) ||
        c.district.toLowerCase().includes(query.toLowerCase())
      );
      
      console.log('[Search] Filtered results:', filtered.length);
      setSearchResults(filtered);
    } else {
      setIsSearching(false);
      setSearchResults([]);
    }
  };

  const closeSearch = () => {
    setIsSearching(false);
    setSearchQuery('');
    setSearchResults([]);
  };

  return (
    <div className="app-modern">
      {/* Header */}
      <header className="app-header-modern">
        <div className="header-content-modern">
          <div className="logo-section">
            <span className="flag-icon">🇳🇵</span>
            <div>
              <h1>Nepal Election 2082</h1>
              <p className="subtitle">नेपाल निर्वाचन २०८२</p>
            </div>
          </div>
          <div className="header-actions">
            {/* Search Bar */}
            <div className="search-container">
              <input
                type="text"
                placeholder="Search constituency (e.g., Jhapa-5)"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="search-input"
              />
              {isSearching && (
                <button className="search-close" onClick={closeSearch}>✕</button>
              )}
            </div>
            <div className="live-indicator">
              <span className="live-dot" />
              <span>LIVE</span>
            </div>
            <button className="refresh-btn" onClick={handleRefresh} title="Refresh Results">
              🔄
            </button>
            <button 
              className="debug-toggle-btn" 
              onClick={() => setShowDebug(!showDebug)} 
              title={showDebug ? 'Hide Debug' : 'Show Debug'}
            >
              {showDebug ? '🐛' : '🐛'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content-modern">
        {/* Search Results Overlay */}
        {isSearching && (
          <div className="search-results-overlay">
            <div className="search-results-header">
              <h2>🔍 Search Results: "{searchQuery}"</h2>
              <button className="close-search-btn" onClick={closeSearch}>✕ Close</button>
            </div>
            {searchResults.length > 0 ? (
              <div className="search-results-grid">
                {searchResults.map(constituency => {
                  const leader = constituency.candidates.find(c => c.isLeading);
                  return (
                    <div
                      key={constituency.id}
                      className="search-result-card"
                      onClick={() => {
                        setSelectedConstituencyId(constituency.id);
                        closeSearch();
                      }}
                    >
                      <div className="result-card-header">
                        <h3>{constituency.nameNp}</h3>
                        <span className={`status-badge ${constituency.status}`}>
                          {constituency.status === 'completed' ? '✅' : constituency.status === 'counting' ? '🔄' : '⏳'}
                        </span>
                      </div>
                      <p className="result-card-district">📍 {constituency.district}, {constituency.province}</p>
                      {leader && (
                        <div className="result-card-leader">
                          <span className="leader-label">Leading:</span>
                          <span className="leader-name">{leader.name}</span>
                          <span className="leader-party">{leader.party}</span>
                        </div>
                      )}
                      <div className="result-card-stats">
                        <span className="stat-item">🗳️ {constituency.totalVotes.toLocaleString()} votes</span>
                        <span className="stat-item">📊 {constituency.reportingPercentage}% reporting</span>
                      </div>
                      <div className="live-update-indicator">
                        <span className="live-dot-small" />
                        <span>Live Updates</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="no-results">
                <p className="no-results-text">No constituencies found for "{searchQuery}"</p>
                <p className="no-results-hint">Try searching for: Jhapa-5, Kathmandu-3, Chitwan-2, etc.</p>
              </div>
            )}
          </div>
        )}

        {/* Normal Views */}
        {!isSearching && (
          <>
            {currentView === 'dashboard' && (
              <Dashboard
                constituencies={constituencies}
                onConstituencyClick={handleConstituencyClick}
              />
            )}
            {currentView === 'map' && (
              <div className="map-view">
                <div className="map-header">
                  <h2>Interactive Map</h2>
                  <p>Select a province or constituency to view results</p>
                </div>
                <NepalMap
                  constituencies={constituencies}
                  selectedProvince={selectedProvince}
                  selectedConstituency={selectedConstituencyId}
                  onProvinceSelect={handleProvinceSelect}
                  onConstituencySelect={handleConstituencyClick}
                />
                {selectedProvince && (
                  <div className="province-constituencies">
                    <h3>Constituencies in {selectedProvince}</h3>
                    <div className="constituency-chips">
                      {constituencies
                        .filter(c => c.provinceId === selectedProvince)
                        .map(c => {
                          const leader = c.candidates.find(ca => ca.isLeading);
                          return (
                            <button
                              key={c.id}
                              className={`constituency-chip ${selectedConstituencyId === c.id ? 'selected' : ''}`}
                              onClick={() => handleConstituencyClick(c.id)}
                            >
                              <span className="chip-name">{c.nameNp}</span>
                              {leader && (
                                <span
                                  className="chip-party-dot"
                                  style={{ background: getPartyColor(leader.party) }}
                                />
                              )}
                            </button>
                          );
                        })}
                    </div>
                  </div>
                )}
              </div>
            )}
            {currentView === 'notifications' && (
              <Notifications
                notifications={notifications}
                onBack={() => setCurrentView('dashboard')}
              />
            )}
            {currentView === 'settings' && (
              <Settings
                constituencies={constituencies}
                onBack={() => setCurrentView('dashboard')}
              />
            )}
          </>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="bottom-nav-modern">
        <button
          className={`nav-item-modern ${currentView === 'dashboard' ? 'active' : ''}`}
          onClick={() => setCurrentView('dashboard')}
        >
          <span className="nav-icon-modern">📊</span>
          <span className="nav-label-modern">Dashboard</span>
        </button>
        <button
          className={`nav-item-modern ${currentView === 'map' ? 'active' : ''}`}
          onClick={() => setCurrentView('map')}
        >
          <span className="nav-icon-modern">🗺️</span>
          <span className="nav-label-modern">Map</span>
        </button>
        <button
          className={`nav-item-modern ${currentView === 'notifications' ? 'active' : ''}`}
          onClick={() => setCurrentView('notifications')}
        >
          <span className="nav-icon-modern">🔔</span>
          <span className="nav-label-modern">Alerts</span>
          {unreadCount > 0 && <span className="badge-modern">{unreadCount}</span>}
        </button>
        <button
          className={`nav-item-modern ${currentView === 'settings' ? 'active' : ''}`}
          onClick={() => setCurrentView('settings')}
        >
          <span className="nav-icon-modern">⚙️</span>
          <span className="nav-label-modern">Settings</span>
        </button>
      </nav>

      {/* Constituency Detail Modal */}
      {selectedConstituencyId && (
        <ConstituencyDetail
          constituencyId={selectedConstituencyId}
          onBack={handleBackFromDetail}
          onClose={handleCloseDetail}
        />
      )}

      {/* Debug Panel - Press Ctrl+D to toggle */}
      <DebugPanel enabled={showDebug} />
    </div>
  );
}

// Keyboard shortcut for debug panel
if (typeof window !== 'undefined') {
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'd') {
      e.preventDefault();
      // This will be handled by a custom event or we can add state management
      console.log('Debug panel toggle requested');
    }
  });
}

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

export default App;
