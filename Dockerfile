FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

# build the client-side js bundle
RUN npm run build:js

EXPOSE 4010

# default start in development mode (nodemon + parcel)
CMD ["npm", "start"]
