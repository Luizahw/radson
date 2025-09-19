
# Stage 1: Build the React application
# We use a specific Node.js version for consistency. 'alpine' is a lightweight version.
FROM node:20-alpine as builder

# Set the working directory inside the container
WORKDIR /app

# Copy the package.json and package-lock.json (or yarn.lock) files
COPY package*.json ./

# Install project dependencies
# Using 'npm ci' is recommended for CI/CD environments as it ensures a clean, consistent install
RUN npm ci

# Copy the rest of the application source code into the container
COPY . .

# Build the application for production
# This command runs the 'build' script defined in your package.json
RUN npm run build

# Stage 2: Serve the application using Nginx
# Nginx is a high-performance web server, perfect for serving static files.
FROM nginx:1.27-alpine

# Copy the build output from the 'builder' stage to the Nginx public directory
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy a custom Nginx configuration file (optional but recommended for single-page apps)
# This ensures that all routes are directed to index.html to let React Router handle them.
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80 to the outside world
EXPOSE 80

# Command to run Nginx in the foreground when the container starts
CMD ["nginx", "-g", "daemon off;"]
