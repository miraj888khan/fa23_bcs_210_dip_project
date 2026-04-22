# Use an optimized Alpine base image
FROM node:18-alpine

# Set working directory
WORKDIR /usr/src/app

# Copy dependency files first
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy the rest of the application
COPY . .

# Expose the correct port
EXPOSE 8080

# Start the application
CMD ["npm", "start"]