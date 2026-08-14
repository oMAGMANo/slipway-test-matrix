FROM node:22-alpine
WORKDIR /app
COPY server.js .
EXPOSE 4321
CMD ["node", "server.js"]
