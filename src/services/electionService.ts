import type { Notification } from '../types/election';
import { Constituency, NotificationSettings } from '../types/election';
import { fetchElectionData } from './ekantipurApi';

class ElectionService {
  private constituencies: Map<string, Constituency> = new Map();
  private notifications: Notification[] = [];
  private notificationSettings: NotificationSettings = {
    enabled: true,
    leadChanges: true,
    winnerDeclared: true,
  };
  private listeners: Set<() => void> = new Set();
  private notificationListeners: Set<(n: Notification) => void> = new Set();
  private simulationInterval: ReturnType<typeof setInterval> | null = null;
  private refreshInterval: ReturnType<typeof setInterval> | null = null;
  private isInitialized = false;

  async initialize(): Promise<void> {
    if (this.isInitialized) return;

    try {
      // Fetch from backend scraper bot
      const data = await fetchElectionData();
      data.forEach(c => this.constituencies.set(c.id, { ...c }));
      this.isInitialized = true;
      this.notifyListeners();
      console.log('[ElectionService] Initialized with', data.length, 'constituencies from scraper bot');
    } catch (error) {
      console.error('Failed to initialize election data:', error);
    }
  }

  subscribe(callback: () => void): () => void {
    this.listeners.add(callback);
    return (): void => { this.listeners.delete(callback); };
  }

  subscribeToNotifications(callback: (n: Notification) => void): () => void {
    this.notificationListeners.add(callback);
    return (): void => { this.notificationListeners.delete(callback); };
  }

  notifyListeners() {
    this.listeners.forEach(l => l());
  }

  getAllConstituencies(): Constituency[] {
    return Array.from(this.constituencies.values());
  }

  getConstituencyById(id: string): Constituency | undefined {
    return this.constituencies.get(id);
  }

  searchConstituencies(query: string): Constituency[] {
    const lowerQuery = query.toLowerCase();
    return this.getAllConstituencies().filter(
      c =>
        c.name.toLowerCase().includes(lowerQuery) ||
        c.district.toLowerCase().includes(lowerQuery) ||
        c.province.toLowerCase().includes(lowerQuery)
    );
  }

  getConstituencyDetails(id: string): Constituency | undefined {
    return this.constituencies.get(id);
  }

  simulateVoteUpdate(): void {
    // For real data, we refresh from API instead of simulating
    this.refreshFromAPI();
  }

  async refreshFromAPI(): Promise<void> {
    try {
      const data = await fetchElectionData();
      const oldConstituencies = new Map(this.constituencies);

      data.forEach(newConst => {
        const oldConst = oldConstituencies.get(newConst.id);

        if (oldConst) {
          // Check for lead changes
          const oldLeader = oldConst.candidates.find(c => c.isLeading);
          const newLeader = newConst.candidates.find(c => c.isLeading);

          if (
            oldLeader &&
            newLeader &&
            oldLeader.id !== newLeader.id &&
            this.notificationSettings.enabled &&
            this.notificationSettings.leadChanges
          ) {
            if (!this.notificationSettings.constituencyId ||
                this.notificationSettings.constituencyId === newConst.id) {
              const notification: Notification = {
                id: `notif-${Date.now()}-${newConst.id}`,
                constituencyId: newConst.id,
                constituencyName: newConst.name,
                message: `${newLeader.name} (${newLeader.party}) has taken the lead in ${newConst.name}!`,
                type: 'lead_change',
                timestamp: new Date(),
                read: false,
                previousLeader: oldLeader.name,
                newLeader: newLeader.name,
              };
              this.notifications.unshift(notification);
              this.notificationListeners.forEach(l => l(notification));

              if ('Notification' in window && Notification.permission === 'granted') {
                new Notification('Lead Change!', {
                  body: notification.message,
                  icon: '/icons/icon-192x192.png',
                });
              }
            }
          }

          // Winner declared
          if (
            newConst.status === 'completed' &&
            newConst.winner &&
            oldConst.status !== 'completed' &&
            this.notificationSettings.enabled &&
            this.notificationSettings.winnerDeclared
          ) {
            if (!this.notificationSettings.constituencyId ||
                this.notificationSettings.constituencyId === newConst.id) {
              const notification: Notification = {
                id: `notif-winner-${Date.now()}-${newConst.id}`,
                constituencyId: newConst.id,
                constituencyName: newConst.name,
                message: `${newConst.winner.name} (${newConst.winner.party}) wins ${newConst.name}!`,
                type: 'winner_declared',
                timestamp: new Date(),
                read: false,
              };
              this.notifications.unshift(notification);
              this.notificationListeners.forEach(l => l(notification));

              if ('Notification' in window && Notification.permission === 'granted') {
                new Notification('Winner Declared!', {
                  body: notification.message,
                  icon: '/icons/icon-192x192.png',
                });
              }
            }
          }
        }

        this.constituencies.set(newConst.id, newConst);
      });

      this.notifyListeners();
      console.log('[ElectionService] Updated - Total votes:', data.reduce((sum, c) => sum + c.totalVotes, 0));
    } catch (error) {
      console.error('Failed to refresh from API:', error);
    }
  }

  startSimulation(): void {
    if (this.simulationInterval) return;
    
    // NO AUTO-REFRESH - Only update when user manually refreshes
    console.log('[ElectionService] Auto-refresh disabled - Manual refresh only');
  }

  stopSimulation(): void {
    if (this.simulationInterval) {
      clearInterval(this.simulationInterval);
      this.simulationInterval = null;
    }
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
      this.refreshInterval = null;
    }
  }

  getNotifications(): Notification[] {
    return this.notifications;
  }

  getUnreadNotifications(): Notification[] {
    return this.notifications.filter(n => !n.read);
  }

  markNotificationAsRead(id: string): void {
    const idx = this.notifications.findIndex(n => n.id === id);
    if (idx !== -1) {
      this.notifications[idx].read = true;
      this.notifyListeners();
    }
  }

  markAllNotificationsAsRead(): void {
    this.notifications.forEach(n => (n.read = true));
    this.notifyListeners();
  }

  clearNotifications(): void {
    this.notifications = [];
    this.notifyListeners();
  }

  getNotificationSettings(): NotificationSettings {
    return this.notificationSettings;
  }

  updateNotificationSettings(settings: Partial<NotificationSettings>): void {
    this.notificationSettings = { ...this.notificationSettings, ...settings };
    this.notifyListeners();
  }

  setTrackedConstituency(constituencyId: string | undefined): void {
    this.notificationSettings = {
      ...this.notificationSettings,
      constituencyId,
    };
    this.notifyListeners();
  }

  requestNotificationPermission(): Promise<boolean> {
    if (!('Notification' in window)) {
      return Promise.resolve(false);
    }
    return Notification.requestPermission().then(p => p === 'granted');
  }
}

export const electionService = new ElectionService();
