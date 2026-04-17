# Complete Setup & Testing Guide - AI Pair Coder Integration

## ✅ Completed Setup Steps

### Step 1: Backend Dependencies ✓
All required packages installed in express-server:
- express ✓
- openai ✓
- redis ✓
- cors ✓
- ws ✓
- dotenv ✓

**Verification:**
```bash
cd apps/express-server
npm list
```

### Step 2: Environment Configuration ✓
Created `.env` file at: `apps/express-server/.env`

**Current Configuration:**
```
OPENAI_API_KEY=sk-your-openai-api-key-here
PORT=3000
NODE_ENV=development
REDIS_HOST=redis
REDIS_PORT=6379
```

**⚠️ IMPORTANT - Get Your OpenAI API Key:**
1. Visit: https://platform.openai.com/api-keys
2. Click "Create new secret key"
3. Name it (e.g., "AI Pair Coder")
4. Copy the key
5. Replace `sk-your-openai-api-key-here` in `.env` with your actual key
6. ⚠️ NEVER commit .env to version control

### Step 3: Files Created ✓

**Backend:**
- ✅ `apps/express-server/src/services/aiService.ts` - AI Logic
- ✅ `apps/express-server/src/index.ts` - Updated with AI routes
- ✅ `apps/express-server/.env` - Configuration file
- ✅ `apps/express-server/.env.example` - Example configuration

**Frontend:**
- ✅ `apps/frontend/src/components/AIPairCoder.tsx` - AI Panel UI
- ✅ `apps/frontend/src/hooks/useAIService.ts` - API integration hook
- ✅ `apps/frontend/src/pages/CodeEditor.tsx` - Updated with AI button

**Documentation:**
- ✅ `AI_PAIR_CODER_README.md` - Complete feature documentation

### Step 4: Dependencies ✓
- React icons installed: `react-icons@5.5.0` ✓
- All frontend dependencies present ✓
- TypeScript types configured ✓

---

## 🚀 How to Run

### Option A: Run Everything Together (Recommended)

```bash
# From project root directory
npm run dev
```

This will start:
- Express server on http://localhost:3000
- Frontend dev server (usually http://localhost:5173)
- WebSocket server
- Redis (if using Docker)

### Option B: Run Services Individually

**Terminal 1 - Express Server:**
```bash
cd apps/express-server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd apps/frontend
npm run dev
```

**Terminal 3 - WebSocket Server (if separate):**
```bash
cd apps/websocket-server
npm run dev
```

---

## 🧪 Testing the AI Feature

### Quick Test Steps:

1. **Start the application:**
   ```bash
   npm run dev
   ```

2. **Open in browser:**
   - Navigate to http://localhost:5173 (or shown in terminal)

3. **Create/join a collaboration room** (existing flow)

4. **Open AI Pair Coder:**
   - Click the **purple "AI Coder" button** in the top toolbar
   - A panel will slide in from the right (desktop) or bottom (mobile)

5. **Test Different Modes:**

   **Chat Mode 💬**
   - Type: "How do I write a function that adds two numbers?"
   - Click "Send"
   - AI should respond with an explanation

   **Suggest Mode 💡**
   - Write some code: `function add(a, b) { return a +`
   - Click "Get Suggestions"
   - AI suggests: `b; }`

   **Explain Mode 📖**
   - Write code in editor
   - Click "Explain Code"
   - AI explains what the code does

   **Bugs Mode 🐛**
   - Write code with a potential issue
   - Click "Find Bugs"
   - AI identifies problems

   **Review Mode ⭐**
   - Click "Review Code"
   - AI provides improvement suggestions

---

## 🔍 Verification Checklist

Run this checklist to ensure everything is working:

- [ ] `npm run dev` starts without errors
- [ ] Frontend loads at http://localhost:5173
- [ ] Backend server runs at http://localhost:3000
- [ ] Can join/create collaboration room
- [ ] Purple "AI Coder" button is visible in toolbar
- [ ] Clicking button opens AI panel
- [ ] Can switch between Chat/Suggest/Explain/Bugs/Review tabs
- [ ] Can type in chat input field
- [ ] API calls return responses (check browser console for logs)
- [ ] No CORS errors in browser console
- [ ] Code is properly formatted in editor

---

## 🐛 Troubleshooting

### Problem: "Error getting suggestion"
**Solution:**
- Check if `.env` file has a valid OpenAI API key
- Visit https://platform.openai.com/account/api-keys to verify key is active
- Check browser DevTools Console for exact error message
- Verify backend is running on port 3000

### Problem: Button not visible
**Solution:**
- Clear browser cache (Ctrl+Shift+Delete)
- Check if imports in CodeEditor.tsx are correct
- Run: `npm run build` to check for build errors

### Problem: "CORS error"
**Solution:**
- Ensure express-server is running
- Check that CORS middleware is enabled (should be automatic)
- Verify IP_ADDRESS in `apps/frontend/src/Globle.ts` matches your server address

### Problem: API Key rejected
**Solution:**
- Go to https://platform.openai.com/account/billing/overview
- Check if you have credits
- Ensure key hasn't been deactivated
- Create a new key if needed

### Problem: Network errors
**Solution:**
- Check internet connection
- Verify OpenAI API status: https://status.openai.com
- Check if backend is accessible: `curl http://localhost:3000` (or http://IP:3000)

---

## 📊 API Endpoints Reference

All endpoints are at: `http://localhost:3000`

```
POST /ai/suggestion
POST /ai/explain
POST /ai/bugs
POST /ai/review
POST /ai/complete
POST /ai/ask
```

Test with curl:
```bash
curl -X POST http://localhost:3000/ai/ask \
  -H "Content-Type: application/json" \
  -d '{"question":"What is JavaScript?"}'
```

---

## 📈 Next Steps

1. **Get OpenAI API Key** - https://platform.openai.com/api-keys
2. **Update .env** - Add your API key
3. **Run `npm run dev`** - Start all services
4. **Test AI Feature** - Try each mode
5. **Share with Team** - Enjoy collaborative coding with AI!

---

## 💡 Pro Tips

- **Keep API key secure** - Never share or commit .env file
- **Monitor costs** - Set up spending limits in OpenAI dashboard
- **Cache responses** - Implement caching for repeated queries
- **Use GPT-4** - For better results, upgrade model in aiService.ts
- **Extend features** - Add more AI endpoints as needed

---

## 🎓 Learning Resources

- OpenAI API Docs: https://platform.openai.com/docs
- React Hooks: https://react.dev/reference/react
- TypeScript: https://www.typescriptlang.org/docs

---

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review console errors (F12 in browser)
3. Check backend logs in terminal
4. Verify .env configuration
5. Ensure all dependencies are installed

---

## ✨ Feature Summary

Your AI Pair Coder now includes:
- ✅ Code suggestions and completions
- ✅ Code explanation
- ✅ Bug detection
- ✅ Code review
- ✅ Interactive chat
- ✅ Multi-language support
- ✅ Real-time collaboration compatible
- ✅ Beautiful responsive UI

Happy coding! 🚀
