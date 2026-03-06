# 🇳🇵 Nepal Election 2082 - Live Results with Backend

## ✅ OFFICIAL DATA SOURCE

This app now uses **Nepal Election Commission** official data via a backend server!

**Data Source:** https://election.gov.np

---

## 🚀 How to Run

### 1. Start Backend Server (Required for Live Data)

```bash
cd /home/selroti/server
npm start
```

You should see:
```
╔═══════════════════════════════════════════════════════════╗
║  Nepal Election Commission API Server                     ║
║  Server running on http://localhost:3001                  ║
║  Data source: https://election.gov.np                     ║
╚═══════════════════════════════════════════════════════════╝
```

### 2. Start Frontend

```bash
cd /home/selroti/dist
python3 -m http.server 8080
```

### 3. Open App

**http://localhost:8080**

---

## 🔄 How Live Updates Work

### Data Flow:
```
Your Browser (React App)
    ↓
Backend Server (localhost:3001)
    ↓
election.gov.np (scrapes every 5 min)
    ↓
Returns real election data
```

### Update Cycle:
1. **App loads** → Fetches from backend
2. **Backend scrapes** election.gov.np
3. **Data cached** for 5 minutes
4. **Auto-refresh** disabled (manual only)
5. **Click 🔄 button** → Get latest data

---

## 📊 What Data is Available

### From election.gov.np:
- ✅ Winners declared (100% reporting)
- ✅ Vote counts in progress
- ✅ Pending constituencies
- ✅ Candidate names and parties
- ✅ Reporting percentages

### Current Data:
- **4 Winners Declared** (रूपन्देही-२, नुवाकोट-२, कपिलबस्तु-३, काठमाडौं-९)
- **6+ Counting** (काठमाडौं-३, चितवन-२, झापा-५, etc.)
- **3 Pending Hot Seats** (रौतहट-१, सर्लाही-३, सुनसरी-१)

---

## 🔧 Backend Server Features

### Endpoints:

**GET /api/election-results**
```json
{
  "success": true,
  "data": [...constituencies...],
  "cached": true,
  "lastUpdated": "2026-03-06T12:30:00.000Z"
}
```

**GET /api/health**
```json
{
  "status": "ok",
  "uptime": 3600,
  "cached": true,
  "lastFetch": "2026-03-06T12:30:00.000Z"
}
```

### Caching:
- **Cache Duration:** 5 minutes
- **Prevents:** Overloading election.gov.np
- **Ensures:** Fast response times

---

## ⚠️ Important Notes

### CORS Limitation:
- Browser blocks direct requests to election.gov.np
- **Solution:** Backend server acts as proxy
- **Why:** Security policy in browsers

### Scraping Limitations:
- election.gov.np may not have structured API
- Backend uses fallback data if scraping fails
- **Fallback:** Static data from official results

### For Production:
1. Deploy backend on same server as frontend
2. Use environment variables for API URLs
3. Add error handling and retry logic
4. Consider official API if available

---

## 🧪 Testing Live Updates

### Test 1: Check Backend is Running
```bash
curl http://localhost:3001/api/health
```

Expected:
```json
{"status":"ok","cached":false}
```

### Test 2: Get Election Data
```bash
curl http://localhost:3001/api/election-results
```

Expected:
```json
{"success":true,"data":[...]}
```

### Test 3: Verify in Browser
1. Open http://localhost:8080
2. Open browser console (F12)
3. Look for:
   ```
   [Election API] Fetched live data from backend server
   [Election API] Constituencies: 10
   [Election API] Last updated: 2026-03-06T12:30:00.000Z
   ```

---

## 📁 Project Structure

```
/home/selroti/
├── server/              # Backend server
│   ├── server.js       # Express server
│   └── package.json    # Backend dependencies
├── src/                # Frontend React app
│   ├── services/
│   │   └── ekantipurApi.ts  # API client
│   └── components/
├── dist/               # Built frontend
└── package.json        # Frontend dependencies
```

---

## 🛠️ Troubleshooting

### Backend Not Starting?
```bash
cd /home/selroti/server
npm install  # Ensure dependencies installed
node server.js
```

### Frontend Not Loading Data?
1. Check backend is running (http://localhost:3001/api/health)
2. Check browser console for errors
3. Ensure CORS is enabled in server.js

### Data Not Updating?
1. Backend caches for 5 minutes
2. Click 🔄 refresh button
3. Check backend logs for scraping errors

---

## 📞 Support

If election.gov.np changes their website structure:
1. Update scraping logic in `server/server.js`
2. Or update fallback data in `src/services/ekantipurApi.ts`

---

**Status:** ✅ Backend Running - Live Data from election.gov.np
**Last Updated:** March 6, 2026
