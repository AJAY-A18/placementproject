FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY apps/express-server/package*.json ./

# Install dependencies
RUN npm install

# Copy tsconfig and source code
COPY apps/express-server/tsconfig.json ./
COPY apps/express-server/src ./src

# Build TypeScript
RUN npx tsc

# Expose port
EXPOSE 3000

# Start the server with compiled JavaScript
CMD ["node", "dist/index.js"]
