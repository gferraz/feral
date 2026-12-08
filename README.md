Abra dist/index.html por duplo clique no navegador.
O index.html é autossuficiente: pode ser copiado sozinho para qualquer pasta. Ele inclui código, estilos e imagens, sem servidor e sem depender da pasta original.
O arquivo é maior porque contém todas as imagens embutidas.

Código-fonte editável: src/app.js, src/framing.mjs e src/style.css.
Estrutura HTML editável: scripts/index.template.html.
Após editar código, estrutura ou imagens, gere novamente:
node scripts/build-local.mjs

Verificação:
node --test test/standalone.test.mjs test/local-loading.test.mjs test/framing.test.mjs


Organização dos arquivos:
- references/characters/: fichas visuais atuais das personagens e guia personagens.md.
- references/characters/history/: estudos e versões anteriores.
- references/scenes/: ilustrações de cenas.
- prompts/: prompts salvos para geração de imagens.
- dist/assets/: imagens disponíveis para a aplicação, incluindo maia.png e duke.png.

As fichas da Maia e do Duke foram adicionadas como assets; sua inclusão nas telas e no seletor de personagens é uma alteração separada. O build standalone incorpora as imagens explicitamente listadas em scripts/build-local.mjs.
