# 🚀 AI Pair Coder - Quick Start Card

## ⚡ 30-Second Setup

```bash
# 1. Get API Key (2 min)
# Go to: https://platform.openai.com/api-keys
# Click: "Create new secret key"
# Copy your key

# 2. Add to .env (30 sec)
# Edit: apps/express-server/.env
# Replace: sk-your-openai-api-key-here
# With: Your actual key from step 1

# 3. Start Everything (10 sec)
npm run dev

# 4. Open Browser
# http://localhost:5173
# Click "AI Coder" button
# Start using!
```

---

## 📁 Files Created/Modified

### ✅ Created (7 files):
1. `apps/express-server/src/services/aiService.ts` - AI Logic
2. `apps/frontend/src/components/AIPairCoder.tsx` - UI Panel
3. `apps/frontend/src/hooks/useAIService.ts` - API Hook
4. `apps/express-server/.env` - Config (NEEDS YOUR API KEY!)
5. `apps/express-server/.env.example` - Config Template
6. `AI_PAIR_CODER_README.md` - Full Documentation
7. `COMPLETE_SETUP_GUIDE.md` - Detailed Guide

### ✏️ Modified (2 files):
1. `apps/express-server/src/index.ts` - Added 6 AI routes
2. `apps/frontend/src/pages/CodeEditor.tsx` - Added AI button

---

## 🎯 Critical Step: Get Your API Key

### Step 1: Create Account (if needed)
- Visit: https://platform.openai.com
- Sign up or login

