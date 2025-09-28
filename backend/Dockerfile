FROM node:24-alpine3.21

WORKDIR /app/backend

COPY package*.json ./

RUN npm install 

COPY . .

EXPOSE 8000

CMD [ "npm","start" ]