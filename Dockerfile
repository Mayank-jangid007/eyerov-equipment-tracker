FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
ENV DATABASE_URL="file:./dev.db"
RUN npm run build
EXPOSE 3000
CMD ["npm","start"]
