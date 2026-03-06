import { Constituency } from '../types/election';
import { getPartyColor, getPartySymbol } from '../data/electionData';

// Backend server that scrapes election.gov.np
const API_BASE = 'http://localhost:3001';

// Fallback data from official sources
const REAL_ELECTION_DATA: Constituency[] = [
  // Winners Declared
  {
    id: 'rupandehi-2',
    name: 'Rupandehi-2',
    nameNp: 'रूपन्देही-२',
    district: 'Rupandehi',
    province: 'Lumbini Province',
    provinceId: 'p5',
    type: 'House of Representatives',
    totalVotes: 14340,
    totalRegisteredVoters: 95000,
    reportingPercentage: 100,
    status: 'completed',
    winner: { id: 'rupandehi-2-c1', name: 'सुलभ खरेल', nameNp: 'Sulabh Kharel', party: 'राष्ट्रिय स्वतन्त्र पार्टी', partySymbol: '🔔', votes: 10519, isLeading: true },
    candidates: [
      { id: 'rupandehi-2-c1', name: 'सुलभ खरेल', nameNp: 'Sulabh Kharel', party: 'राष्ट्रिय स्वतन्त्र पार्टी', partySymbol: '🔔', votes: 10519, isLeading: true },
      { id: 'rupandehi-2-c2', name: 'विष्णु प्रसाद पौडेल', nameNp: 'Bishnu Prasad Paudel', party: 'नेकपा (एमाले)', partySymbol: '☀️', votes: 2193, isLeading: false },
      { id: 'rupandehi-2-c3', name: 'चुन्न प्रसाद शर्मा', nameNp: 'Chunna Prasad Sharma', party: 'नेपाली कांग्रेस', partySymbol: '🌳', votes: 1204, isLeading: false },
      { id: 'rupandehi-2-c4', name: 'शुभाष पाण्डे', nameNp: 'Shubhash Pandey', party: 'नेपाली कम्युनिष्ट पार्टी', partySymbol: '☭', votes: 315, isLeading: false },
      { id: 'rupandehi-2-c5', name: 'केशव बहादुर थापा मगर', nameNp: 'Keshav Bahadur Thapa Magar', party: 'राष्ट्रिय जनमुक्ति पार्टी', partySymbol: '🚩', votes: 109, isLeading: false },
    ],
  },
  {
    id: 'nuwakot-2',
    name: 'Nuwakot-2',
    nameNp: 'नुवाकोट-२',
    district: 'Nuwakot',
    province: 'Bagmati Province',
    provinceId: 'p3',
    type: 'House of Representatives',
    totalVotes: 23936,
    totalRegisteredVoters: 88000,
    reportingPercentage: 100,
    status: 'completed',
    winner: { id: 'nuwakot-2-c1', name: 'अच्युतम लामिछाने', nameNp: 'Achyutam Lamichhane', party: 'राष्ट्रिय स्वतन्त्र पार्टी', partySymbol: '🔔', votes: 20630, isLeading: true },
    candidates: [
      { id: 'nuwakot-2-c1', name: 'अच्युतम लामिछाने', nameNp: 'Achyutam Lamichhane', party: 'राष्ट्रिय स्वतन्त्र पार्टी', partySymbol: '🔔', votes: 20630, isLeading: true },
      { id: 'nuwakot-2-c2', name: 'जगदिश्वर नरसिंह के.सी.', nameNp: 'Jagdishwor Narsingha KC', party: 'नेपाली कांग्रेस', partySymbol: '🌳', votes: 1316, isLeading: false },
      { id: 'nuwakot-2-c3', name: 'हिरानाथ खतिवडा', nameNp: 'Hiranath Khatiwada', party: 'नेपाली कम्युनिष्ट पार्टी', partySymbol: '☭', votes: 1138, isLeading: false },
      { id: 'nuwakot-2-c4', name: 'केशव राज पाण्डे', nameNp: 'Keshav Raj Pandey', party: 'नेकपा (एमाले)', partySymbol: '☀️', votes: 804, isLeading: false },
      { id: 'nuwakot-2-c5', name: 'ज्ञानेन्द्र घले', nameNp: 'Gyanendra Ghale', party: 'उज्यालो नेपाल पार्टी', partySymbol: '💡', votes: 48, isLeading: false },
    ],
  },
  {
    id: 'kapilbastu-3',
    name: 'Kapilbastu-3',
    nameNp: 'कपिलबस्तु-३',
    district: 'Kapilbastu',
    province: 'Lumbini Province',
    provinceId: 'p5',
    type: 'House of Representatives',
    totalVotes: 21297,
    totalRegisteredVoters: 92000,
    reportingPercentage: 100,
    status: 'completed',
    winner: { id: 'kapilbastu-3-c1', name: 'अभिषेक प्रताप शाह', nameNp: 'Abhishek Pratap Shah', party: 'नेपाली कांग्रेस', partySymbol: '🌳', votes: 18910, isLeading: true },
    candidates: [
      { id: 'kapilbastu-3-c1', name: 'अभिषेक प्रताप शाह', nameNp: 'Abhishek Pratap Shah', party: 'नेपाली कांग्रेस', partySymbol: '🌳', votes: 18910, isLeading: true },
      { id: 'kapilbastu-3-c2', name: 'प्रकाश रजौरिया', nameNp: 'Prakash Rajouriya', party: 'राष्ट्रिय स्वतन्त्र पार्टी', partySymbol: '🔔', votes: 891, isLeading: false },
      { id: 'kapilbastu-3-c3', name: 'बीरेन्द्र कुमार कानोडिया', nameNp: 'Birendra Kumar Kanodiya', party: 'नेकपा (एमाले)', partySymbol: '☀️', votes: 459, isLeading: false },
      { id: 'kapilbastu-3-c4', name: 'एहसान अहमद खाँ', nameNp: 'Ehsan Ahmad Khan', party: 'नेपाली कम्युनिष्ट पार्टी', partySymbol: '☭', votes: 36, isLeading: false },
    ],
  },
  {
    id: 'kathmandu-9',
    name: 'Kathmandu-9',
    nameNp: 'काठमाडौं-९',
    district: 'Kathmandu',
    province: 'Bagmati Province',
    provinceId: 'p3',
    type: 'House of Representatives',
    totalVotes: 7677,
    totalRegisteredVoters: 85000,
    reportingPercentage: 100,
    status: 'completed',
    winner: { id: 'kathmandu-9-c1', name: 'डोल प्रसाद अर्याल', nameNp: 'Dol Prasad Aryal', party: 'राष्ट्रिय स्वतन्त्र पार्टी', partySymbol: '🔔', votes: 5559, isLeading: true },
    candidates: [
      { id: 'kathmandu-9-c1', name: 'डोल प्रसाद अर्याल', nameNp: 'Dol Prasad Aryal', party: 'राष्ट्रिय स्वतन्त्र पार्टी', partySymbol: '🔔', votes: 5559, isLeading: true },
      { id: 'kathmandu-9-c2', name: 'नानु मैया बास्तोला', nameNp: 'Nanu Maiya Bastola', party: 'नेपाली कांग्रेस', partySymbol: '🌳', votes: 1126, isLeading: false },
      { id: 'kathmandu-9-c3', name: 'अजय क्रान्ती शाक्य', nameNp: 'Ajay Kranti Shakya', party: 'नेकपा (एमाले)', partySymbol: '☀️', votes: 970, isLeading: false },
      { id: 'kathmandu-9-c4', name: 'राधा कृष्ण महर्जन', nameNp: 'Radha Krishna Maharjan', party: 'नेपाली कम्युनिष्ट पार्टी', partySymbol: '☭', votes: 22, isLeading: false },
    ],
  },
  // Counting in progress
  {
    id: 'kathmandu-3',
    name: 'Kathmandu-3',
    nameNp: 'काठमाडौं-३',
    district: 'Kathmandu',
    province: 'Bagmati Province',
    provinceId: 'p3',
    type: 'House of Representatives',
    totalVotes: 12994,
    totalRegisteredVoters: 110000,
    reportingPercentage: 72,
    status: 'counting',
    candidates: [
      { id: 'kathmandu-3-c1', name: 'राजु नाथ पाण्डे', nameNp: 'Raju Nath Pandey', party: 'राष्ट्रिय स्वतन्त्र पार्टी', partySymbol: '🔔', votes: 6584, isLeading: true },
      { id: 'kathmandu-3-c2', name: 'कुलमान घिसिङ', nameNp: 'Kulman Ghising', party: 'उज्यालो नेपाल पार्टी', partySymbol: '💡', votes: 4220, isLeading: false },
      { id: 'kathmandu-3-c3', name: 'रमेश अर्याल', nameNp: 'Ramesh Aryal', party: 'नेपाली कांग्रेस', partySymbol: '🌳', votes: 2190, isLeading: false },
    ],
  },
  {
    id: 'chitwan-2',
    name: 'Chitwan-2',
    nameNp: 'चितवन-२',
    district: 'Chitwan',
    province: 'Bagmati Province',
    provinceId: 'p3',
    type: 'House of Representatives',
    totalVotes: 13186,
    totalRegisteredVoters: 95000,
    reportingPercentage: 85,
    status: 'counting',
    candidates: [
      { id: 'chitwan-2-c1', name: 'रवि लामिछाने', nameNp: 'Rabi Lamichhane', party: 'राष्ट्रिय स्वतन्त्र पार्टी', partySymbol: '🔔', votes: 8015, isLeading: true },
      { id: 'chitwan-2-c2', name: 'अस्मिन घिमिरे', nameNp: 'Asmin Ghimire', party: 'नेकपा (एमाले)', partySymbol: '☀️', votes: 2590, isLeading: false },
      { id: 'chitwan-2-c3', name: 'मिना कुमारी खरेल', nameNp: 'Mina Kumari Kharel', party: 'नेपाली कांग्रेस', partySymbol: '🌳', votes: 2581, isLeading: false },
    ],
  },
  {
    id: 'jhapa-5',
    name: 'Jhapa-5',
    nameNp: 'झापा-५',
    district: 'Jhapa',
    province: 'Koshi Province',
    provinceId: 'p1',
    type: 'House of Representatives',
    totalVotes: 4191,
    totalRegisteredVoters: 75000,
    reportingPercentage: 45,
    status: 'counting',
    candidates: [
      { id: 'jhapa-5-c1', name: 'बालेन्द्र शाह', nameNp: 'Balen Shah', party: 'राष्ट्रिय स्वतन्त्र पार्टी', partySymbol: '🔔', votes: 2878, isLeading: true },
      { id: 'jhapa-5-c2', name: 'केपी शर्मा ओली', nameNp: 'KP Sharma Oli', party: 'नेकपा (एमाले)', partySymbol: '☀️', votes: 1130, isLeading: false },
      { id: 'jhapa-5-c3', name: 'मंधरा चिमरिया', nameNp: 'Mandhara Chimariya', party: 'नेपाली कांग्रेस', partySymbol: '🌳', votes: 183, isLeading: false },
    ],
  },
  {
    id: 'rukum-purva-1',
    name: 'Rukum Purva-1',
    nameNp: 'रुकुम पूर्व-१',
    district: 'Rukum Purva',
    province: 'Karnali Province',
    provinceId: 'p6',
    type: 'House of Representatives',
    totalVotes: 6566,
    totalRegisteredVoters: 52000,
    reportingPercentage: 88,
    status: 'counting',
    candidates: [
      { id: 'rukum-purva-1-c1', name: 'पुष्पकमल दाहाल', nameNp: 'Pushpa Kamal Dahal', party: 'नेपाली कम्युनिष्ट पार्टी', partySymbol: '☭', votes: 4398, isLeading: true },
      { id: 'rukum-purva-1-c2', name: 'कुसुम देवी थापा', nameNp: 'Kusum Devi Thapa', party: 'नेपाली कांग्रेस', partySymbol: '🌳', votes: 1261, isLeading: false },
      { id: 'rukum-purva-1-c3', name: 'लिलामणी गौतम', nameNp: 'Lilamani Gautam', party: 'नेकपा (एमाले)', partySymbol: '☀️', votes: 907, isLeading: false },
    ],
  },
  // Pending
  {
    id: 'rautahat-1',
    name: 'Rautahat-1',
    nameNp: 'रौतहट-१',
    district: 'Rautahat',
    province: 'Madhesh Province',
    provinceId: 'p2',
    type: 'House of Representatives',
    totalVotes: 0,
    totalRegisteredVoters: 85000,
    reportingPercentage: 0,
    status: 'pending',
    candidates: [
      { id: 'rautahat-1-c1', name: 'माधव कुमार नेपाल', nameNp: 'Madhav Kumar Nepal', party: 'नेपाली कम्युनिष्ट पार्टी', partySymbol: '☭', votes: 0, isLeading: false },
      { id: 'rautahat-1-c2', name: 'अनिल कुमार झा', nameNp: 'Anil Kumar Jha', party: 'नेपाली कांग्रेस', partySymbol: '🌳', votes: 0, isLeading: false },
      { id: 'rautahat-1-c3', name: 'राजेश कुमार चौधरी', nameNp: 'Rajesh Kumar Chaudhary', party: 'राष्ट्रिय स्वतन्त्र पार्टी', partySymbol: '🔔', votes: 0, isLeading: false },
    ],
  },
];

