#!/bin/bash
# or *.bat for Windows - Verification Script for AI Pair Coder Integration

echo "================================"
echo "AI Pair Coder Verification Check"
echo "================================"
echo ""

# Counter for checks
PASSED=0
FAILED=0

# Function to check file exists
check_file() {
    if [ -f "$1" ]; then
        echo "✅ Found: $1"
        ((PASSED++))
    else
        echo "❌ Missing: $1"
        ((FAILED++))
    fi
}

# Function to check directory exists
check_dir() {
    if [ -d "$1" ]; then
        echo "✅ Found: $1"
        ((PASSED++))
    else
        echo "❌ Missing: $1"
        ((FAILED++))
    fi
}

echo "📁 Checking File Structure..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Backend files
check_file "apps/express-server/src/services/aiService.ts"
check_file "apps/express-server/.env"
check_file "apps/express-server/.env.example"

# Frontend files
check_file "apps/frontend/src/components/AIPairCoder.tsx"
check_file "apps/frontend/src/hooks/useAIService.ts"

# Documentation
check_file "AI_PAIR_CODER_README.md"
check_file "COMPLETE_SETUP_GUIDE.md"
check_file "ARCHITECTURE.md"
check_file "QUICK_START.md"

echo ""
echo "📦 Checking Dependencies..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Check npm packages in express-server
if grep -q '"openai"' "apps/express-server/package.json"; then
    echo "✅ openai package in express-server"
    ((PASSED++))
else
    echo "❌ openai package missing in express-server"
    ((FAILED++))
fi

# Check npm packages in frontend
if grep -q '"react-icons"' "apps/frontend/package.json"; then
    echo "✅ react-icons package in frontend"
    ((PASSED++))
else
    echo "❌ react-icons package missing in frontend"
    ((FAILED++))
fi

echo ""
echo "⚙️ Checking Configuration..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Check if .env has API key placeholder
if grep -q "OPENAI_API_KEY" "apps/express-server/.env"; then
    echo "✅ OPENAI_API_KEY configuration found"
    ((PASSED++))
    
    # Check if it's still the placeholder
    if grep -q "sk-your-openai-api-key-here" "apps/express-server/.env"; then
        echo "⚠️  WARNING: Using placeholder API key! Replace with real key from OpenAI"
        ((FAILED++))
    else
        echo "✅ API key appears to be configured"
        ((PASSED++))
    fi
else
    echo "❌ OPENAI_API_KEY not found in .env"
    ((FAILED++))
fi

echo ""
echo "🔧 Checking Code Integration..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Check if index.ts imports AIService
if grep -q "import AIService" "apps/express-server/src/index.ts"; then
    echo "✅ AIService imported in backend"
    ((PASSED++))
else
    echo "❌ AIService not imported in backend"
    ((FAILED++))
fi

# Check if CodeEditor imports AIPairCoder
if grep -q "import AIPairCoder" "apps/frontend/src/pages/CodeEditor.tsx"; then
    echo "✅ AIPairCoder imported in frontend"
    ((PASSED++))
else
    echo "❌ AIPairCoder not imported in frontend"
    ((FAILED++))
fi

# Check if CodeEditor imports MdSmartToy
if grep -q "MdSmartToy" "apps/frontend/src/pages/CodeEditor.tsx"; then
    echo "✅ AI icon imported in frontend"
    ((PASSED++))
else
    echo "❌ AI icon not imported in frontend"
    ((FAILED++))
fi

echo ""
echo "📊 VERIFICATION RESULTS"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ Passed: $PASSED"
echo "❌ Failed: $FAILED"
echo ""

if [ $FAILED -eq 0 ]; then
    echo "🎉 All checks passed! You're ready to start."
    echo ""
    echo "Next steps:"
    echo "1. Add your OpenAI API key to: apps/express-server/.env"
    echo "2. Run: npm run dev"
    echo "3. Open: http://localhost:5173"
    echo "4. Click the AI Coder button!"
else
    echo "⚠️  Some checks failed. Please review the items above."
    echo ""
    echo "Common issues:"
    echo "- Missing files: Check file creation in the project"
    echo "- Missing packages: Run 'npm install' in relevant directory"
    echo "- API key: Add your OpenAI key to .env file"
fi

echo ""
echo "════════════════════════════════════"
