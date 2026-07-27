# Use Node image
FROM node:26-alpine

# Set working directory
WORKDIR /app

# Copy package files first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of the project
COPY . .

# Expose Vite dev server port
EXPOSE 5173

# Start Vite
CMD ["npm", "run", "dev", "--", "--host"]