### Step 2: Generate API Key
- Go to: https://platform.openai.com/api-keys
- Click: "Create new secret key"
- Named: "AI Pair Coder" (or any name)
- Copy immediately (won't show again!)

### Step 3: Add to .env
```bash
# File: apps/express-server/.env
# Find this line:
OPENAI_API_KEY=sk-your-openai-api-key-here

# Replace with your key:
OPENAI_API_KEY=sk-proj-abc123...yourkeeyhere...
```

### Step 4: Verify in Dashboard
- OpenAI Dashboard: https://platform.openai.com/account/billing/overview
- Check you have credits available
- Set spending limit for safety

---

## 🏃 Running the Project

### Method 1: Run Everything (Recommended)
```bash
cd "d:\TCE MATERIALS\SEM 6\project2\Real-Time-Collaborative-Code-Editor"
npm run dev
```

### Method 2: Run Separately
```bash
# Terminal 1 - Backend
cd apps/express-server
npm run dev

# Terminal 2 - Frontend  
cd apps/frontend
npm run dev
```

### Method 3: Docker (if configured)
```bash
docker-compose up
```

---

## 🧪 Test Checklist

- [ ] Backend starts: `listening on port 3000`
- [ ] Frontend loads: http://localhost:5173
- [ ] Can join/create code room (existing feature)
- [ ] Purple "AI Coder" button visible in toolbar
- [ ] Click button → Panel opens from right side
- [ ] Can type in Chat tab
- [ ] Other tabs: Suggest, Explain, Bugs, Review
- [ ] Chat messages display correctly
- [ ] Loading spinner appears during API call
- [ ] AI responses appear in chat
- [ ] No errors in browser console (F12)
- [ ] No CORS errors in network tab

---

## 🎨 UI Features

### Toolbar Button
```
[Logo]  [AI Coder]  [Submit Code]  [Language ▼]
         ↓
         Opens AI Panel (slide from right)
```

### AI Panel Tabs
```
[💬 Chat]  [💡 Suggest]  [📖 Explain]  [🐛 Bugs]  [⭐ Review]
     ↓
   Chat interface with input box & send button
```

### Chat Examples
```
Chat:    "How do I write a loop?"
Suggest: Auto-analyzes your code for suggestions
Explain: Explains your current code
Bugs:    Finds potential issues
Review:  Full code review & improvements
```

---

## 🔧 Configuration

### AI Model Settings
```typescript
// File: apps/express-server/src/services/aiService.ts

// Change model (line ~20):
model: "gpt-3.5-turbo"  // ← Change to "gpt-4" for better results

// Adjust temperature (line ~25):
temperature: 0.7  // 0=precise, 1=creative (0-2 range)

// Max tokens (line ~26):
max_tokens: 500  // Increase for longer responses
```

### Server Port
```env
# File: apps/express-server/.env
PORT=3000  # Change if port is in use
```

---

## 🐛 Common Issues & Fixes

| Issue | Cause | Fix |
|-------|-------|-----|
| "Error getting suggestion" | No API key | Add key to .env |
| Button not visible | Cache issue | Ctrl+Shift+Delete to clear cache |
| CORS error | Server not running | Run `npm run dev` |
| "Rate limit exceeded" | Too many requests | Wait or upgrade account |
| Slow responses | Network lag | Check internet, try again |
| "Invalid API key" | Wrong key | Regenerate at platform.openai.com |

---

## 📊 API Endpoints

All endpoints at: `http://localhost:3000`

```javascript
// Suggestion
POST /ai/suggestion
{ "code": "...", "language": "javascript" }

// Explain
POST /ai/explain
{ "code": "...", "language": "javascript" }

// Find Bugs
POST /ai/bugs
{ "code": "...", "language": "javascript" }

// Code Review
POST /ai/review
{ "code": "...", "language": "javascript" }

// Completion
POST /ai/complete
{ "code": "...", "language": "javascript" }

// Ask Question
POST /ai/ask
{ "question": "...", "code": "..." (optional) }
```

---

## 💾 File Locations Quick Reference

```
Project Root
├── .env setup? → apps/express-server/.env
├── Backend code? → apps/express-server/src/
├── Frontend code? → apps/frontend/src/
├── AI service? → apps/express-server/src/services/aiService.ts
├── AI component? → apps/frontend/src/components/AIPairCoder.tsx
├── API hook? → apps/frontend/src/hooks/useAIService.ts
└── Documentation? → AI_PAIR_CODER_README.md
```

---

## 🎓 Features Included

### For Users
- 💬 Chat with AI about code
- 💡 Get smart suggestions
- 📖 Understand your code
- 🐛 Find bugs automatically
- ⭐ Get code reviews

### For Developers
- 🔒 Secure API key handling
- 🎯 Type-safe TypeScript
- 🔄 Real-time collaborative support
- ⚡ Async error handling
- 📱 Mobile responsive UI

### Supported Languages
JavaScript • Python • C++ • Java • Rust • Go

---

## 🚨 Important Notes

⚠️ **API Key Security:**
- Never commit `.env` to Git
- Never share your API key
- Regenerate key if exposed
- Use `.env.example` for templates

⚠️ **API Costs:**
- GPT-3.5-Turbo: ~$0.01 per request
- Monitor usage at OpenAI dashboard
- Set spending limit for safety
- No charges if account has no credits

⚠️ **Rate Limits:**
- Free tier: Limited requests
- Paid tier: Much higher limits
- Add delays if hitting limits
- Contact OpenAI for higher limits

---

## 📞 Need Help?

### Check These First:
1. **Setup Guide:** `COMPLETE_SETUP_GUIDE.md`
2. **Full Docs:** `AI_PAIR_CODER_README.md`
3. **Architecture:** `ARCHITECTURE.md`
4. **Browser Console:** F12 → Console tab
5. **Network Tab:** F12 → Network tab

### OpenAI Resources:
- API Docs: https://platform.openai.com/docs
- API Status: https://status.openai.com
- Account: https://platform.openai.com/account
- Pricing: https://openai.com/pricing

---

## ✨ You're All Set!

```
1. ✅ Files created
2. ✅ Dependencies installed
3. ⏳ Add API key to .env
4. ⏳ Run npm run dev
5. ⏳ Click AI Coder button
6. ⏳ Enjoy AI assistance!
```

**Questions?** Check the detailed guides above!

**Ready?** Go to: https://platform.openai.com/api-keys and get your key!

---

Happy Coding! 🚀✨
