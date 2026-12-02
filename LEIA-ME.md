# Evol — A história geológica da Terra

Projeto extraído do arquivo único `aasda.html` (12,7 MB) para uma estrutura de pastas normal.

## Como abrir
Dê dois cliques em `index.html` (funciona direto no navegador, sem servidor).
As fontes (Anton e Space Grotesk) vêm do Google Fonts, então precisam de internet.

## Estrutura
```
index.html              Página (HTML)
css/styles.css          Estilos (CSS) — temas claro/escuro, layout, animações
js/app.js               Aplicação React compilada (React + código do projeto)
js/galeria.js           Mapa nome → arquivo das 70 fotos da galeria (window.__GAL)
src-referencia/
  app-codigo.js         Só o código do projeto (componentes, textos, dados), para leitura
assets/
  galeria/              70 fotos de fósseis/minerais + 6 imagens de éons
  cenas/                9 imagens usadas nas cenas animadas
  svg/                  Fundos, logo/mascote (CSS)
  svg/ilustracoes/      20 ilustrações vetoriais usadas nas cenas
```

## Observações
- O projeto foi feito em React e entregue **compilado e minificado**. O código-fonte
  original (JSX/TypeScript, com nomes de variáveis legíveis) não existe dentro do
  HTML. `js/app.js` foi apenas reformatado; `src-referencia/app-codigo.js` isola
  a parte que é do projeto (sem o React).
- Para editar com conforto, o ideal é recriar o projeto num setup Vite + React e
  migrar o conteúdo de `src-referencia/app-codigo.js`.
- Mantenha as pastas juntas: o CSS e o JS referenciam as imagens por caminho relativo.
