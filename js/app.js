const $ = s => document.querySelector(s);

/* ---------- Mapa e bases ---------- */

const LIMITES_BRASIL = [[-34, -74], [5.5, -34]];
const AREA_PERMITIDA = [[-42, -85], [12, -25]]; // Brasil com uma margem em volta
const mapa = L.map("mapa", {
  preferCanvas: true, minZoom: 3, maxZoom: 18, zoomControl: false,
  maxBounds: AREA_PERMITIDA, maxBoundsViscosity: 1.0
});
mapa.fitBounds(LIMITES_BRASIL);
L.control.zoom({ position: "bottomright" }).addTo(mapa);

const baseRuas = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
  { maxZoom: 18, maxNativeZoom: 17, attribution: "Tiles &copy; Esri" });
const baseOSM = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  { maxZoom: 18, maxNativeZoom: 17, attribution: "&copy; OpenStreetMap" });
const baseSatelite = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  { maxZoom: 18, maxNativeZoom: 17, attribution: "Tiles &copy; Esri" });

baseRuas.addTo(mapa);
L.control.layers({ "Mapa": baseRuas, "OpenStreetMap": baseOSM, "Satélite": baseSatelite }, null, { position: "bottomleft" }).addTo(mapa);

function enquadrar() { mapa.invalidateSize(); mapa.fitBounds(LIMITES_BRASIL); }
window.addEventListener("load", () => setTimeout(enquadrar, 200));
setTimeout(enquadrar, 500);
window.addEventListener("resize", () => mapa.invalidateSize());

/* ---------- Estado ---------- */

const registros = {};        // id -> lista de registros
const camadasInd = {};       // id -> L.layerGroup de pontos
const camadasArea = {};      // id -> L.layerGroup de células
const visivel = Object.fromEntries(ESPECIES.map(e => [e.id, true]));
const estado = { aba: ESPECIES[0].id, modo: "individuos", tamanho: 0.5 };

const TIPOS = {
  HUMAN_OBSERVATION: "Observação",
  OBSERVATION: "Observação",
  MACHINE_OBSERVATION: "Registro automático",
  PRESERVED_SPECIMEN: "Espécime de coleção",
  MATERIAL_SAMPLE: "Amostra"
};

const ICONES = {
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>',
  flask: '<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/></svg>',
  leaf: '<svg viewBox="0 0 24 24"><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15"/><path d="M5 19l7-7"/></svg>'
};

