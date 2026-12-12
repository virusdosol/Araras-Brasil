// Acesso à API pública do GBIF (sem chave).
const GBIF = "https://api.gbif.org/v1";

async function buscarChaveTaxon(nomeCientifico) {
  const r = await fetch(`${GBIF}/species/match?name=${encodeURIComponent(nomeCientifico)}`);
  if (!r.ok) throw new Error(`GBIF respondeu ${r.status} ao buscar ${nomeCientifico}`);
  const dados = await r.json();
  if (!dados.usageKey) throw new Error(`Espécie não encontrada: ${nomeCientifico}`);
  return dados.usageKey;
}

const esperar = ms => new Promise(res => setTimeout(res, ms));

async function pedirPagina(url, tentativas = 5) {
  for (let i = 1; i <= tentativas; i++) {
    try {
      const r = await fetch(url);
      if (r.ok) return r.json();
      if (r.status !== 429 && r.status < 500) throw new Error(`GBIF respondeu ${r.status}`);
    } catch (e) {
      if (i === tentativas) throw e;
    }
    await esperar(1000 * i * i); // espera mais a cada tentativa (1s, 4s, 9s...)
  }
  throw new Error("Falha ao consultar o GBIF após várias tentativas");
}

// Acrescenta em "lista" todos os registros com coordenadas no Brasil desde CONFIG.anoInicial.
// Se uma página falhar de vez, o que já foi baixado continua na lista e o erro é lançado.
async function buscarOcorrencias(chaveTaxon, lista, onProgresso) {
  const anoFinal = new Date().getFullYear();
  let offset = 0;

  while (true) {
    const params = new URLSearchParams({
      taxonKey: chaveTaxon,
      country: CONFIG.pais,
      hasCoordinate: "true",
      hasGeospatialIssue: "false",
      year: `${CONFIG.anoInicial},${anoFinal}`,
      limit: CONFIG.tamanhoPagina,
      offset
    });
    ["HUMAN_OBSERVATION", "OBSERVATION", "MACHINE_OBSERVATION", "PRESERVED_SPECIMEN", "MATERIAL_SAMPLE"]
      .forEach(b => params.append("basisOfRecord", b));

    const pagina = await pedirPagina(`${GBIF}/occurrence/search?${params}`);

    for (const o of pagina.results) {
      lista.push({
        id: o.key,
        lat: o.decimalLatitude,
        lng: o.decimalLongitude,
        data: o.eventDate ? o.eventDate.slice(0, 10) : (o.year || ""),
        local: o.locality || "",
        estado: o.stateProvince || "",
        tipo: o.basisOfRecord || ""
      });
    }

    if (onProgresso) onProgresso(lista.length);
    offset += CONFIG.tamanhoPagina;
    if (pagina.endOfRecords || !pagina.results.length) break;
    if (offset >= CONFIG.limiteOffset) break;
    await esperar(150); // pausa curta para não sobrecarregar a API
  }
}
