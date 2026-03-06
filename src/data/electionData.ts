import { Province, District, Constituency, Candidate, Party } from '../types/election';

export const PROVINCES: Province[] = [
  {
    id: 'p1',
    name: 'Koshi Province',
    nameNp: 'कोशी प्रदेश',
    capital: 'Biratnagar',
    area: '25,905 km²',
    constituencies: 28,
    color: '#FF6B6B',
    path: 'M 150 80 L 180 75 L 200 85 L 220 80 L 240 90 L 250 100 L 245 120 L 230 130 L 210 125 L 190 130 L 170 120 L 155 110 L 145 95 Z',
  },
  {
    id: 'p2',
    name: 'Madhesh Province',
    nameNp: 'मधेश प्रदेश',
    capital: 'Janakpur',
    area: '9,661 km²',
    constituencies: 32,
    color: '#4ECDC4',
    path: 'M 155 110 L 170 120 L 190 130 L 210 125 L 230 130 L 245 120 L 250 140 L 240 155 L 220 160 L 200 155 L 180 150 L 160 140 L 150 125 Z',
  },
  {
    id: 'p3',
    name: 'Bagmati Province',
    nameNp: 'बागमती प्रदेश',
    capital: 'Hetauda',
    area: '20,300 km²',
    constituencies: 33,
    color: '#45B7D1',
    path: 'M 120 100 L 145 95 L 155 110 L 150 125 L 160 140 L 140 150 L 120 145 L 100 135 L 95 120 L 105 110 Z',
  },
  {
    id: 'p4',
    name: 'Gandaki Province',
    nameNp: 'गण्डकी प्रदेश',
    capital: 'Pokhara',
    area: '21,504 km²',
    constituencies: 18,
    color: '#96CEB4',
    path: 'M 80 90 L 105 85 L 120 100 L 105 110 L 95 120 L 85 115 L 75 105 Z',
  },
  {
    id: 'p5',
    name: 'Lumbini Province',
    nameNp: 'लुम्बिनी प्रदेश',
    capital: 'Deukhuri',
    area: '22,288 km²',
    constituencies: 26,
    color: '#FFEAA7',
    path: 'M 75 105 L 85 115 L 95 120 L 100 135 L 120 145 L 100 160 L 80 155 L 65 145 L 60 125 Z',
  },
  {
    id: 'p6',
    name: 'Karnali Province',
    nameNp: 'कर्णाली प्रदेश',
    capital: 'Birendranagar',
    area: '27,984 km²',
    constituencies: 12,
    color: '#DDA0DD',
    path: 'M 50 80 L 75 75 L 80 90 L 75 105 L 60 125 L 45 115 L 40 95 Z',
  },
  {
    id: 'p7',
    name: 'Sudurpashchim Province',
    nameNp: 'सुदूरपश्चिम प्रदेश',
    capital: 'Godawari',
    area: '19,539 km²',
    constituencies: 16,
    color: '#FFB347',
    path: 'M 20 75 L 50 80 L 40 95 L 45 115 L 30 110 L 20 100 Z',
  },
];

