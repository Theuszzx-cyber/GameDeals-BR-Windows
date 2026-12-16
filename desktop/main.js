
name: Gerar EXE do GameDeals BR

on:
  workflow_dispatch:
  push:

permissions:
  contents: read

jobs:
  windows:
    runs-on: windows-latest

    steps:
      - name: Baixar projeto
        uses: actions/checkout@v4

      - name: Preparar Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Instalar dependências
        working-directory: "área de trabalho"
        run: npm install

      - name: Compilar executáveis
        working-directory: "área de trabalho"
        run: npm run dist

      - name: Disponibilizar executáveis
        uses: actions/upload-artifact@v4
        with:
          name: GameDeals_BR_Windows
          path: "área de trabalho/dist/*.exe"
          if-no-files-found: error
