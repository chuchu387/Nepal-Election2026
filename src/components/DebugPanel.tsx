import { useState, useEffect } from 'react';
import './DebugPanel.css';

interface DebugPanelProps {
  enabled: boolean;
}

interface LogEntry {
  id: string;
  time: string;
  message: string;
  type: 'info' | 'update' | 'notification' | 'error';
}

const DebugPanel: React.FC<DebugPanelProps> = ({ enabled }) => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [stats, setStats] = useState({
    totalVotes: 0,
    updates: 0,
    notifications: 0,
    lastUpdate: '',
  });

  useEffect(() => {
    if (!enabled) return;

    // Listen for console logs
    const originalLog = console.log;
    const originalError = console.error;

    console.log = (...args) => {
      const message = args.join(' ');
      if (message.includes('[ElectionService]') || message.includes('[Election API]')) {
        const now = new Date().toLocaleTimeString();
        setLogs(prev => [...prev.slice(-20), {
          id: `${Date.now()}-${Math.random()}`,
          time: now,
          message,
          type: message.includes('Updated') ? 'update' : 'info',
        }]);

        // Extract stats from update messages
        if (message.includes('Total votes:')) {
          const votes = parseInt(message.match(/Total votes: (\d+)/)?.[1] || '0');
          setStats(prev => ({
            ...prev,
            totalVotes: votes,
            updates: prev.updates + 1,
            lastUpdate: now,
          }));
        }
      }
      originalLog(...args);
    };

    console.error = (...args) => {
      const message = args.join(' ');
      const now = new Date().toLocaleTimeString();
      setLogs(prev => [...prev.slice(-20), {
        id: `${Date.now()}-${Math.random()}`,
        time: now,
        message,
        type: 'error',
      }]);
      originalError(...args);
    };

    return () => {
      console.log = originalLog;
      console.error = originalError;
    };
  }, [enabled]);

  useEffect(() => {
    // Listen for notification events
    const handleNotification = () => {
      setStats(prev => ({ ...prev, notifications: prev.notifications + 1 }));
    };

    window.addEventListener('election-notification', handleNotification);
    return () => window.removeEventListener('election-notification', handleNotification);
  }, []);

  if (!enabled) return null;

  return (
    <div className="debug-panel">
      <div className="debug-header">
        <span>🔍 Live Debug</span>
        <button onClick={() => setLogs([])}>Clear</button>
      </div>
      
      <div className="debug-stats">
        <div className="stat">
          <span className="stat-label">Total Votes</span>
          <span className="stat-value">{stats.totalVotes.toLocaleString()}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Updates</span>
          <span className="stat-value">{stats.updates}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Notifications</span>
          <span className="stat-value">{stats.notifications}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Last Update</span>
          <span className="stat-value">{stats.lastUpdate || '-'}</span>
        </div>
      </div>

      <div className="debug-logs">
        {logs.map(log => (
          <div key={log.id} className={`log-entry ${log.type}`}>
            <span className="log-time">{log.time}</span>
            <span className="log-message">{log.message}</span>
          </div>
        ))}
      </div>

      <div className="debug-info">
        <p>✅ Real-time vote simulation active</p>
        <p>📊 Updates every 3 seconds</p>
        <p>🔔 Lead change notifications enabled</p>
      </div>
    </div>
  );
};

export default DebugPanel;
