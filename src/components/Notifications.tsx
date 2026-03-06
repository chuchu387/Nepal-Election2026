import React from 'react';
import { Notification } from '../types/election';
import { electionService } from '../services/electionService';
import './Notifications.css';

interface NotificationsProps {
  notifications: Notification[];
  onBack: () => void;
}

const Notifications: React.FC<NotificationsProps> = ({ notifications, onBack }) => {
  const handleMarkAsRead = (id: string) => {
    electionService.markNotificationAsRead(id);
  };

  const handleMarkAllAsRead = () => {
    electionService.markAllNotificationsAsRead();
  };

  const handleClearAll = () => {
    electionService.clearNotifications();
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'lead_change':
        return '📊';
      case 'winner_declared':
        return '🏆';
      case 'milestone':
        return '🎯';
      default:
        return '📢';
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="notifications">
      <div className="notifications-header">
        <button className="back-button" onClick={onBack}>← Back</button>
        <h2>Notifications</h2>
        <div className="header-actions">
          {notifications.length > 0 && (
            <>
              <button className="action-button" onClick={handleMarkAllAsRead}>
                Mark all read
              </button>
              <button className="action-button clear" onClick={handleClearAll}>
                Clear all
              </button>
            </>
          )}
        </div>
      </div>

      {notifications.length === 0 ? (
        <div className="no-notifications">
          <div className="empty-icon">🔔</div>
          <h3>No notifications yet</h3>
          <p>
            You'll receive notifications when candidates take the lead or winners are declared.
          </p>
          <p className="hint">
            Go to Settings to track a specific constituency for focused updates.
          </p>
        </div>
      ) : (
        <div className="notifications-list">
          {notifications.map(notification => (
            <div
              key={notification.id}
              className={`notification-item ${notification.read ? 'read' : 'unread'}`}
              onClick={() => handleMarkAsRead(notification.id)}
            >
              <div className="notification-icon">
                {getNotificationIcon(notification.type)}
              </div>
              <div className="notification-content">
                <div className="notification-title">
                  {notification.type === 'lead_change' && 'Lead Change'}
                  {notification.type === 'winner_declared' && 'Winner Declared'}
                  {notification.type === 'milestone' && 'Milestone Reached'}
                </div>
                <div className="notification-message">{notification.message}</div>
                <div className="notification-meta">
                  <span className="constituency">{notification.constituencyName}</span>
                  <span className="time">{formatTime(notification.timestamp)}</span>
                </div>
                {notification.previousLeader && notification.newLeader && (
                  <div className="lead-change-details">
                    <span className="previous">
                      ← {notification.previousLeader}
                    </span>
                    <span className="arrow">→</span>
                    <span className="new">{notification.newLeader}</span>
                  </div>
                )}
              </div>
              {!notification.read && <div className="unread-dot" />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
