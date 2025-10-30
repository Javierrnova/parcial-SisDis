FROM node:latest

WORKDIR /app

COPY package*.json ./
RUN npm install --build-from-source

COPY . .

RUN chmod +x entrypoint.sh
ENTRYPOINT ["./entrypoint.sh"]
