# Use the official Node.js image as the base image
FROM node:18

# Install docker CLI so the worker can launch containers
RUN apt-get update && apt-get install -y docker.io

# Set the working directory inside the container
WORKDIR /app

# Copy the package.json and install dependencies (if needed)
COPY apps/worker/package*.json ./
RUN npm install

RUN npm install -g tsx

CMD [ "tsx", "src/index.ts" ]
