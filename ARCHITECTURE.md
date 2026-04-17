# AI Pair Coder - Architecture & File Structure

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    USER BROWSER                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │          React Frontend (Vite)                       │   │
│  │  ┌────────────────────────────────────────────────┐  │   │
│  │  │  CodeEditor.tsx (Main Page)                   │  │   │
│  │  │  - AI Button Handler                          │  │   │
│  │  │  - Code State Management                      │  │   │
│  │  └────────────────────────────────────────────────┘  │   │
│  │                ↓                                      │   │
│  │  ┌────────────────────────────────────────────────┐  │   │
│  │  │  AIPairCoder.tsx (Modal Component)            │  │   │
│  │  │  - Chat Interface                             │  │   │
│  │  │  - Tabs: Chat/Suggest/Explain/Bugs/Review   │  │   │
│  │  │  - UI & User Interaction                      │  │   │
│  │  └────────────────────────────────────────────────┘  │   │
│  │                ↓                                      │   │
│  │  ┌────────────────────────────────────────────────┐  │   │
│  │  │  useAIService Hook                            │  │   │
│  │  │  - API Request Handler                        │  │   │
│  │  │  - Error Handling                             │  │   │
│  │  │  - Response Formatting                        │  │   │
│  │  └────────────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                         ↓ (HTTP POST)
┌─────────────────────────────────────────────────────────────┐
│              EXPRESS SERVER (Port 3000)                      │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Express Routes & Middleware                         │   │
│  │  - POST /ai/suggestion                              │   │
│  │  - POST /ai/explain                                 │   │
│  │  - POST /ai/bugs                                    │   │
│  │  - POST /ai/review                                  │   │
│  │  - POST /ai/complete                                │   │
│  │  - POST /ai/ask                                     │   │
│  │  - CORS enabled                                     │   │
│  │  - JSON body parsing                                │   │
│  └──────────────────────────────────────────────────────┘   │
│                         ↓                                    │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  AIService Class (Business Logic)                    │   │
│  │  - getSuggestion()                                  │   │
│  │  - explainCode()                                    │   │
│  │  - findBugs()                                       │   │
│  │  - codeReview()                                     │   │
│  │  - streamCompletion()                               │   │
│  │  - askQuestion()                                    │   │
│  │  [All use OpenAI API]                              │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                         ↓ (HTTPS)
┌─────────────────────────────────────────────────────────────┐
│         OPENAI API (GPT-3.5-Turbo)                          │
│  - Receives code snippets                                   │
│  - Processes with AI model                                  │
│  - Returns suggestions, explanations, reviews               │
└─────────────────────────────────────────────────────────────┘
```

## File Structure

```
Real-Time-Collaborative-Code-Editor/
│
├── apps/
│   ├── express-server/
│   │   ├── src/
│   │   │   ├── services/
│   │   │   │   └── aiService.ts                    ⭐ NEW
│   │   │   │       - AIService class with 6 methods
│   │   │   │       - OpenAI API integration
│   │   │   │       - Error handling
│   │   │   │
│   │   │   └── index.ts                           ✏️ MODIFIED
│   │   │       - Added AI route handlers
│   │   │       - 6 new POST endpoints
│   │   │       - Error handling middleware
│   │   │
│   │   ├── package.json                           ✓ Already has openai
│   │   ├── tsconfig.json
│   │   ├── .env.example                           ⭐ NEW
│   │   └── .env                                   ⭐ NEW (REQUIRED)
│   │       └── Must add OpenAI API key here!
│   │
│   ├── frontend/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   └── AIPairCoder.tsx                ⭐ NEW
│   │   │   │       - Modal/Panel UI
│   │   │   │       - 5 operation tabs
│   │   │   │       - Message interface
│   │   │   │       - Loading states
│   │   │   │
│   │   │   ├── hooks/
│   │   │   │   └── useAIService.ts                ⭐ NEW
│   │   │   │       - 6 API call methods
│   │   │   │       - Error handling
│   │   │   │       - Type definitions
│   │   │   │
│   │   │   ├── pages/
│   │   │   │   └── CodeEditor.tsx                 ✏️ MODIFIED
│   │   │   │       - Added AI button to toolbar
│   │   │   │       - AI panel state management
│   │   │   │       - Imported AIPairCoder
│   │   │   │       - Import react-icons
│   │   │   │
│   │   │   ├── atoms/ (unchanged)
│   │   │   ├── assets/ (unchanged)
│   │   │   └── Globle.ts (unchanged)
│   │   │
│   │   └── package.json                          ✓ react-icons ready
│   │
│   └── websocket-server/ (unchanged)
│
├── packages/ (unchanged)
│
├── AI_PAIR_CODER_README.md                        ⭐ NEW
│   └── Complete AI feature documentation
│
├── COMPLETE_SETUP_GUIDE.md                        ⭐ NEW
│   └── Step-by-step setup and testing
│
├── docker-compose.yml
├── package.json                                   ✓ Scripts: npm run dev
├── turbo.json
└── Readme.md
```

## Data Flow Diagram

```
USER INPUT
    ↓
