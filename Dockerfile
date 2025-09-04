# Use official Node.js image
FROM node:20-bullseye-slim AS build

# Set working directory
WORKDIR /app

# Copy root package.json & package-lock.json
COPY package*.json ./

# Install all dependencies
RUN npm install --legacy-peer-deps

# Copy all project files
COPY . .

# Build all NestJS apps
RUN npm run build

# Default command (can be overridden per service in docker-compose)
CMD ["npm", "run", "start:dev", "api-gateway"]