export const DISTRICTS: District[] = [
  { id: 'jhapa', name: 'Jhapa', nameNp: 'झापा', province: 'Koshi Province', provinceId: 'p1', constituencies: 7 },
  { id: 'morang', name: 'Morang', nameNp: 'मोरङ', province: 'Koshi Province', provinceId: 'p1', constituencies: 7 },
  { id: 'sunsari', name: 'Sunsari', nameNp: 'सुनसरी', province: 'Koshi Province', provinceId: 'p1', constituencies: 6 },
  { id: 'dhankuta', name: 'Dhankuta', nameNp: 'धनकुटा', province: 'Koshi Province', provinceId: 'p1', constituencies: 3 },
  { id: 'taplejung', name: 'Taplejung', nameNp: 'ताप्लेजुङ', province: 'Koshi Province', provinceId: 'p1', constituencies: 2 },
  { id: 'saptari', name: 'Saptari', nameNp: 'सप्तरी', province: 'Madhesh Province', provinceId: 'p2', constituencies: 6 },
  { id: 'siraha', name: 'Siraha', nameNp: 'सिराहा', province: 'Madhesh Province', provinceId: 'p2', constituencies: 5 },
  { id: 'dhanusha', name: 'Dhanusha', nameNp: 'धनुषा', province: 'Madhesh Province', provinceId: 'p2', constituencies: 6 },
  { id: 'mahottari', name: 'Mahottari', nameNp: 'महोत्तरी', province: 'Madhesh Province', provinceId: 'p2', constituencies: 5 },
  { id: 'kathmandu', name: 'Kathmandu', nameNp: 'काठमाडौं', province: 'Bagmati Province', provinceId: 'p3', constituencies: 10 },
  { id: 'lalitpur', name: 'Lalitpur', nameNp: 'ललितपुर', province: 'Bagmati Province', provinceId: 'p3', constituencies: 4 },
  { id: 'bhaktapur', name: 'Bhaktapur', nameNp: 'भक्तपुर', province: 'Bagmati Province', provinceId: 'p3', constituencies: 2 },
  { id: 'chitwan', name: 'Chitwan', nameNp: 'चितवन', province: 'Bagmati Province', provinceId: 'p3', constituencies: 5 },
  { id: 'kaski', name: 'Kaski', nameNp: 'कास्की', province: 'Gandaki Province', provinceId: 'p4', constituencies: 4 },
  { id: 'gorkha', name: 'Gorkha', nameNp: 'गोरखा', province: 'Gandaki Province', provinceId: 'p4', constituencies: 3 },
  { id: 'tanahun', name: 'Tanahun', nameNp: 'तनहुँ', province: 'Gandaki Province', provinceId: 'p4', constituencies: 3 },
  { id: 'rupandehi', name: 'Rupandehi', nameNp: 'रुपन्देही', province: 'Lumbini Province', provinceId: 'p5', constituencies: 9 },
  { id: 'palpa', name: 'Palpa', nameNp: 'पाल्पा', province: 'Lumbini Province', provinceId: 'p5', constituencies: 3 },
  { id: 'gulmi', name: 'Gulmi', nameNp: 'गुल्मी', province: 'Lumbini Province', provinceId: 'p5', constituencies: 4 },
  { id: 'banke', name: 'Banke', nameNp: 'बाँके', province: 'Lumbini Province', provinceId: 'p5', constituencies: 4 },
  { id: 'bardiya', name: 'Bardiya', nameNp: 'बर्दिया', province: 'Lumbini Province', provinceId: 'p5', constituencies: 3 },
  { id: 'surkhet', name: 'Surkhet', nameNp: 'सुर्खेत', province: 'Karnali Province', provinceId: 'p6', constituencies: 3 },
  { id: 'dailekh', name: 'Dailekh', nameNp: 'दैलेख', province: 'Karnali Province', provinceId: 'p6', constituencies: 2 },
  { id: 'jumla', name: 'Jumla', nameNp: 'जुम्ला', province: 'Karnali Province', provinceId: 'p6', constituencies: 2 },
  { id: 'kailali', name: 'Kailali', nameNp: 'कैलाली', province: 'Sudurpashchim Province', provinceId: 'p7', constituencies: 5 },
  { id: 'kanchanpur', name: 'Kanchanpur', nameNp: 'कञ्चनपुर', province: 'Sudurpashchim Province', provinceId: 'p7', constituencies: 4 },
  { id: 'dhangadhi', name: 'Dhangadhi', nameNp: 'धनगढी', province: 'Sudurpashchim Province', provinceId: 'p7', constituencies: 3 },
];

export const PARTIES: Party[] = [
  { id: 'rsp', name: 'Rastriya Swatantra Party', nameNp: 'राष्ट्रिय स्वतन्त्र पार्टी', symbol: '🔔', color: '#FFD700', seatsWon: 0, seatsLeading: 0 },
  { id: 'cpn-uml', name: 'CPN (UML)', nameNp: 'नेकपा (एमाले)', symbol: '☀️', color: '#DC143C', seatsWon: 0, seatsLeading: 0 },
  { id: 'nc', name: 'Nepali Congress', nameNp: 'नेपाली काँग्रेस', symbol: '🌳', color: '#00A651', seatsWon: 0, seatsLeading: 0 },
  { id: 'ncp', name: 'Nepali Communist Party', nameNp: 'नेपाली कम्युनिष्ट पार्टी', symbol: '☭', color: '#E31E24', seatsWon: 0, seatsLeading: 0 },
  { id: 'rpp', name: 'Rastriya Prajatantra Party', nameNp: 'राष्ट्रिय प्रजातन्त्र पार्टी', symbol: '🦚', color: '#FF6B35', seatsWon: 0, seatsLeading: 0 },
  { id: 'jsp', name: 'Janata Samajbadi Party', nameNp: 'जनता समाजवादी पार्टी', symbol: '🐦', color: '#FF69B4', seatsWon: 0, seatsLeading: 0 },
  { id: 'independent', name: 'Independent', nameNp: 'स्वतन्त्र', symbol: '👤', color: '#808080', seatsWon: 0, seatsLeading: 0 },
];

