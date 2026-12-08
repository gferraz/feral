# FeraRun

Aplicação para transformar uma corrida em uma imagem pronta para compartilhar nos Stories.

## Abrir localmente

O build publicado fica em `dist/index.html`. Para testar no computador, abra esse arquivo no navegador.

O HTML é autossuficiente: inclui código, estilos e imagens, sem depender da pasta original ou de um servidor.

## Acessar a página publicada

A página do projeto no GitHub Pages ficará em:

**https://gferraz.github.io/feral/**

Se o link ainda não abrir, habilite o Pages no repositório:

1. Abra [Settings → Pages](https://github.com/gferraz/feral/settings/pages).
2. Em **Build and deployment**, escolha **Deploy from a branch**.
3. Selecione a branch `main` e a pasta `/dist` como origem e salve.
4. Aguarde a publicação. O GitHub mostrará o endereço da página nessa mesma tela.

Depois de cada alteração, gere o build e envie `dist/index.html` atualizado para o GitHub:

```sh
node scripts/build-local.mjs
git add dist/index.html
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
