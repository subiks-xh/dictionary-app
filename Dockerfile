FROM node:18-alpine
WORKDIR /app
COPY package.json ./
COPY public ./public
COPY src ./src
RUN npm install
RUN npm run build
RUN npm install -g serve
CMD ["serve", "-s", "build"]
EXPOSE 3000