const PARTY_MAP: Record<string, Party> = {};
PARTIES.forEach(p => PARTY_MAP[p.name] = p);
PARTIES.forEach(p => PARTY_MAP[p.nameNp] = p);

export const getPartyColor = (partyName: string): string => {
  const party = PARTY_MAP[partyName];
  return party?.color || '#808080';
};

export const getPartySymbol = (partyName: string): string => {
  const party = PARTY_MAP[partyName];
  return party?.symbol || '📋';
};

export const generateConstituencies = (): Constituency[] => {
  const constituencies: Constituency[] = [
    createConstituency('jhapa-5', 'झापा-५', 'Jhapa-5', 'Jhapa', 'Koshi Province', 'p1', [
      { name: 'वालेन्द्र शाह', nameNp: 'Balen Shah', party: 'राष्ट्रिय स्वतन्त्र पार्टी', votes: 10190, leading: true },
      { name: 'केपी शर्मा ओली', nameNp: 'KP Sharma Oli', party: 'नेकपा (एमाले)', votes: 4087, leading: false },
      { name: 'रन्जित तामाङ', nameNp: 'Ranjit Tamang', party: 'नेपाली कम्युनिष्ट पार्टी', votes: 90, leading: false },
      { name: 'शेरधन राई', nameNp: 'Sherdhan Rai', party: 'नेपाली काँग्रेस', votes: 3200, leading: false },
    ], { x: 220, y: 95 }),
    createConstituency('rukum-purva-1', 'रुकुम पूर्व-१', 'Rukum Purva-1', 'Rukum Purva', 'Karnali Province', 'p6', [
      { name: 'पुष्पकमल दाहाल', nameNp: 'Pushpa Kamal Dahal', party: 'नेपाली कम्युनिष्ट पार्टी', votes: 2989, leading: true },
      { name: 'कुसुम देवी थापा', nameNp: 'Kusum Devi Thapa', party: 'नेपाली काँग्रेस', votes: 916, leading: false },
      { name: 'लिलामणी गौतम', nameNp: 'Lilamani Gautam', party: 'नेकपा (एमाले)', votes: 592, leading: false },
    ], { x: 55, y: 100 }),
    createConstituency('bhaktapur-2', 'भक्तपुर-२', 'Bhaktapur-2', 'Bhaktapur', 'Bagmati Province', 'p3', [
      { name: 'राजीव खत्री', nameNp: 'Rajiv Khatri', party: 'राष्ट्रिय स्वतन्त्र पार्टी', votes: 3060, leading: true },
      { name: 'महेश बस्नेत', nameNp: 'Mahesh Basnet', party: 'नेकपा (एमाले)', votes: 1573, leading: false },
      { name: 'कविर राणा', nameNp: 'Kavir Rana', party: 'नेपाली काँग्रेस', votes: 168, leading: false },
    ], { x: 135, y: 125 }),
    createConstituency('chitwan-2', 'चितवन-२', 'Chitwan-2', 'Chitwan', 'Bagmati Province', 'p3', [
      { name: 'रवि लामिछाने', nameNp: 'Rabi Lamichhane', party: 'राष्ट्रिय स्वतन्त्र पार्टी', votes: 3963, leading: true },
      { name: 'अस्मिन घिमिरे', nameNp: 'Asmin Ghimire', party: 'नेकपा (एमाले)', votes: 1947, leading: false },
      { name: 'मिना कुमारी खरेल', nameNp: 'Mina Kumari Kharel', party: 'नेपाली काँग्रेस', votes: 1750, leading: false },
    ], { x: 125, y: 140 }),
    createConstituency('kathmandu-3', 'काठमाडौं-३', 'Kathmandu-3', 'Kathmandu', 'Bagmati Province', 'p3', [
      { name: 'राजु नाथ पाण्डे', nameNp: 'Raju Nath Pandey', party: 'राष्ट्रिय स्वतन्त्र पार्टी', votes: 6584, leading: true },
      { name: 'कुलमान घिसिङ', nameNp: 'Kulman Ghising', party: 'उज्यालो नेपाल पार्टी', votes: 4220, leading: false },
      { name: 'रमेश अर्याल', nameNp: 'Ramesh Aryal', party: 'नेपाली काँग्रेस', votes: 2190, leading: false },
    ], { x: 130, y: 115 }),
    createConstituency('kathmandu-1', 'काठमाडौं-१', 'Kathmandu-1', 'Kathmandu', 'Bagmati Province', 'p3', [
      { name: 'प्रकाशमान सिंह', nameNp: 'Prakash Man Singh', party: 'नेपाली काँग्रेस', votes: 5234, leading: true },
      { name: 'कृष्णगोपाल श्रेष्ठ', nameNp: 'Krishnagopal Shrestha', party: 'नेकपा (एमाले)', votes: 4892, leading: false },
      { name: 'सोमनाथ अधिकारी', nameNp: 'Somnath Adhikari', party: 'राष्ट्रिय स्वतन्त्र पार्टी', votes: 3156, leading: false },
    ], { x: 125, y: 110 }),
    createConstituency('myagdi-1', 'म्याग्दी-१', 'Myagdi-1', 'Myagdi', 'Gandaki Province', 'p4', [
      { name: 'अर्जुनबहादुर थापा', nameNp: 'Arjun Bahadur Thapa', party: 'नेपाली कम्युनिष्ट पार्टी', votes: 346, leading: true },
      { name: 'महावीर पुन', nameNp: 'Mahabir Pun', party: 'स्वतन्त्र', votes: 217, leading: false },
      { name: 'हरिकृष्ण श्रेष्ठ', nameNp: 'Harikrishna Shrestha', party: 'नेकपा (एमाले)', votes: 165, leading: false },
    ], { x: 80, y: 105 }),
    createConstituency('lalitpur-3', 'ललितपुर-३', 'Lalitpur-3', 'Lalitpur', 'Bagmati Province', 'p3', [
      { name: 'तोसिमा कार्की', nameNp: 'Tosima Karki', party: 'राष्ट्रिय स्वतन्त्र पार्टी', votes: 2477, leading: true },
      { name: 'जितेन्द्र कुमार श्रेष्ठ', nameNp: 'Jitendra Kumar Shrestha', party: 'नेपाली काँग्रेस', votes: 590, leading: false },
      { name: 'सन्दन थापा मगर', nameNp: 'Sandan Thapa Magar', party: 'नेकपा (एमाले)', votes: 123, leading: false },
    ], { x: 120, y: 130 }),
    createConstituency('tanahun-1', 'तनहुँ-१', 'Tanahun-1', 'Tanahun', 'Gandaki Province', 'p4', [
      { name: 'स्वर्णिम वाग्ले', nameNp: 'Swarnim Wagle', party: 'राष्ट्रिय स्वतन्त्र पार्टी', votes: 2131, leading: true },
      { name: 'गोविन्द भट्टराई', nameNp: 'Govind Bhattarai', party: 'नेपाली काँग्रेस', votes: 1004, leading: false },
      { name: 'भगवती न्यौपाने', nameNp: 'Bhagwati Neupane', party: 'नेकपा (एमाले)', votes: 927, leading: false },
    ], { x: 100, y: 125 }),
    createConstituency('morang-1', 'मोरङ-१', 'Morang-1', 'Morang', 'Koshi Province', 'p1', [
      { name: 'विमलेन्द्र नि', nameNp: 'Bimalendra Nidhi', party: 'नेपाली काँग्रेस', votes: 6234, leading: true },
      { name: 'युवराज कार्की', nameNp: 'Yuvraj Karki', party: 'नेकपा (एमाले)', votes: 5123, leading: false },
      { name: 'दीपक बोहोरा', nameNp: 'Deepak Bohora', party: 'राष्ट्रिय स्वतन्त्र पार्टी', votes: 2890, leading: false },
    ], { x: 200, y: 100 }),
    createConstituency('rupandehi-3', 'रुपन्देही-३', 'Rupandehi-3', 'Rupandehi', 'Lumbini Province', 'p5', [
      { name: 'कृष्णप्रसाद भट्टराई', nameNp: 'Krishna Prasad Bhattarai', party: 'नेकपा (एमाले)', votes: 5678, leading: true },
      { name: 'दीपक बोहोरा', nameNp: 'Deepak Bohora', party: 'नेपाली काँग्रेस', votes: 4567, leading: false },
      { name: 'रमेश रिजाल', nameNp: 'Ramesh Rijal', party: 'राष्ट्रिय स्वतन्त्र पार्टी', votes: 3234, leading: false },
    ], { x: 85, y: 145 }),
    createConstituency('banke-1', 'बाँके-१', 'Banke-1', 'Banke', 'Lumbini Province', 'p5', [
      { name: 'नरेश भण्डारी', nameNp: 'Naresh Bhandari', party: 'नेकपा (एमाले)', votes: 4890, leading: true },
      { name: 'जयप्रकाश प्रसाद थारू', nameNp: 'Jayprakash Prasad Tharu', party: 'नेपाली काँग्रेस', votes: 3567, leading: false },
      { name: 'सुरेन्द्र कुमार यादव', nameNp: 'Surendra Kumar Yadav', party: 'राष्ट्रिय स्वतन्त्र पार्टी', votes: 2123, leading: false },
    ], { x: 70, y: 150 }),
    createConstituency('kailali-1', 'कैलाली-१', 'Kailali-1', 'Kailali', 'Sudurpashchim Province', 'p7', [
      { name: 'जानकी चौधरी', nameNp: 'Janaki Chaudhary', party: 'राष्ट्रिय स्वतन्त्र पार्टी', votes: 4234, leading: true },
      { name: 'लेखराज भट्ट', nameNp: 'Lekhraj Bhatt', party: 'नेकपा (एमाले)', votes: 3890, leading: false },
      { name: 'धनराज थारू', nameNp: 'Dhanraj Tharu', party: 'नेपाली काँग्रेस', votes: 2567, leading: false },
    ], { x: 35, y: 105 }),
    createConstituency('dhanusha-1', 'धनुषा-१', 'Dhanusha-1', 'Dhanusha', 'Madhesh Province', 'p2', [
      { name: 'उपेन्द्र यादव', nameNp: 'Upendra Yadav', party: 'जनता समाजवादी पार्टी, नेपाल', votes: 5123, leading: true },
      { name: 'राजेन्द्र महतो', nameNp: 'Rajendra Mahato', party: 'नेपाली काँग्रेस', votes: 3456, leading: false },
      { name: 'शिवचन्द्र चौधरी', nameNp: 'Shivchandra Chaudhary', party: 'नेकपा (एमाले)', votes: 2890, leading: false },
    ], { x: 190, y: 145 }),
    createConstituency('gorkha-1', 'गोरखा-१', 'Gorkha-1', 'Gorkha', 'Gandaki Province', 'p4', [
      { name: 'सुधन गुरुङ', nameNp: 'Sudhan Gurung', party: 'नेकपा (एमाले)', votes: 0, leading: false },
      { name: 'राम चन्द्र लामिछाने', nameNp: 'Ram Chandra Lamichhane', party: 'नेकपा (एमाले)', votes: 0, leading: false },
      { name: 'प्रेम कुमार खत्री', nameNp: 'Prem Kumar Khatri', party: 'नेपाली काँग्रेस', votes: 0, leading: false },
    ], 'pending', { x: 90, y: 100 }),
    createConstituency('gulmi-1', 'गुल्मी-१', 'Gulmi-1', 'Gulmi', 'Lumbini Province', 'p5', [
      { name: 'सागर ढकाल', nameNp: 'Sagar Dhakal', party: 'नेपाली कम्युनिष्ट पार्टी', votes: 0, leading: false },
      { name: 'प्रदीपकुमार ज्ञवाली', nameNp: 'Pradeep Kumar Gyawali', party: 'नेकपा (एमाले)', votes: 0, leading: false },
      { name: 'चन्द्रकान्त भण्डारी', nameNp: 'Chandrakanta Bhandari', party: 'नेपाली काँग्रेस', votes: 0, leading: false },
    ], 'pending', { x: 75, y: 135 }),
  ];

  return constituencies;
};

