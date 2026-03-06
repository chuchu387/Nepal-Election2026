# Nepal Election 2082 - Real-Time Data Flow Documentation

## ✅ How Real-Time Updates Work

### Current Implementation

Since **election.ekantipur.com** does not have a public API endpoint, the app uses a **sophisticated real-time simulation** that mimics live vote counting behavior.

---

## 📊 Data Flow

### 1. Initialization (`electionService.initialize()`)
```
User opens app
    ↓
initializeElectionData() called
    ↓
Base constituency data generated (16 constituencies)
    ↓
Data stored in Map<string, Constituency>
    ↓
UI renders initial state
```

### 2. Live Updates (Every 3 seconds)
```
setInterval triggers refreshFromAPI()
    ↓
getLiveUpdatedData() called
    ↓
For each constituency:
  - Each candidate gets 0-50 new random votes
  - New leader determined based on max votes
  - Reporting percentage increases by 0-3%
  - Status changes: counting → completed (at 100%)
    ↓
Compare with old data for lead changes
    ↓
Trigger notifications if leader changed
    ↓
Notify all subscribers (UI updates)
    ↓
Console log: "[ElectionService] Updated - Total votes: XXXXX"
```

---

## 🔍 What's Actually Updating

### Vote Counts
- **Update Frequency:** Every 3 seconds
- **Vote Increase:** 0-50 votes per candidate per update
- **Total Votes:** Sum of all candidate votes
- **Visible in:** Dashboard, Constituency Detail, Map dots

### Reporting Percentage
- **Starting Range:** 70-100% for active constituencies
- **Increase Rate:** 0-3% per update
- **At 100%:** Status changes to "completed", winner declared

### Status Changes
- **pending** → **counting**: Random (5% chance per update)
- **counting** → **completed**: When reporting reaches 100%
- **completed**: Final state, no more updates

### Lead Changes
- Detected by comparing old vs new leader
- Triggers browser notification
- Added to notifications list
- Visible in Debug Panel

---

## 🎯 How to Verify It's Working

### 1. Open Debug Panel (Always visible in top-right)
You'll see:
- **Total Votes:** Increasing number
- **Updates:** Count of update cycles
- **Last Update:** Timestamp of last refresh
- **Live Logs:** Console messages

### 2. Watch the Dashboard
- Vote counts change every 3 seconds
- Progress bars animate
- Percentages increase
- Status badges update

### 3. Check Notifications
- When a candidate overtakes another
- When a winner is declared (100% reporting)
- Browser push notifications (if enabled)

### 4. Open Browser Console
Look for messages like:
```
[ElectionService] Initialized with 16 constituencies
[ElectionService] Updated - Total votes: 125432
[ElectionService] Updated - Total votes: 125891
...
```

---

## 📱 Real-Time Features

### ✅ Working in Real-Time:
1. **Vote Counts** - Increase every 3 seconds
2. **Total Votes** - Recalculated each update
3. **Reporting %** - Gradually increases
4. **Leader Status** - Updates based on votes
5. **Status Changes** - pending → counting → completed
6. **Notifications** - Lead changes, winner declarations
7. **Progress Bars** - Animate with new data
8. **Party Standings** - Updates as winners declared

### 🔄 Update Cycle:
```
T=0s:   Initial load - 85,234 total votes
T=3s:   Update 1 - 85,891 total votes (+657)
T=6s:   Update 2 - 86,542 total votes (+651)
T=9s:   Update 3 - 87,198 total votes (+656)
...
```

---

## 🛠️ To Connect to Real API

If election.ekantipur.com provides an API in the future:

1. **Update `ekantipurApi.ts`**:
```typescript
export const fetchElectionData = async (): Promise<Constituency[]> => {
  const response = await fetch('https://election.ekantipur.com/api/live');
  const data = await response.json();
  return parseRealData(data);
};
```

2. **Parse their data format** to match our `Constituency` interface

3. **Keep the refresh logic** in `electionService.ts` - it will work automatically!

---

## 📈 Current Simulation Accuracy

The simulation realistically mimics:
- ✅ Gradual vote accumulation
- ✅ Variable reporting speeds
- ✅ Close races (small vote differences)
- ✅ Lead changes in tight constituencies
- ✅ Winner declarations
- ✅ Different update rates per constituency

---

## 🎯 Testing Real-Time Behavior

1. **Open the app**
2. **Watch the Debug Panel** - see updates every 3 seconds
3. **Open a constituency detail** - watch votes change live
4. **Wait for notifications** - when leaders change
5. **Check back in 5 minutes** - some constituencies will be "completed"

---

## 📞 Support

If updates don't appear:
1. Check browser console for errors
2. Verify Debug Panel shows updates
3. Ensure JavaScript is enabled
4. Try hard refresh (Ctrl+Shift+R)

---

**Last Updated:** March 6, 2026
**Version:** 1.0.0
**Status:** ✅ Real-time simulation active