[ AI Panel Component ]
    ↓
[ useAIService Hook ]
    ↓ (axios POST request)
[ Express Server ]
    ↓
[ AIService.ts ]
    ↓ (async await)
[ OpenAI GPT API ]
    ↓ (JSON response)
[ AI Service returns result ]
    ↓
[ Express sends response ]
    ↓ (JSON)
[ useAIService Hook receives ]
    ↓
[ Message displayed in Chat ]
    ↓
USER SEES RESPONSE
```

## Component Relationships

```
CodeEditor.tsx
├── State: isAIPanelOpen
├── Props passed to AIPairCoder:
│   ├── code (string)
│   ├── language (string)
│   ├── isOpen (boolean)
│   └── onClose (function)
│
└── AIPairCoder.tsx
    ├── Local State:
    │   ├── messages (Message[])
    │   ├── input (string)
    │   ├── loading (boolean)
    │   └── activeTab
    │
    ├── Uses Hook:
    │   └── useAIService()
    │       ├── getSuggestion()
    │       ├── explainCode()
    │       ├── findBugs()
    │       ├── getCodeReview()
    │       ├── completeCode()
    │       └── askQuestion()
    │
    └── Renders:
        ├── Header with close button
        ├── Tab navigation (5 tabs)
        ├── Messages container
        └── Input/button section
```

## API Endpoint Details

### Request/Response Format

```javascript
// Example: Get Suggestions
POST http://localhost:3000/ai/suggestion

Request Body:
{
  "code": "function add(a, b) { return a +",
  "language": "javascript"
}

Response Body:
{
  "suggestion": "b; }"
}
```

## Environment Variables

```env
# .env file location: apps/express-server/.env

OPENAI_API_KEY=sk-...          # Your OpenAI secret key
PORT=3000                       # Server port
NODE_ENV=development            # Environment
REDIS_HOST=redis                # Redis hostname
REDIS_PORT=6379                 # Redis port
```

## Technology Stack

### Backend
- **Framework:** Express.js 4.21.0
- **AI Library:** OpenAI 4.0.0
- **Language:** TypeScript 5.5.4
- **Runtime:** Node.js 18+

### Frontend
- **Framework:** React 18.3.1
- **UI:** React + Tailwind CSS
- **Editor:** Monaco Editor (already integrated)
- **Icons:** react-icons 5.5.0
- **HTTP:** Native Fetch API
- **State:** No new state management needed (local + Recoil)

### External APIs
- **AI Model:** OpenAI GPT-3.5-Turbo
- **Requests:** REST/HTTP POST

## Installation Dependencies

### Already Installed ✓
```json
{
  "openai": "^4.0.0",        // Express server
  "react-icons": "^5.3.0",   // Frontend
  "express": "^4.21.0",
  "cors": "^2.8.5",
  "react": "^18.3.1"
}
```

### No Additional Installation Needed
All required dependencies are already in both package.json files!

## Performance Considerations

```
Typical Response Times:
- Suggestion: 1-2 seconds
- Explanation: 2-3 seconds
- Bug Detection: 3-5 seconds
- Code Review: 5-8 seconds
- Completion: 2-4 seconds

Token Usage (Approximate):
- Short code: 50-150 tokens
- Medium code: 150-300 tokens
- Long code: 300-500+ tokens

Cost per Request:
- Suggestion: $0.001-0.003
- Explanation: $0.002-0.005
- Full Review: $0.005-0.010
```

## Security Architecture

```
User Browser 
    ↓ (HTTPS/Secure)
Express Server (localhost)
    ↓ (Env variable access)
OpenAI API Key
    ↓ (HTTPS encrypted)
OpenAI Servers
```

- API key stored in `.env` (not in code)
- No API key exposed in frontend
- Server handles all API communication
- CORS configured for safe requests
- Rate limiting recommended for production

## Modification Points

If you need to modify:

1. **Add more AI features:**
   - Add method to AIService class
   - Create new route in index.ts
   - Add hook method in useAIService.ts
   - Add tab in AIPairCoder.tsx

2. **Change AI model:**
   - Edit `model: "gpt-3.5-turbo"` in aiService.ts
   - Update temperature/tokens settings

3. **Customize UI:**
   - Edit AIPairCoder.tsx styling (Tailwind classes)
   - Modify icons in CodeEditor.tsx

4. **Add database storage:**
   - Connect to existing Redis
   - Add caching layer in backend

---

## Summary

✅ **Complete integration**: All files created and modified
✅ **No additional packages needed**: Everything already installed
✅ **Type-safe**: Full TypeScript support
✅ **Error handling**: Comprehensive try-catch blocks
✅ **Scalable**: Easy to extend with more AI features
✅ **Secure**: API keys in environment variables

Ready to use! Just add your OpenAI API key and run `npm run dev` 🚀
