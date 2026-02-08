FROM node:20-alpine
WORKDIR /app
COPY package*.json ./

# Instala dependências do projeto (v0)
RUN npm install --legacy-peer-deps

# Instala EXPLICITAMENTE a biblioteca do Asterisk (em linha separada para não dar erro)
RUN npm install asterisk-manager

COPY . .
# Compila o projeto
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
