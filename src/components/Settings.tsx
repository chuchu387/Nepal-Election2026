import { useState, useEffect } from 'react';
import { Constituency } from '../types/election';
import { electionService } from '../services/electionService';
import { usePWA } from '../hooks/usePWA';
import './Settings.css';

interface SettingsProps {
  constituencies: Constituency[];
  onBack: () => void;
}

const Settings: React.FC<SettingsProps> = ({ constituencies, onBack }) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [leadChangesEnabled, setLeadChangesEnabled] = useState(true);
  const [winnerDeclaredEnabled, setWinnerDeclaredEnabled] = useState(true);
  const [trackedConstituencyId, setTrackedConstituencyId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [permissionGranted, setPermissionGranted] = useState(false);
  const { isInstallable, isInstalled, install, dismiss } = usePWA();

  useEffect(() => {
    const settings = electionService.getNotificationSettings();
    setNotificationsEnabled(settings.enabled);
    setLeadChangesEnabled(settings.leadChanges);
    setWinnerDeclaredEnabled(settings.winnerDeclared);
    setTrackedConstituencyId(settings.constituencyId || '');

    if ('Notification' in window) {
      setPermissionGranted(Notification.permission === 'granted');
    }
  }, []);

  const handleRequestPermission = async () => {
    const granted = await electionService.requestNotificationPermission();
    setPermissionGranted(granted);
  };

  const handleToggleNotifications = () => {
    const newValue = !notificationsEnabled;
    setNotificationsEnabled(newValue);
    electionService.updateNotificationSettings({ enabled: newValue });
  };

  const handleToggleLeadChanges = () => {
    const newValue = !leadChangesEnabled;
    setLeadChangesEnabled(newValue);
    electionService.updateNotificationSettings({ leadChanges: newValue });
  };

  const handleToggleWinnerDeclared = () => {
    const newValue = !winnerDeclaredEnabled;
    setWinnerDeclaredEnabled(newValue);
    electionService.updateNotificationSettings({ winnerDeclared: newValue });
  };

  const handleSetTrackedConstituency = (id: string) => {
    setTrackedConstituencyId(id);
    electionService.setTrackedConstituency(id || undefined);
  };

  const filteredConstituencies = constituencies.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.district.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="settings">
      <div className="settings-header">
        <button className="back-button" onClick={onBack}>← Back</button>
        <h2>Settings</h2>
      </div>

      <section className="settings-section">
        <h3>🔔 Browser Notifications</h3>
        {!permissionGranted && (
          <div className="permission-banner">
            <p>Enable browser notifications to receive alerts even when the app is in background.</p>
            <button className="enable-button" onClick={handleRequestPermission}>
              Enable Notifications
            </button>
          </div>
        )}
        {permissionGranted && (
          <div className="permission-granted">
            ✅ Browser notifications enabled
          </div>
        )}
      </section>

      <section className="settings-section">
        <h3>Notification Preferences</h3>

        <div className="setting-item">
          <div className="setting-info">
            <div className="setting-label">All Notifications</div>
            <div className="setting-description">
              Enable or disable all election notifications
            </div>
          </div>
          <label className="toggle">
            <input
              type="checkbox"
              checked={notificationsEnabled}
              onChange={handleToggleNotifications}
            />
            <span className="toggle-slider" />
          </label>
        </div>

        <div className="setting-item">
          <div className="setting-info">
            <div className="setting-label">Lead Changes</div>
            <div className="setting-description">
              Get notified when a candidate takes the lead
            </div>
          </div>
          <label className="toggle">
            <input
              type="checkbox"
              checked={leadChangesEnabled}
              onChange={handleToggleLeadChanges}
              disabled={!notificationsEnabled}
            />
            <span className="toggle-slider" />
          </label>
        </div>

        <div className="setting-item">
          <div className="setting-info">
            <div className="setting-label">Winner Declared</div>
            <div className="setting-description">
              Get notified when a winner is declared
            </div>
          </div>
          <label className="toggle">
            <input
              type="checkbox"
              checked={winnerDeclaredEnabled}
              onChange={handleToggleWinnerDeclared}
              disabled={!notificationsEnabled}
            />
            <span className="toggle-slider" />
          </label>
        </div>
      </section>

      <section className="settings-section">
        <h3>📍 Track Specific Constituency</h3>
        <p className="section-description">
          Select a constituency to receive notifications only for that constituency.
          Leave empty to receive all notifications.
        </p>

        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search constituencies..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button
              className="clear-search"
              onClick={() => setSearchQuery('')}
            >
              ✕
            </button>
          )}
        </div>

        <div className="constituency-select">
          <button
            className={`constituency-option ${!trackedConstituencyId ? 'selected' : ''}`}
            onClick={() => handleSetTrackedConstituency('')}
          >
            <div className="option-text">
              <strong>All Constituencies</strong>
              <span>Receive notifications from all constituencies</span>
            </div>
            {!trackedConstituencyId && <span className="checkmark">✓</span>}
          </button>

          {filteredConstituencies.slice(0, 20).map(constituency => (
            <button
              key={constituency.id}
              className={`constituency-option ${trackedConstituencyId === constituency.id ? 'selected' : ''}`}
              onClick={() => handleSetTrackedConstituency(constituency.id)}
            >
              <div className="option-text">
                <strong>{constituency.name}</strong>
                <span>{constituency.district}, {constituency.province}</span>
              </div>
              {trackedConstituencyId === constituency.id && <span className="checkmark">✓</span>}
            </button>
          ))}

          {filteredConstituencies.length > 20 && (
            <p className="more-results">
              {filteredConstituencies.length - 20} more results. Refine your search.
            </p>
          )}

          {filteredConstituencies.length === 0 && (
            <p className="no-results">No constituencies found.</p>
          )}
        </div>

        {trackedConstituencyId && (
          <div className="tracked-info">
            <p>
              🔔 Currently tracking: <strong>{constituencies.find(c => c.id === trackedConstituencyId)?.name}</strong>
            </p>
            <button
              className="clear-tracking"
              onClick={() => handleSetTrackedConstituency('')}
            >
              Clear Tracking
            </button>
          </div>
        )}
      </section>

      {/* Install App Section */}
      {!isInstalled && isInstallable && (
        <section className="settings-section install-section">
          <h3>📲 Install App</h3>
          <p className="section-description">
            Install this app on your device for quick access and offline support.
          </p>
          <div className="install-buttons">
            <button className="install-btn-primary" onClick={install}>
              📥 Install Now
            </button>
            <button className="install-btn-secondary" onClick={dismiss}>
              Maybe Later
            </button>
          </div>
          <div className="install-instructions">
            <h4>Or install manually:</h4>
            <ol>
              <li>Tap the menu button (⋮ or ⋯) in your browser</li>
              <li>Select "Add to Home screen" or "Install app"</li>
              <li>Tap "Add" to confirm</li>
            </ol>
          </div>
        </section>
      )}

      {isInstalled && (
        <section className="settings-section installed-section">
          <h3>✅ App Installed</h3>
          <p className="section-description">
            This app is installed on your device. You can access it from your home screen.
          </p>
        </section>
      )}

      <section className="settings-section about">
        <h3>📱 About</h3>
        <div className="about-content">
          <p><strong>Nepal Election 2026 - Live Results</strong></p>
          <p>Real-time vote counting dashboard for Nepal's 2026 election.</p>
          <p className="version">Version 1.0.0</p>
          <p className="data-source">
            Data source: Nepal Election Commission (election.gov.np)
          </p>
        </div>
      </section>
    </div>
  );
};

export default Settings;
