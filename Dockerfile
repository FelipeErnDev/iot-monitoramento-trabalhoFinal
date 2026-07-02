# Dockerfile
# -----------------------------------------------------------------------
# Imagem para execução da API de Monitoramento de Sensores IoT em
# container, permitindo reproduzir o ambiente de execução de forma
# consistente independentemente da máquina host.
# -----------------------------------------------------------------------

FROM node:20-alpine

# Diretório de trabalho dentro do container
WORKDIR /usr/src/app

# Copia primeiro os arquivos de dependências para aproveitar o cache de
# camadas do Docker (só reinstala dependências se o package.json mudar)
COPY package*.json ./

RUN npm install --omit=dev

# Copia o restante do código-fonte da aplicação
COPY . .

# Porta exposta pela aplicação
EXPOSE 3000

CMD ["node", "server.js"]
