# Use official Node.js image as base
FROM node:24-alpine

# Set working directory inside container
WORKDIR /app

# Copy package files first (for better layer caching)
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy rest of your code
COPY . .

# Expose the port Express runs on
EXPOSE 8000

# Command to start the server
CMD ["npm", "start"]
