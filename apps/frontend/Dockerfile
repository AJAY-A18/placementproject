FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY apps/frontend/package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY apps/frontend/src ./src
COPY apps/frontend/public ./public
COPY apps/frontend/tsconfig*.json ./
COPY apps/frontend/vite.config.ts ./
COPY apps/frontend/index.html ./
COPY apps/frontend/tailwind.config.js ./
COPY apps/frontend/postcss.config.js ./
COPY apps/frontend/eslint.config.js ./

# Expose port
EXPOSE 5173

# Start dev server
CMD ["npm", "run", "dev"]
