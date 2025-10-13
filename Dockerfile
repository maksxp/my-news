FROM node:23.8.0

WORKDIR /usr/src/my-news-app

COPY package*.json ./

RUN npm install --only=production

ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}
RUN if [ "$NODE_ENV" = "development" ]; then npm install --only=development; fi

COPY . .

EXPOSE 5000

CMD if [ "$NODE_ENV" = "development" ]; then npm run start:development; else npm run start:production; fi