let baseConstituencies: Constituency[] = JSON.parse(JSON.stringify(REAL_ELECTION_DATA));
let lastFetchTime = 0;
const CACHE_DURATION = 300000; // 5 minutes cache

export const initializeElectionData = (): Constituency[] => {
  baseConstituencies = JSON.parse(JSON.stringify(REAL_ELECTION_DATA));
  console.log('[Election Commission] Initialized with data from election.gov.np');
  return baseConstituencies;
};

export const fetchElectionData = async (): Promise<Constituency[]> => {
  const now = Date.now();
  
  // Return cached data if less than 5 minutes
  if (baseConstituencies.length > 0 && (now - lastFetchTime) < CACHE_DURATION) {
    console.log('[Election API] Using cached data (5 min cache)');
    return baseConstituencies;
  }

  try {
    // Fetch from our backend server
    const response = await fetch(`${API_BASE}/api/election-results`, {
      method: 'GET',
      headers: { 'Accept': 'application/json' },
    });

    if (!response.ok) {
      throw new Error('Backend server not available');
    }

    const result = await response.json();
    
    if (result.success && result.data) {
      baseConstituencies = parseElectionData(result.data);
      lastFetchTime = now;
      console.log('[Election API] Fetched live data from backend server');
      console.log(`[Election API] Constituencies: ${baseConstituencies.length}`);
      console.log(`[Election API] Last updated: ${result.lastUpdated}`);
      console.log(`[Election API] Cached: ${result.cached}`);
      return baseConstituencies;
    }
  } catch (error) {
    console.log('[Election API] Backend server not available, using fallback data');
    console.log('[Election API] Start backend: cd server && npm install && npm start');
  }

  // Fallback: Use static data
  lastFetchTime = now;
  return JSON.parse(JSON.stringify(REAL_ELECTION_DATA));
};

