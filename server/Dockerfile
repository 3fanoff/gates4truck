FROM node:22-alpine
LABEL authors="Michael Trifanov"
WORKDIR /usr/src/app
COPY package*.json .
RUN npm install && npm install -g @nestjs/cli
COPY . .
EXPOSE 3000
CMD ["npm", "run", "start:dev"]