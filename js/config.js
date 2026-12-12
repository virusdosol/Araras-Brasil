// Configurações gerais.
const CONFIG = {
  pais: "BR",
  anoInicial: new Date().getFullYear() - 160, // últimos 160 anos
  tamanhoPagina: 300,                          // máximo por requisição na API do GBIF
  limiteOffset: 100000,                        // limite de paginação da API do GBIF
  centroInicial: [-14.5, -52],
  zoomInicial: 4
};
