// === Dane terytoriów (odczytane z mapy) ===
const territories = [
  { id: "ustasz", name: "Ustasz", wasal: true, x: 0.18, y: 0.12 },
  { id: "larysz", name: "Larysz", wasal: true, x: 0.08, y: 0.22 },
  { id: "kikut", name: "Kikut", wasal: true, x: 0.06, y: 0.30 },
  { id: "puli", name: "Puli", wasal: true, x: 0.12, y: 0.32 },
  { id: "preusso", name: "Preusso", wasal: true, x: 0.18, y: 0.26 },
  { id: "eliasz", name: "Eliasz", wasal: true, x: 0.32, y: 0.15 },
  { id: "karolas", name: "Karolas", wasal: true, x: 0.32, y: 0.32 },
  { id: "mama-karolasa", name: "Mama karolasa", wasal: true, x: 0.48, y: 0.06 },
  { id: "deresz", name: "Deresz", wasal: true, x: 0.52, y: 0.12 },
  { id: "alphazetus", name: "Alphazetus", wasal: true, x: 0.58, y: 0.14 },
  { id: "ash", name: "Ash", wasal: true, x: 0.62, y: 0.10 },
  { id: "wiocetr", name: "Wiocetr", wasal: true, x: 0.68, y: 0.10 },
  { id: "sylwester", name: "Sylwester", wasal: true, x: 0.62, y: 0.18 },
  { id: "ratajczak", name: "Ratajczak", wasal: true, x: 0.68, y: 0.18 },
  { id: "wolincz", name: "Wolincz", wasal: true, x: 0.72, y: 0.22 },
  { id: "mentzen", name: "Mentzen", wasal: true, x: 0.70, y: 0.28 },
  { id: "hakerzy", name: "Hakerzy", wasal: true, x: 0.66, y: 0.30 },
  { id: "rusprince", name: "RusPrince", wasal: false, x: 0.48, y: 0.28 },
  { id: "moggis", name: "Moggis", wasal: true, x: 0.92, y: 0.12 },
  { id: "meromayo", name: "Meromayo", wasal: false, x: 0.85, y: 0.22 },
  { id: "tymek", name: "Tymek", wasal: true, x: 0.95, y: 0.28 },
  { id: "duez", name: "Duez", wasal: true, x: 0.95, y: 0.36 },
  { id: "ela-gavin", name: "Ela Gavin", wasal: true, x: 0.85, y: 0.45 },
  { id: "julunik", name: "Julunik", wasal: false, x: 0.08, y: 0.52 },
  { id: "klisza", name: "Klisza", wasal: true, x: 0.20, y: 0.48 },
  { id: "lenusia", name: "Lenusia", wasal: true, x: 0.20, y: 0.54 },
  { id: "zjarany", name: "Zjarany", wasal: true, x: 0.20, y: 0.60 },
  { id: "piotrek", name: "Piotrek", wasal: false, x: 0.30, y: 0.52 },
  { id: "mizo", name: "Mizo", wasal: true, x: 0.48, y: 0.42 },
  { id: "ariru", name: "Ariru", wasal: true, x: 0.45, y: 0.52 },
  { id: "kreo", name: "Kreo", wasal: true, x: 0.52, y: 0.52 },
  { id: "bulgaria", name: "Bulgaria", wasal: true, x: 0.45, y: 0.60 },
  { id: "velesyn", name: "Velesyn", wasal: true, x: 0.55, y: 0.58 },
  { id: "vadim", name: "Vadim", wasal: true, x: 0.68, y: 0.55 },
  { id: "weeda", name: "Weeda", wasal: false, x: 0.72, y: 0.68 },
  { id: "franckowiak", name: "Franckowiak", wasal: true, x: 0.82, y: 0.78 },
  { id: "hodziak", name: "Hodziak", wasal: true, x: 0.28, y: 0.68 },
  { id: "gavin-nowin", name: "Gavin Nowin", wasal: false, x: 0.32, y: 0.78 },
  { id: "czopriko", name: "Czopriko", wasal: true, x: 0.48, y: 0.72 },
  { id: "tosta", name: "Tośta", wasal: true, x: 0.48, y: 0.78 },
  { id: "stara-tosta", name: "Stara tośta", wasal: true, x: 0.48, y: 0.84 },
  { id: "nahida", name: "Nahida", wasal: true, x: 0.35, y: 0.88 },
  { id: "babcia-nahidy", name: "Babcia nahidy", wasal: true, x: 0.42, y: 0.92 },
  { id: "cumell", name: "Cumell", wasal: true, x: 0.15, y: 0.90 },
  { id: "adi", name: "Adi", wasal: true, x: 0.08, y: 0.95 },
  { id: "wiktor", name: "Wiktor", wasal: true, x: 0.18, y: 0.94 },
  { id: "makondo", name: "Makondo", wasal: true, x: 0.18, y: 0.98 },
  { id: "czun", name: "Czun", wasal: true, x: 0.25, y: 0.96 },
  { id: "deginuek", name: "Deginuek", wasal: true, x: 0.32, y: 0.96 },
  { id: "niko", name: "Niko", wasal: true, x: 0.40, y: 0.98 },
];