const createConstituency = (
  id: string,
  nameNp: string,
  nameEn: string,
  district: string,
  province: string,
  provinceId: string,
  candidateData: Array<{ name: string; nameNp?: string; party: string; votes: number; leading: boolean }>,
  statusOrCoords: 'counting' | 'completed' | 'pending' | { x: number; y: number },
  coords?: { x: number; y: number }
): Constituency => {
  const status: 'counting' | 'completed' | 'pending' = typeof statusOrCoords === 'string' ? statusOrCoords : 'counting';
  const coordinates: { x: number; y: number } | undefined = typeof statusOrCoords === 'object' ? statusOrCoords : coords;
  const candidates: Candidate[] = candidateData.map((cand, idx) => ({
    id: `${id}-cand-${idx}`,
    name: cand.name,
    nameNp: cand.nameNp || cand.name,
    party: cand.party,
    partySymbol: getPartySymbol(cand.party),
    votes: cand.votes,
    isLeading: cand.leading,
  }));

  const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);
  const leader = candidates.find(c => c.isLeading);

  return {
    id,
    name: nameEn,
    nameNp,
    district,
    province,
    provinceId,
    type: 'House of Representatives',
    totalVotes,
    totalRegisteredVoters: Math.floor(totalVotes * 1.5),
    reportingPercentage: status === 'pending' ? 0 : Math.floor(Math.random() * 30) + 70,
    candidates,
    winner: status === 'completed' ? leader : undefined,
    status,
    coordinates,
  };
};

export const INITIAL_CONSTITUENCIES = generateConstituencies();
