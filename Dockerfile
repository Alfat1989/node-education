FROM node:alpine

WORKDIR /app

RUN apk update && apk upgrade
RUN apk add git

COPY ./package*.json .

RUN npm install --include=dev
RUN npm install -g nodemon

COPY . .

EXPOSE 5000

CMD [ "npm", "run", "dev" ]