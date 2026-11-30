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

# Expose the port Next.js runs on
EXPOSE 3001

# Start the Next.js dev server on 3001
CMD ["npm", "run", "dev", "--", "-p", "3001"]
