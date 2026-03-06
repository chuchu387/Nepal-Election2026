export interface Candidate {
  id: string;
  name: string;
  nameNp?: string;
  party: string;
  partySymbol: string;
  photo?: string;
  votes: number;
  votePercentage?: number;
  isLeading: boolean;
  previousVotes?: number;
}

export interface Constituency {
  id: string;
  name: string;
  nameNp: string;
  district: string;
  province: string;
  provinceId: string;
  type: 'House of Representatives' | 'Provincial Assembly';
  totalVotes: number;
  totalRegisteredVoters: number;
  reportingPercentage: number;
  candidates: Candidate[];
  winner?: Candidate;
  status: 'counting' | 'completed' | 'pending';
  coordinates?: { x: number; y: number };
}

export interface Province {
  id: string;
  name: string;
  nameNp: string;
  capital: string;
  area: string;
  constituencies: number;
  color: string;
  path: string;
}

export interface Notification {
  id: string;
  constituencyId: string;
  constituencyName: string;
  message: string;
  type: 'lead_change' | 'winner_declared' | 'milestone';
  timestamp: Date;
  read: boolean;
  previousLeader?: string;
  newLeader?: string;
}

export interface NotificationSettings {
  enabled: boolean;
  constituencyId?: string;
  leadChanges: boolean;
  winnerDeclared: boolean;
}

export interface Party {
  id: string;
  name: string;
  nameNp: string;
  symbol: string;
  color: string;
  seatsWon: number;
  seatsLeading: number;
}

export interface District {
  id: string;
  name: string;
  nameNp: string;
  province: string;
  provinceId: string;
  constituencies: number;
}