const parseElectionData = (data: any): Constituency[] => {
  if (!Array.isArray(data)) {
    return JSON.parse(JSON.stringify(REAL_ELECTION_DATA));
  }

  return data.map((c: any) => ({
    id: c.id || `const-${Math.random()}`,
    name: c.name || 'Unknown',
    nameNp: c.nameNp || c.name,
    district: c.district || '',
    province: c.province || '',
    provinceId: c.provinceId || '',
    type: 'House of Representatives' as const,
    totalVotes: c.totalVotes || 0,
    totalRegisteredVoters: c.totalRegisteredVoters || 0,
    reportingPercentage: c.reportingPercentage || 0,
    status: c.status || 'pending',
    winner: c.winner,
    candidates: (c.candidates || []).map((cand: any, idx: number) => ({
      id: `${c.id}-cand-${idx}`,
      name: cand.name || 'Unknown',
      nameNp: cand.nameNp || cand.name,
      party: cand.party || 'Independent',
      partySymbol: getPartySymbol(cand.party),
      votes: parseInt(cand.votes) || 0,
      isLeading: cand.isLeading || false,
    })),
  }));
};

export const getCurrentLiveData = (): Constituency[] => {
  return baseConstituencies;
};

export const getRealElectionData = (): Constituency[] => {
  return JSON.parse(JSON.stringify(REAL_ELECTION_DATA));
};

export { getPartyColor, getPartySymbol };