function esc(t) {
  return String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
const fmt = n => n.toLocaleString("pt-BR");

/* ---------- Abas e cards ---------- */

function renderAbas() {
  $("#abas").innerHTML = ESPECIES.map(e => `
    <button type="button" role="tab" id="aba-${e.id}" aria-controls="cards"
      aria-selected="${e.id === estado.aba}" data-id="${e.id}" style="--cor:${e.cor}">
      <span class="dot"></span>
      <strong>${esc(e.nomePopular.replace("Arara-", ""))}</strong>
      <small id="cnt-${e.id}">…</small>
    </button>`).join("");
  $("#abas").querySelectorAll("button").forEach(b => b.addEventListener("click", () => selecionarAba(b.dataset.id)));
}

function selecionarAba(id) {
  estado.aba = id;
  document.querySelectorAll("#abas button").forEach(b => b.setAttribute("aria-selected", b.dataset.id === id));
  renderCard();
}

function renderCard() {
  const e = ESPECIES.find(x => x.id === estado.aba);
  const n = registros[e.id] ? fmt(registros[e.id].length) : "…";

  $("#cards").innerHTML = `
    <article class="card" style="--cor:${e.cor}">
      <figure class="foto">
        <img src="${e.foto.url}" alt="${esc(e.nomePopular)} em foto" loading="lazy"
          onerror="this.closest('.foto').classList.add('sem-foto')">
        <figcaption>Foto: <a href="${e.foto.pagina}" target="_blank" rel="noopener">${esc(e.foto.credito)}</a></figcaption>
      </figure>

      <div class="cabecalho">
        <h2>${esc(e.nomePopular)}</h2>
        <p class="cient">${esc(e.cientifico)}</p>
        <p class="resumo">${esc(e.resumo)}</p>
      </div>

      <label class="chave-mapa">
        <input type="checkbox" id="chk-mapa" ${visivel[e.id] ? "checked" : ""}>
        <span>Mostrar no mapa</span>
        <span class="contador" id="contador-card">${n} registros</span>
      </label>

      <dl class="ficha">
        ${e.ficha.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
      </dl>

      <section class="bloco">
        <h3>${ICONES.spark} Curiosidades</h3>
        <ul>${e.curiosidades.map(c => `<li>${esc(c)}</li>`).join("")}</ul>
      </section>

      <section class="bloco">
        <h3>${ICONES.flask} Estudos recentes</h3>
        <ul>${e.estudos.map(s => `<li>${esc(s.texto)}<small>${esc(s.fonte)}</small></li>`).join("")}</ul>
      </section>

      <section class="bloco">
        <h3>${ICONES.leaf} Alimentação</h3>
        <p>${esc(e.alimentacao)}</p>
      </section>

      <p class="fontes">Fontes: ${esc(e.fontes)}</p>
    </article>`;

  $("#chk-mapa").addEventListener("change", ev => definirVisivel(e.id, ev.target.checked));
}

/* ---------- Camadas do mapa ---------- */

function popupIndividuo(e, o) {
  const linhas = [];
  if (o.data) linhas.push(`<dt>Data</dt><dd>${esc(o.data)}</dd>`);
  if (o.estado) linhas.push(`<dt>Estado</dt><dd>${esc(o.estado)}</dd>`);
  if (o.local) linhas.push(`<dt>Local</dt><dd>${esc(o.local)}</dd>`);
  if (o.tipo) linhas.push(`<dt>Tipo</dt><dd>${esc(TIPOS[o.tipo] || o.tipo)}</dd>`);
  return `<div class="popup">
    <h2>${esc(e.nomePopular)}</h2>
    <p class="cient">${esc(e.cientifico)}</p>
    <dl>${linhas.join("")}</dl>
    <a href="https://www.gbif.org/occurrence/${o.id}" target="_blank" rel="noopener">Ver registro no GBIF →</a>
  </div>`;
}

function construirIndividuos(e) {
  const grupo = L.layerGroup();
  for (const o of registros[e.id]) {
    L.circleMarker([o.lat, o.lng], {
      radius: 5, color: "#ffffff", weight: 1, fillColor: e.cor, fillOpacity: 0.9
    }).bindPopup(popupIndividuo(e, o)).addTo(grupo);
  }
  return grupo;
}

function construirAreas(e, tam) {
  const grupo = L.layerGroup();
  const celulas = new Map();
  for (const o of registros[e.id]) {
    const chave = Math.floor(o.lat / tam) + "," + Math.floor(o.lng / tam);
    celulas.set(chave, (celulas.get(chave) || 0) + 1);
  }
  const maximo = Math.max(1, ...celulas.values());

  for (const [chave, n] of celulas) {
    const [i, j] = chave.split(",").map(Number);
    const intensidade = Math.sqrt(n / maximo);
    L.rectangle([[i * tam, j * tam], [(i + 1) * tam, (j + 1) * tam]], {
      color: e.cor, weight: 0.6, opacity: 0.8,
      fillColor: e.cor, fillOpacity: 0.2 + 0.55 * intensidade
    }).bindPopup(`<div class="popup">
        <h2>${esc(e.nomePopular)}</h2>
        <p class="cient">${esc(e.cientifico)}</p>
        <dl><dt>Registros</dt><dd>${fmt(n)} nesta área</dd></dl>
      </div>`).addTo(grupo);
  }
  return grupo;
}

function atualizarMapa() {
  for (const e of ESPECIES) {
    if (!registros[e.id]) continue;
    for (const g of [camadasInd[e.id], camadasArea[e.id]]) {
      if (g && mapa.hasLayer(g)) mapa.removeLayer(g);
    }
    if (!visivel[e.id]) continue;

    if (estado.modo === "individuos") {
      camadasInd[e.id] = camadasInd[e.id] || construirIndividuos(e);
      camadasInd[e.id].addTo(mapa);
    } else {
      camadasArea[e.id] = camadasArea[e.id] || construirAreas(e, estado.tamanho);
      camadasArea[e.id].addTo(mapa);
    }
  }
}

function definirModo(modo) {
  estado.modo = modo;
  $("#btn-individuos").classList.toggle("ativo", modo === "individuos");
  $("#btn-individuos").setAttribute("aria-pressed", modo === "individuos");
  $("#btn-areas").classList.toggle("ativo", modo === "areas");
  $("#btn-areas").setAttribute("aria-pressed", modo === "areas");
  $("#tamanho-celula").classList.toggle("escondido", modo !== "areas");
  atualizarMapa();
}

$("#btn-individuos").addEventListener("click", () => definirModo("individuos"));
$("#btn-areas").addEventListener("click", () => definirModo("areas"));

$("#tamanho-celula").addEventListener("change", ev => {
  estado.tamanho = Number(ev.target.value);
  for (const id of Object.keys(camadasArea)) {
    if (mapa.hasLayer(camadasArea[id])) mapa.removeLayer(camadasArea[id]);
    delete camadasArea[id];
  }
  atualizarMapa();
});

/* ---------- Minha localização ---------- */

let camadaEu = null;

function mostrarOndeEstou() {
  const botao = $("#btn-localizar");
  const aviso = $("#status-local");
  aviso.classList.remove("erro");
  aviso.textContent = "";

  if (!("geolocation" in navigator)) {
    aviso.textContent = "Este navegador não oferece localização.";
    aviso.classList.add("erro");
    return;
  }

  botao.disabled = true;
  aviso.textContent = "Buscando sua posição…";

  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude, longitude, accuracy } = pos.coords;
      const ponto = [latitude, longitude];

      if (camadaEu) mapa.removeLayer(camadaEu);
      const precisao = L.circle(ponto, {
        radius: accuracy, color: "#f1ead9", weight: 1,
        fillColor: "#f1ead9", fillOpacity: 0.15, interactive: false
      });
      const marcador = L.circleMarker(ponto, {
        radius: 8, color: "#0d1812", weight: 3, fillColor: "#ffffff", fillOpacity: 1
      }).bindPopup(`<div class="popup"><h2>Você está aqui</h2><p class="cient">Precisão de cerca de ${fmt(Math.round(accuracy))} m</p></div>`);
      camadaEu = L.layerGroup([precisao, marcador]).addTo(mapa);

      mapa.fitBounds(precisao.getBounds(), { maxZoom: 10 });
      marcador.openPopup();
      aviso.textContent = "Sua localização está marcada no mapa.";
      botao.disabled = false;
    },
    erro => {
      let msg = erro.code === 1
        ? "A localização foi bloqueada pelo navegador."
        : erro.code === 2
          ? "Não foi possível determinar sua posição agora."
          : "A busca demorou demais. Tente de novo.";

      if (location.protocol === "file:") {
        msg += " Arquivos abertos direto do computador costumam ser bloqueados. Abra a página pelo GitHub Pages ou por um servidor local.";
      }
      aviso.textContent = msg;
      aviso.classList.add("erro");
      botao.disabled = false;
    },
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
  );
}

