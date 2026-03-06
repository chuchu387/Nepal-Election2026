# 🔍 Search Troubleshooting Guide

## ✅ **Search IS Working - Here's How to Verify**

### **Step 1: Open Browser Console**

1. Open http://localhost:8080
2. Press **F12** (or right-click → Inspect)
3. Go to **Console** tab

### **Step 2: Test Search**

1. Type `Jhapa` in search bar
2. Watch console logs:

```
[Search] Query: Jhapa
[Search] Total constituencies: 230
[Search] Filtered results: 6
```

### **Step 3: Check Results**

You should see:
- झापा-१ (Jhapa-1)
- झापा-२ (Jhapa-2)
- झापा-३ (Jhapa-3)
- झापा-४ (Jhapa-4)
- झापा-५ (Jhapa-5)
- झापा-६ (Jhapa-6)
- झापा-७ (Jhapa-7)

---

## 🐛 **If Search NOT Working:**

### **Check 1: Backend Running?**

```bash
curl http://localhost:3001/api/health
```

Should show:
```json
{
  "status": "ok",
  "totalConstituencies": 230
}
```

### **Check 2: Frontend Running?**

```bash
curl http://localhost:8080 | head -1
```

Should show:
```html
<!DOCTYPE html>
```

### **Check 3: Console Errors?**

Open browser console (F12) and look for:
- ❌ Red errors
- ❌ Failed fetches
- ❌ CORS errors

### **Check 4: Search Logs?**

Type in search and look for:
```
[Search] Query: ...
[Search] Total constituencies: 230
[Search] Filtered results: X
```

If you DON'T see these logs, search isn't triggering.

---

## 🔧 **Quick Fixes:**

### **Fix 1: Restart Backend**

```bash
pkill -f "node server.js"
cd /home/selroti/server
node server.js &
```

### **Fix 2: Restart Frontend**

```bash
pkill -f "python3 -m http.server"
cd /home/selroti/dist
python3 -m http.server 8080 &
```

### **Fix 3: Clear Browser Cache**

1. Press **Ctrl+Shift+Delete**
2. Clear cache and cookies
3. Reload page (Ctrl+F5)

### **Fix 4: Hard Reload**

1. Press **Ctrl+Shift+R** (hard reload)
2. Clear console
3. Try search again

---

## 📋 **Test Search Terms:**

Try these to verify search works:

| Search Term | Should Find |
|-------------|-------------|
| `Jhapa` | 7 constituencies |
| `Kathmandu` | 10 constituencies |
| `Chitwan` | 5 constituencies |
| `Rupandehi` | 9 constituencies |
| `झापा` | 7 constituencies (Nepali) |
| `काठमाडौं` | 10 constituencies (Nepali) |
| `Morang` | 7 constituencies |
| `Banke` | 4 constituencies |

---

## 🎯 **Expected Behavior:**

### **When You Type:**

1. **Start typing** → Search activates
2. **Results appear** → Cards show matching constituencies
3. **Click card** → Opens detailed view
4. **Clear search** → Returns to dashboard

### **Search Results Show:**

```
┌─────────────────────────────────┐
│ 🔍 Search Results: "Jhapa"      │
├─────────────────────────────────┤
│ झापा-१                    ✅   │
│ 📍 Jhapa, Koshi Province        │
│ Leading: बालेन्द्र शाह         │
│ 🗳️ 4,191 votes 📊 45% reporting│
│ 🔴 Live Updates                 │
└─────────────────────────────────┘
```

---

## ⚠️ **Common Issues:**

### **Issue 1: "No constituencies found"**

**Cause:** Backend not returning data
**Fix:** 
```bash
curl http://localhost:3001/api/election-results
# Should show 230 constituencies
```

### **Issue 2: Search bar not responding**

**Cause:** JavaScript error
**Fix:** Check console for errors, reload page

### **Issue 3: Old data showing**

**Cause:** Browser cache
**Fix:** Ctrl+Shift+R (hard reload)

### **Issue 4: Only 9 constituencies**

**Cause:** Frontend using old cached data
**Fix:** 
```bash
# Rebuild frontend
cd /home/selroti && npm run build
cp -r public/* dist/
# Restart
pkill -f "python3 -m http.server"
cd /home/selroti/dist && python3 -m http.server 8080 &
```

---

## 🧪 **Debug Commands:**

```bash
# Check backend data
curl -s http://localhost:3001/api/election-results | python3 -m json.tool | head -50

# Check backend health
curl http://localhost:3001/api/health | python3 -m json.tool

# Force refresh backend cache
curl http://localhost:3001/api/refresh

# Check frontend responding
curl http://localhost:8080 | head -5
```

---

## ✅ **Success Indicators:**

You'll know search is working when:

- ✅ Console shows `[Search] Total constituencies: 230`
- ✅ Console shows `[Search] Filtered results: X`
- ✅ Search results appear below search bar
- ✅ Can click on results to view details
- ✅ Search works for both English and Nepali

---

## 📞 **Still Not Working?**

1. **Check both servers running:**
   ```bash
   ps aux | grep -E "(node server|python3 -m http)" | grep -v grep
   ```

2. **Check ports listening:**
   ```bash
   netstat -tlnp | grep -E "(3001|8080)"
   ```

3. **Restart everything:**
   ```bash
   pkill -f "node server.js"
   pkill -f "python3 -m http.server"
   sleep 2
   cd /home/selroti/server && node server.js &
   cd /home/selroti/dist && python3 -m http.server 8080 &
   ```

4. **Clear browser data:**
   - Clear cache (Ctrl+Shift+Delete)
   - Close browser
   - Reopen
   - Go to http://localhost:8080

---

**Last Updated:** March 6, 2026
**Version:** 1.2.0
