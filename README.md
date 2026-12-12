# Araras do Brasil

Mapa interativo com as ocorrências de três espécies de arara no Brasil desde 1866:

| Cor | Espécie | Nome científico |
|---|---|---|
| Amarelo | Arara-canindé | *Ara ararauna* |
| Vermelho | Arara-vermelha | *Ara chloropterus* |
| Azul | Arara-azul | *Anodorhynchus hyacinthinus* |

Os registros vêm em tempo real da API pública do [GBIF](https://www.gbif.org), sem chave de acesso.

## Estrutura

```
index.html        página principal
css/style.css     visual e layout
js/config.js      configurações gerais (período, paginação)
js/especies.js    textos, fichas, curiosidades, estudos e fotos de cada espécie
js/gbif.js        acesso à API do GBIF
js/app.js         mapa, abas, cards e localização
```

## Recursos

- **Abas por espécie**: ficha técnica, curiosidades, estudos recentes e alimentação.
- **Indivíduos ou áreas**: alterne pelos ícones no canto superior direito. No modo áreas, o tamanho da célula é ajustável.
- **Mostrar no mapa**: cada espécie pode ser ocultada pelo card.
- **Minha localização**: botão com ícone de mira. Funciona em HTTPS (GitHub Pages) ou em servidor local.

## Publicar no GitHub Pages

1. Envie os arquivos para a raiz do repositório.
2. Em **Settings > Pages**, escolha a branch `main` e a pasta `/ (root)`.

Para testar localmente: `python -m http.server` e abra `http://localhost:8000`.

## Observações

- Registros sem ano não entram no filtro de período.
- Os dados de ciência cidadã podem incluir aves soltas ou de criadouro fora da área natural.
- Fotos: Wikimedia Commons, com crédito e link para o arquivo original em cada card.