$("#btn-localizar").addEventListener("click", mostrarOndeEstou);

/* ---------- Filtros por cor ---------- */

function renderFiltros() {
  $("#filtros").innerHTML = ESPECIES.map(e => `
    <button type="button" class="filtro" data-id="${e.id}" aria-pressed="${visivel[e.id]}" style="--cor:${e.cor}"
      title="Mostrar ou ocultar ${esc(e.nomePopular)}">
      <span class="dot"></span>${esc(e.nomePopular)}
    </button>`).join("");
  $("#filtros").querySelectorAll(".filtro").forEach(b =>
    b.addEventListener("click", () => definirVisivel(b.dataset.id, !visivel[b.dataset.id])));
}

function definirVisivel(id, valor) {
  visivel[id] = valor;
  const b = document.querySelector(`.filtro[data-id="${id}"]`);
  if (b) b.setAttribute("aria-pressed", valor);
  const chk = $("#chk-mapa");
  if (chk && estado.aba === id) chk.checked = valor;
  atualizarMapa();
}

/* ---------- Carga dos dados ---------- */

const erros = {};
const pendentes = new Set();
let timerMapa = null;

// Agrupa atualizações do mapa para não redesenhar a cada página baixada.
function agendarMapa(e) {
  pendentes.add(e.id);
  clearTimeout(timerMapa);
  timerMapa = setTimeout(() => {
    for (const id of pendentes) {
      for (const g of [camadasInd[id], camadasArea[id]]) if (g && mapa.hasLayer(g)) mapa.removeLayer(g);
      delete camadasInd[id];
      delete camadasArea[id];
    }
    pendentes.clear();
    atualizarMapa();
  }, 500);
}

function atualizarContagem(e, n) {
  const aba = $(`#cnt-${e.id}`);
  if (aba) aba.textContent = fmt(n);
  if (estado.aba === e.id) {
    const c = $("#contador-card");
    if (c) c.textContent = `${fmt(n)} registros`;
  }
}

async function carregarEspecie(e) {
  const lista = [];
  registros[e.id] = lista; // já disponível para o mapa conforme as páginas chegam
  try {
    const chave = await buscarChaveTaxon(e.cientifico);
    await buscarOcorrencias(chave, lista, n => { atualizarContagem(e, n); agendarMapa(e); });
  } catch (err) {
    erros[e.id] = err;
    console.error(e.nomePopular, err);
  }
  atualizarContagem(e, lista.length);
  agendarMapa(e);
}

async function iniciar() {
  renderAbas();
  renderCard();
  renderFiltros();

  await Promise.all(ESPECIES.map(carregarEspecie));

  const total = ESPECIES.reduce((s, e) => s + (registros[e.id] || []).length, 0);
  const falhas = ESPECIES.filter(e => erros[e.id]);
  const status = $("#status");

  if (falhas.length) {
    status.textContent = `${fmt(total)} registros carregados. Não foi possível completar: ${falhas.map(f => f.nomePopular).join(", ")}. Recarregue a página para tentar de novo.`;
    status.classList.add("erro");
  } else {
    status.textContent = `${fmt(total)} registros de ${CONFIG.anoInicial} a ${new Date().getFullYear()}.`;
  }
}

iniciar();
