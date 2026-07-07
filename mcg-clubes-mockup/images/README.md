# Imagens

Este mockup usa **placeholders coloridos gerados via SVG** diretamente no
`js/main.js` (função `placeholderImagem`), por isso funciona sem qualquer
ficheiro de imagem real e sem servidor.

Para usar imagens reais, coloca aqui os ficheiros com estes nomes:

- `padel.jpg`
- `musicos.jpg`
- `runners.jpg`
- `futebol.jpg`
- `voluntariado.jpg`
- `bike.jpg`

Depois, em `js/main.js`, na função `srcImagem`, troca a linha do placeholder por:

```js
return "images/" + nomeFicheiro;
```
