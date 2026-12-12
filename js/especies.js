// Conteúdo de cada espécie. Para editar textos, mexa só neste arquivo.
const commons = nome => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(nome)}?width=900`;
const paginaArquivo = nome => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(nome.replace(/ /g, "_"))}`;

const ESPECIES = [
  {
    id: "caninde",
    nomePopular: "Arara-canindé",
    cientifico: "Ara ararauna",
    cor: "#f5c518",
    foto: {
      url: commons("Blue-and-yellow Macaw (Ara ararauna) -9.jpg"),
      pagina: paginaArquivo("Blue-and-yellow Macaw (Ara ararauna) -9.jpg"),
      credito: "Wikimedia Commons"
    },
    resumo: "A arara mais conhecida do Brasil, azul nas costas e amarela no peito. É uma das que mais toleram a presença humana e aparece em praças e parques urbanos.",
    ficha: [
      ["Tamanho", "Cerca de 85 cm"],
      ["Peso", "Cerca de 1 kg"],
      ["Conservação", "Pouco preocupante (IUCN)"],
      ["Onde vive", "Norte, Centro-Oeste, Nordeste e Sudeste"]
    ],
    curiosidades: [
      "Forma casais de longa duração, e os dois cuidam dos filhotes.",
      "Em cativeiro pode viver mais de 50 anos.",
      "Um dos poucos psitacídeos que se adaptam bem a cidades, usando árvores e comida de praças."
    ],
    estudos: [
      { texto: "Estudo de 2024 sobre a dieta de araras-canindés nativas e reintroduzidas na área urbana de Ilha Solteira (SP).", fonte: "UFMS, 2024" },
      { texto: "Pesquisa de 2026 sobre a alimentação oferecida por visitantes em uma praça urbana e os riscos para as aves.", fonte: "UNESP, 2026" },
      { texto: "Trabalho no Parque Nacional das Emas (GO) mostrou que as araras buscam frutos de cerrado aberto, cuja oferta muda ao longo do ano.", fonte: "SciELO Brasil" }
    ],
    alimentacao: "É quase totalmente vegetariana: sementes, castanhas, frutos e flores. No cerrado, come com destaque os frutos de cajuzinho-do-cerrado (Anacardium humile). Em cidades, a comida oferecida por pessoas é um risco à saúde das aves, por isso o ideal é não alimentá-las.",
    fontes: "UFMS (2024), UNESP (2026), SciELO Brasil, UFU (2025)"
  },
  {
    id: "vermelha",
    nomePopular: "Arara-vermelha",
    cientifico: "Ara chloropterus",
    cor: "#d62828",
    foto: {
      url: commons("Red-and-green macaw (Ara chloropterus) juvenile.JPG"),
      pagina: paginaArquivo("Red-and-green macaw (Ara chloropterus) juvenile.JPG"),
      credito: "Wikimedia Commons"
    },
    resumo: "Cabeça e ombros vermelhos, asas verdes. Vive na Amazônia e em áreas de cerrado, onde as populações sofrem com a perda de habitat.",
    ficha: [
      ["Tamanho", "Cerca de 90 cm"],
      ["Peso", "Cerca de 1 kg"],
      ["Conservação", "Pouco preocupante (IUCN)"],
      ["Onde vive", "Amazônia e cerrado (inclui MS e MT)"]
    ],
    curiosidades: [
      "O nome científico chloropterus vem do grego e significa 'asa verde'.",
      "Não confunda com a arara-vermelha-pequena (Ara macao, ou araracanga), que tem o corpo predominantemente vermelho-vivo.",
      "Em barreiros da Amazônia, bandos comem argila, possivelmente para neutralizar substâncias presentes em frutos e sementes."
    ],
    estudos: [
      { texto: "Estudo no cerrado de Mato Grosso do Sul relacionou a dieta da espécie com a oferta de alimento em um mosaico de habitats.", fonte: "SciELO Brasil" },
      { texto: "Tese de 2024 mostrou que diferenças de comportamento entre indivíduos afetam o treinamento antes da soltura.", fonte: "UESC, 2024" },
      { texto: "Análise de 2026, ainda em pré-publicação, sobre a genética e a demografia das três espécies de Ara de ampla distribuição.", fonte: "bioRxiv, 2026" }
    ],
    alimentacao: "Come principalmente frutos, sementes e castanhas, incluindo as de palmeiras. Também visita barreiros de argila, comportamento que ajuda a digestão de alimentos com toxinas naturais.",
    fontes: "SciELO Brasil, UESC (2024), bioRxiv (2026)"
  },
  {
    id: "azul",
    nomePopular: "Arara-azul",
    cientifico: "Anodorhynchus hyacinthinus",
    cor: "#1f5eff",
    foto: {
      url: commons("Hyacinth macaw (Anodorhynchus hyacinthinus) in flight.JPG"),
      pagina: paginaArquivo("Hyacinth macaw (Anodorhynchus hyacinthinus) in flight.JPG"),
      credito: "Wikimedia Commons"
    },
    resumo: "A maior psitacídeo voadora do mundo, toda azul-cobalto, com uma faixa amarela no bico e ao redor dos olhos. Vive no Pantanal e no cerrado.",
    ficha: [
      ["Tamanho", "Até 1 metro"],
      ["Peso", "Cerca de 1,5 kg"],
      ["Conservação", "Vulnerável (IUCN)"],
      ["Onde vive", "Pantanal e cerrado do Centro-Oeste"]
    ],
    curiosidades: [
      "Entre 1990 e 2018, a população no Pantanal cresceu de cerca de 2.500 para 6.000 indivíduos, segundo o Projeto Arara-Azul.",
      "Faz ninhos em cavidades de árvores e em paredões rochosos, locais que pode usar por muitos anos.",
      "Já foi muito capturada para o comércio de animais, um dos motivos do declínio da espécie."
    ],
    estudos: [
      { texto: "Pesquisa de longo prazo, com cerca de 30 anos de dados, identificou filhotes menores em alguns casos, possivelmente ligados ao desmatamento e às queimadas.", fonte: "Pesquisadores brasileiros, Neiva Guedes et al." },
      { texto: "O mesmo estudo apontou que a queda na produção da palmeira acuri, uma de suas principais fontes de alimento, prejudica a reprodução.", fonte: "Neiva Guedes et al." }
    ],
    alimentacao: "Quase exclusivamente sementes de palmeiras, como acuri e bocaiúva. A casca é tão dura que só um bico forte consegue quebrá-la. Por isso, a sobrevivência da espécie depende da preservação dessas palmeiras.",
    fontes: "Projeto Arara-Azul, pesquisa de longo prazo (Neiva Guedes et al.)"
  }
];
