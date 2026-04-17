# AI Pair Coder Feature Documentation

## Overview

The **AI Pair Coder** is an intelligent coding assistant integrated into the Real-Time Collaborative Code Editor. It leverages OpenAI's GPT-3.5-Turbo model to provide real-time code suggestions, explanations, bug detection, and code reviews.

## Features

### 1. **Chat Mode** 💬
Ask the AI any programming question related to your code. The AI will provide helpful answers and suggestions.

### 2. **Code Suggestions** 💡
Get intelligent suggestions to complete or improve your code. The AI analyzes your current code and proposes enhancements.

### 3. **Code Explanation** 📖
Understand what your code does. The AI provides clear, concise explanations of code snippets in simple language.

### 4. **Bug Detection** 🐛
Automatically detect potential bugs and issues in your code. Get actionable solutions to fix them.

### 5. **Code Review** ⭐
Receive professional code reviews focusing on:
- Performance improvements
- Best practices
- Code style and readability
- Optimization opportunities

## Installation & Setup

### Backend Setup

1. **Install Dependencies**
   ```bash
   cd apps/express-server
   npm install
   ```

2. **Environment Variables**
   - Copy `.env.example` to `.env`
   - Add your OpenAI API key:
     ```
     OPENAI_API_KEY=sk-your-key-here
     ```

3. **Start the Server**
   ```bash
   npm run dev
   ```

### Frontend Setup

The frontend is pre-configured and no additional dependencies are needed as react-icons is already included.

## API Endpoints

### Get Code Suggestion
```
POST /ai/suggestion
Content-Type: application/json

{
  "code": "function add(a, b) { return a +",
  "language": "javascript"
}

Response: { "suggestion": "b; }" }
```

### Explain Code
```
POST /ai/explain
Content-Type: application/json

{
  "code": "const nums = [1,2,3]; const doubled = nums.map(n => n * 2);",
  "language": "javascript"
}

Response: { "explanation": "This code creates an array of numbers..." }
```

### Find Bugs
```
POST /ai/bugs
Content-Type: application/json

{
  "code": "function divide(a, b) { return a / b; }",
  "language": "javascript"
}

Response: { "bugs": "Potential issue: Division by zero not handled..." }
```

### Code Review
```
POST /ai/review
Content-Type: application/json

{
  "code": "your code here",
  "language": "javascript"
}

Response: { "review": "Performance suggestions and best practices..." }
```

### Code Completion
```
POST /ai/complete
Content-Type: application/json

{
  "code": "function fibonacci(n) {",
  "language": "javascript"
}

Response: { "completion": "return n <= 1 ? n : fibonacci(n-1) + fibonacci(n-2);" }
```

### Ask Question
```
POST /ai/ask
Content-Type: application/json

{
  "question": "How do I optimize this loop?",
  "code": "optional code snippet"
}

Response: { "answer": "You can use map or filter instead of..." }
```

## Usage

### Opening AI Pair Coder
1. Click the **"AI Coder"** button (purple button with robot icon) in the top toolbar
2. The AI panel will slide in from the bottom (mobile) or right side (desktop)

### Using Different Modes

**Chat Mode:**
- Type your question in the input field
- Press Enter or click "Send"
- Wait for the AI to respond

**Quick Action Modes (Suggest, Explain, Bugs, Review):**
- Switch to the desired tab
- Click the action button
- AI processes your code and returns results

## Supported Languages

- JavaScript
- Python
- C++
- Java
- Rust
- Go

(Can be extended to support more languages)

## Architecture

### Backend Components

**AIService Class** (`src/services/aiService.ts`)
- Handles all OpenAI API interactions
- Methods:
  - `getSuggestion()` - Code completion suggestions
  - `explainCode()` - Code explanation
  - `findBugs()` - Bug detection
  - `codeReview()` - Code review
  - `streamCompletion()` - Code completion
  - `askQuestion()` - General Q&A

**Express Routes**
- `POST /ai/suggestion` - Get suggestions
- `POST /ai/explain` - Explain code
- `POST /ai/bugs` - Find bugs
- `POST /ai/review` - Get code review
- `POST /ai/complete` - Complete code
- `POST /ai/ask` - Ask questions

### Frontend Components

**AIPairCoder Component** (`src/components/AIPairCoder.tsx`)
- Modal/Panel UI with multiple tabs
- Real-time message display
- Loading states and error handling

**useAIService Hook** (`src/hooks/useAIService.ts`)
- Encapsulates API calls
- Error handling
- Response formatting

**CodeEditor Integration** (`src/pages/CodeEditor.tsx`)
- Toggle button for AI panel
- Pass code and language to AI component

## Configuration

### Model Settings

The AI uses GPT-3.5-Turbo with the following parameters:
- **Temperature**: 0.5-0.7 (balanced creativity and consistency)
- **Max Tokens**: 200-700 (varies by endpoint)
- **Model**: gpt-3.5-turbo

### Customization

To change the model, edit `apps/express-server/src/services/aiService.ts`:
```typescript
const response = await openai.chat.completions.create({
  model: "gpt-4", // Change to gpt-4 or another model
  messages: [...],
  max_tokens: 500,
  temperature: 0.7,
});
```

## Performance Considerations

- **Rate Limiting**: Implement rate limiting for production use
- **Caching**: Consider caching common queries
- **Timeout**: Set reasonable timeouts for API calls (default OpenAI timeout: 10s)
- **Token Usage**: Monitor token consumption (expensive for large codebases)

## Error Handling

The feature gracefully handles:
- API errors
- Network timeouts
- Invalid code
- Rate limiting
- Missing API key

All errors are displayed to the user in the chat interface.

## Future Enhancements

- [ ] Multi-turn context awareness (remember previous messages)
- [ ] Code snippet copying with one click
- [ ] Integration with version control for change tracking
- [ ] Support for custom prompts
- [ ] Real-time inline suggestions as you type
- [ ] Team-based AI preferences and settings
- [ ] Cost estimation for API usage
- [ ] Support for more AI models (Claude, Gemini, etc.)

## Security Considerations

1. **API Key Protection**
   - Never commit `.env` file
   - Use environment variables
   - Rotate keys periodically

2. **Code Privacy**
   - User code is sent to OpenAI
   - Consider enterprise agreements for sensitive projects
   - Add option to enable/disable feature

3. **Rate Limiting**
   - Implement backend rate limiting
   - Monitor API usage
   - Set spending limits on OpenAI

## Troubleshooting

### "Error getting suggestion"
- Check API key in `.env` file
- Verify OpenAI account has credits
- Check network connectivity

### Panel not opening
- Ensure AIPairCoder component is properly imported
- Check console for errors
- Verify browser supports modal display

### Slow responses
- Check internet connectivity
- Verify OpenAI API status
- Reduce max_tokens if needed

## Cost Estimation

GPT-3.5-Turbo pricing (approximate):
- Most features: $0.01-0.03 per request
- Heavy reviews: $0.05-0.10 per request

Set spending limits on OpenAI dashboard to avoid surprises.

## License

This feature is part of the Real-Time Collaborative Code Editor project.
