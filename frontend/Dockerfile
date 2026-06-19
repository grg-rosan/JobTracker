FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5173
# Run Vite with --host flag so it is accessible from outside the container
CMD ["npm", "run", "dev", "--", "--host"]
