FROM node:22-alpine
LABEL authors="Michael Trifanov"
WORKDIR /usr/src/app
COPY package*.json .
RUN echo "React App NPM install BEFORE"
RUN npm install
RUN echo "React App NPM install AFTER"
COPY . .
EXPOSE 8080
CMD ["npm", "run", "dev", "--", "--host"]