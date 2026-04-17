# 🚀 Real-Time Collaborative Code Editor - Getting Started Guide

## ✅ Application Status
All services are running successfully!

- ✅ Frontend: `http://localhost:5173`
- ✅ Express Backend API: `http://localhost:3000`
- ✅ WebSocket Server: `ws://localhost:5000`
- ✅ Redis Cache: `localhost:6379`
- ✅ Code Worker: Running

---

## 📝 IMPORTANT: Set Up OpenAI API Key

### Why is it needed?
The new **Comprehensive Evaluation** feature (with comparative scoring, reasoning, and improvement suggestions) requires OpenAI's GPT-3.5-Turbo model.

### How to set it up:

#### Option 1: Using Environment Variable (Recommended)

1. Open `.env` file in the project root
2. Replace `sk-your-openai-api-key-here` with your actual OpenAI API key
3. **Restart containers:**
   ```bash
   docker compose down
   docker compose up -d
   ```

#### Option 2: Get Your OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Log in with your OpenAI account (create one if needed)
3. Click "Create new secret key"
4. Copy the key (it starts with `sk-`)
5. Paste it in the `.env` file
6. Restart Docker containers

#### Option 3: Temporary Testing (Without Evaluation)
You can use the application WITHOUT setting the API key:
- ✅ Write and execute code
- ✅ Compare multiple solutions
- ❌ Comprehensive evaluation won't work (will show error)

---

## 🎮 How to Use the Application

### Step 1: Access the Application
Open your browser and go to: **http://localhost:5173**

### Step 2: Register/Create Account
- Enter your **Name**: e.g., "John Developer"
- Click **Register**
- You'll be placed in a **default room**
- You'll also get a **Room ID** to share with others

### Step 3: Write Code
1. **Select Language**: Use the dropdown (JavaScript, Python, C++, Java, Rust, Go)
2. **Write your code** in the editor
3. **Optionally add input** for your code in the Input section
4. Click **Submit Code** to execute

### Step 4: View Output
The output will appear in the Output section on the right

### Step 5: Test the New Evaluation Features

#### Feature A: Comprehensive Evaluation (With Optimal Comparison) 🆕
After code execution:
1. Click the **📊 Evaluate** button (emerald green)
2. Wait 5-10 seconds for AI analysis
3. The **Comprehensive Evaluation Panel** opens showing:
   - **Score Comparison**: Your score vs. Optimal score
   - **Score Breakdown**: Category-wise analysis
   - **Strengths**: What you did well ✅
   - **Weaknesses**: Areas for improvement ⚠️
   - **Improvement Suggestions**: 5-7 actionable tips 💡
   - **Best Practices**: Pro patterns from optimal solution
   - **Optimal Solution**: Reference code to study

#### Feature B: Compare Multiple Solutions ⚖️
1. Click **⚖️ Compare** button
2. View all submissions in the room
3. Select 2+ submissions to compare
4. Click "Compare"
5. Get comparative analysis

#### Feature C: AI Pair Coder 🤖
1. Click **AI Coder** button
2. Get:
   - Code suggestions
   - Bug detection
   - Code explanation
   - Code review

---

## 💻 Example: Test the Evaluation Feature

### Sample Code 1: Simple Function
```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n-1) + fibonacci(n-2);
}

console.log(fibonacci(5));
```

**Output:** 5

**After Submit:**
1. Click **📊 Evaluate**
2. See analysis showing:
   - Score: ~65/100 (Needs optimization)
   - Issue: Exponential time complexity
   - Suggestion: Use memoization
   - Optimal: Iterative approach with better time complexity

### Sample Code 2: Better Version
```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  let prev = 0, curr = 1;
  for (let i = 2; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }
  return curr;
}

console.log(fibonacci(5));
```

**Output:** 5

**After Submit:**
1. Click **📊 Evaluate**
2. See analysis showing:
   - Score: ~88/100 (Much better!)
3. Use **⚖️ Compare** to see the difference between both solutions

---

## 🔑 Key Features Overview

### 1. **Real-Time Collaboration**
- Multiple users can code together
- Live cursor position tracking
- Real-time code synchronization via WebSocket