// Domy / siedziby stworzone (styl HOI4 + Google)
const houses = [
  { name: "Dwór Karola", owner: "Karolas", x: 0.33, y: 0.34, desc: "Główna siedziba – kamienny dwór z wieżyczką i dziedzińcem." },
  { name: "Chatka Eliasz", owner: "Eliasz", x: 0.30, y: 0.16, desc: "Drewniana chatka myśliwska wśród północnych lasów." },
  { name: "Zamek RusPrince", owner: "RusPrince", x: 0.50, y: 0.30, desc: "Centralny zamek z wysokimi murami – punkt strategiczny." },
  { name: "Willa Piotrek", owner: "Piotrek", x: 0.32, y: 0.54, desc: "Nowoczesna willa z ogrodem i widokiem na okolicę." },
  { name: "Osada Mizo", owner: "Mizo", x: 0.49, y: 0.44, desc: "Mała osada handlowa przy głównym szlaku." },
  { name: "Fort Gavin Nowin", owner: "Gavin Nowin", x: 0.34, y: 0.80, desc: "Fortyfikowany fort strzegący południowych granic." },
  { name: "Dom Nahidy", owner: "Nahida", x: 0.36, y: 0.89, desc: "Przytulny dom rodzinny z ogrodem ziół." },
  { name: "Strażnica Meromayo", owner: "Meromayo", x: 0.86, y: 0.24, desc: "Wysoka strażnica obserwacyjna na wschodzie." },
  { name: "Port Weeda", owner: "Weeda", x: 0.74, y: 0.70, desc: "Mały port rzeczny z magazynami i przystanią." },
  { name: "Chatka Julunik", owner: "Julunik", x: 0.10, y: 0.55, desc: "Odosobniona chatka na zachodnich rubieżach." },
  { name: "Siedziba Hakerów", owner: "Hakerzy", x: 0.67, y: 0.31, desc: "Ukryta baza w terenie górzystym." },
  { name: "Dworek Ela Gavin", owner: "Ela Gavin", x: 0.86, y: 0.48, desc: "Elegancki dworek z widokiem na wschodnie tereny." },
];

// === Mapa ===
const imgW = 1600;
const imgH = 1200;
const bounds = [[0, 0], [imgH, imgW]];

const map = L.map("map", {
  crs: L.CRS.Simple,
  minZoom: -1.8,
  maxZoom: 3.5,
  zoomSnap: 0.25,
  zoomDelta: 0.5,
  attributionControl: true,
  zoomControl: true,
});

// Całkowicie nowa mapa: teren + domy + granice + nazwy
const image = L.imageOverlay("mapa_new.png", bounds, {
  opacity: 1,
  interactive: false,
}).addTo(map);

map.fitBounds(bounds);
map.setMaxBounds(bounds.pad(0.12));

