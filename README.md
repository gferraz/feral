# FeraRun

Aplicação para transformar uma corrida em uma imagem pronta para compartilhar nos Stories.

## Abrir localmente

O build publicado fica em `dist/index.html`. Para testar no computador, abra esse arquivo no navegador.

O HTML é autossuficiente: inclui código, estilos e imagens, sem depender da pasta original ou de um servidor.

## Acessar a página publicada

A página do projeto no GitHub Pages ficará em:

**https://gferraz.github.io/feral/**

O GitHub Pages não permite escolher `dist` como pasta diretamente. Para publicar esse build, configure o Pages com GitHub Actions:

1. Adicione o workflow abaixo em `.github/workflows/pages.yml`.
2. Abra [Settings → Pages](https://github.com/gferraz/feral/settings/pages) e, em **Build and deployment**, selecione **GitHub Actions** como origem.
3. Envie o workflow para a branch `main`. Cada push nessa branch publicará `dist` automaticamente.
4. Acompanhe a execução na aba **Actions**. O endereço publicado aparece também em **Settings → Pages**.

```yaml
name: Publicar GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

Depois de cada alteração, gere o build e envie os arquivos atualizados para o GitHub. O workflow publicará a pasta `dist` automaticamente:

```sh
node scripts/build-local.mjs
git add dist
git commit -m "Atualiza build da página"
git push
```

## Editar e gerar o build

Arquivos-fonte principais:

- `src/app.js`, `src/framing.mjs` e `src/style.css`: lógica, enquadramento e estilos.
- `scripts/index.template.html`: estrutura HTML.
- `dist/assets/`: imagens disponíveis para a aplicação.

Após editar o código, a estrutura ou as imagens, gere novamente:

```sh
node scripts/build-local.mjs
```

O build standalone incorpora as imagens explicitamente listadas em `scripts/build-local.mjs`.

## Verificação

```sh
node --test test/standalone.test.mjs test/local-loading.test.mjs test/framing.test.mjs
```

## Organização

- `references/characters/`: fichas visuais atuais das personagens e guia de personagens.
- `references/characters/history/`: estudos e versões anteriores.
- `references/scenes/`: ilustrações de cenas.
- `prompts/`: prompts salvos para geração de imagens.
- `dist/assets/`: imagens usadas pela aplicação, incluindo Maia e Duke.