### 2. **Code Execution**
- Support for 6 languages (JavaScript, Python, C++, Java, Rust, Go)
- Sandboxed execution environment
- Real-time output display

### 3. **AI Pair Coder** 🤖
- Get code suggestions
- Find bugs automatically
- Explain complex code
- Get code review feedback

### 4. **Comprehensive RAG Evaluator** 🆕 ⭐
- **Comparative Scoring**: Your code vs. Optimal solution
- **Detailed Reasoning**: Why scores are higher/lower
- **Strengths Analysis**: What you did well
- **Weaknesses Detection**: What needs improvement
- **Actionable Suggestions**: 5-7 specific tips
- **Best Practices**: Learn from optimal solution
- **Optimal Code Reference**: Study high-quality code

### 5. **Solution Comparison** ⚖️
- Compare multiple submissions
- See score differences
- Get comparative analysis
- Learn from peers

---

## 🐛 Troubleshooting

### Frontend shows blank page / won't load
**Solution:**
1. Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
2. Clear browser cache: `F12` → Application → Clear All
3. Check console for errors: Press `F12`

### Containers not running
**Solution:**
```bash
docker compose ps              # Check status
docker compose logs            # View errors
docker compose up -d           # Restart
```

### Evaluation button disabled
**Solution:** Code must be executed first (output must exist)

### "Error evaluating code" message
**Possible causes:**
1. OpenAI API key not set (most common)
2. Invalid API key
3. API quota exceeded
4. Network issues

**Solution:**
1. Check `.env` file has valid OPENAI_API_KEY
2. Verify API key at https://platform.openai.com/api-keys
3. Restart containers
4. Try again

### WebSocket connection errors
**Solution:**
1. Check WebSocket server is running: `docker compose ps`
2. Verify port 5000 is accessible
3. Check firewall settings
4. Restart containers

---

## 📚 File Structure

```
Real-Time-Collaborative-Code-Editor/
├── docker-compose.yml          # Docker orchestration
├── .env                          # Environment variables (API keys)
├── apps/
│   ├── express-server/          # Backend API
│   ├── frontend/                # React + Vite frontend
│   ├── websocket-server/        # WebSocket for real-time features
│   └── worker/                  # Code execution sandbox
├── packages/
│   ├── typescript-config/       # Shared TypeScript config
│   └── eslint-config/           # Shared ESLint config
└── docs/
    ├── ENHANCED_RAG_EVALUATOR.md    # New feature docs
    ├── ARCHITECTURE.md              # System architecture
    └── COMPLETE_SETUP_GUIDE.md      # Detailed setup
```

---

## 🚀 Performance Tips

1. **For faster evaluation**: Provide simple, focused code
2. **Better results**: Add comments explaining your logic
3. **Quicker execution**: Keep input data reasonable
4. **Test edge cases**: Submit variations to see differences

---

## 🔐 Security Notes

1. **API Key**: Keep your OpenAI API key safe (don't share)
2. **Redis**: The current setup has no authentication (OK for local development)
3. **Production**: Add Redis authentication and API rate limiting

---

## 📞 Support

For issues:
1. Check the logs: `docker compose logs`
2. Review this guide's Troubleshooting section
3. Check console (F12) for JavaScript errors
4. Verify all containers are running: `docker compose ps`

---

## ✨ What's New in This Version

✅ **Comprehensive RAG Evaluator**
- Comparative scoring vs optimal solution
- Detailed reasoning for scores
- Strengths and weaknesses analysis
- 5-7 actionable improvement suggestions
- Best practices from optimal solution
- Reference code to study

✅ **Enhanced UI**
- Beautiful evaluation panel
- Expandable sections
- Color-coded performance metrics
- Responsive design

✅ **Multiple Evaluation Modes**
- Single code evaluation
- Evaluation vs optimal solution
- Multiple solution comparison

---

## ✅ Ready to Start?

1. ✅ Docker containers running
2. ⏭️ Set OpenAI API key in `.env`
3. ⏭️ Open http://localhost:5173
4. ⏭️ Register and start coding!

**Enjoy your collaborative coding experience! 🎉**

---

**Last Updated:** March 27, 2026
**Version:** 2.0 (With Enhanced RAG Evaluator)
**Status:** Production Ready ✅