// ===== Warstwa etykiet (opcjonalne podświetlenia – mapa już ma nazwy) =====
const labelLayer = L.layerGroup(); // nie dodajemy domyślnie, mapa ma własne etykiety
let labelsVisible = false;

// ===== Warstwa siedzib =====
const houseLayer = L.layerGroup().addTo(map);
let housesVisible = true;

function createHouseIcon() {
  return L.divIcon({
    className: "house-marker",
    html: '<div class="house-pin"></div>',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -34],
  });
}

houses.forEach((h) => {
  const lat = imgH * (1 - h.y);
  const lng = imgW * h.x;
  L.marker([lat, lng], { icon: createHouseIcon() })
    .bindPopup(`
      <div style="min-width:180px">
        <strong style="font-size:14px">${h.name}</strong><br>
        <span style="color:#1a73e8;font-size:12px;font-weight:500">${h.owner}</span><br>
        <span style="font-size:12px;color:#5f6368;line-height:1.4">${h.desc}</span>
      </div>
    `)
    .on("click", () => {
      showInfo(h.name, h.owner, h.desc);
    })
    .addTo(houseLayer);
});

// ===== Sidebar =====
const listEl = document.getElementById("territory-list");
const searchEl = document.getElementById("search");

function renderList(filter = "") {
  const q = filter.toLowerCase().trim();
  listEl.innerHTML = "";
  territories
    .filter((t) => t.name.toLowerCase().includes(q))
    .sort((a, b) => a.name.localeCompare(b.name, "pl"))
    .forEach((t) => {
      const li = document.createElement("li");
      li.dataset.id = t.id;
      li.innerHTML = `
        <span>${t.name}</span>
        <span class="badge ${t.wasal ? "" : "free"}">${t.wasal ? "wasal" : "wolne"}</span>
      `;
      li.addEventListener("click", () => focusTerritory(t));
      listEl.appendChild(li);
    });
}

function focusTerritory(t) {
  const lat = imgH * (1 - t.y);
  const lng = imgW * t.x;
  map.setView([lat, lng], 1.6, { animate: true });

  document.querySelectorAll(".territory-list li").forEach((el) => {
    el.classList.toggle("active", el.dataset.id === t.id);
  });

  const status = t.wasal ? "Terytorium wasalne" : "Terytorium wolne / niezależne";
  showInfo(t.name, status, "Kliknij siedziby (pinezki) w okolicy, aby zobaczyć szczegóły budynków.");
}

function showInfo(title, owner, desc) {
  document.getElementById("info-title").textContent = title;
  document.getElementById("info-owner").textContent = owner || "";
  document.getElementById("info-desc").textContent = desc || "";
  document.getElementById("info-panel").classList.remove("hidden");
}

document.getElementById("close-info").addEventListener("click", () => {
  document.getElementById("info-panel").classList.add("hidden");
});

searchEl.addEventListener("input", (e) => renderList(e.target.value));

// ===== Przyciski =====
document.getElementById("btn-reset").addEventListener("click", () => {
  map.fitBounds(bounds, { animate: true });
  document.getElementById("info-panel").classList.add("hidden");
  document.querySelectorAll(".territory-list li").forEach((el) => el.classList.remove("active"));
});

document.getElementById("btn-toggle-sidebar").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

const btnHouses = document.getElementById("btn-toggle-houses");
btnHouses.addEventListener("click", () => {
  housesVisible = !housesVisible;
  btnHouses.classList.toggle("active", housesVisible);
  if (housesVisible) map.addLayer(houseLayer);
  else map.removeLayer(houseLayer);
});

const btnLabels = document.getElementById("btn-toggle-labels");
btnLabels.addEventListener("click", () => {
  labelsVisible = !labelsVisible;
  btnLabels.classList.toggle("active", labelsVisible);
  if (labelsVisible) map.addLayer(labelLayer);
  else map.removeLayer(labelLayer);
});

// Start
renderList();
map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" style="color:#1a73e8">Leaflet</a>');
