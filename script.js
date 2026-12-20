// База домов района с реальной геометрией (SVG paths: прямоугольники, Г-, П-образные корпуса)
const DISTRICT_BUILDINGS = [
  // Квартал 1 (Северо-Запад)
  { id: 'b1', address: 'Северная ул., 12', path: 'M 95 110 H 195 V 150 H 135 V 225 H 95 Z' }, // Г-образный
  { id: 'b2', address: 'Северная ул., 14', path: 'M 155 170 H 225 V 220 H 155 Z' },
  { id: 'b3', address: 'ул. Ленина, 3', path: 'M 280 110 H 365 V 245 H 325 V 150 H 280 Z' }, // Г-образный
  { id: 'b4', address: 'ул. Ленина, 5', path: 'M 280 275 H 365 V 365 H 280 Z' },
  { id: 'b5', address: 'Западный пер., 4', path: 'M 95 265 H 220 V 370 H 180 V 305 H 135 V 370 H 95 Z' }, // П-образный

  // Квартал 2 (Север-Центр)
  { id: 'b6', address: 'ул. Ленина, 2', path: 'M 465 115 H 595 V 160 H 465 Z' },
  { id: 'b7', address: 'ул. Ленина, 4', path: 'M 465 190 H 515 V 320 H 465 Z' },
  { id: 'b8', address: 'Северная ул., 22', path: 'M 625 115 H 715 V 220 H 670 V 155 H 625 Z' }, // Г-образный
  { id: 'b9', address: 'Центральный пр., 1', path: 'M 555 245 H 715 V 370 H 670 V 285 H 555 Z' }, // Г-образный
  { id: 'b10', address: 'Центральный пр., 3', path: 'M 540 315 H 620 V 370 H 540 Z' },

  // Квартал 3 (Север, ниже Северного сквера)
  { id: 'b11', address: 'Центральный пр., 2', path: 'M 810 280 H 930 V 330 H 850 V 380 H 810 Z' },
  { id: 'b12', address: 'Восточная ул., 5', path: 'M 960 280 H 1080 V 375 H 960 V 335 H 1035 V 315 H 960 Z' },

  // Квартал 4 (Северо-Восток — частично в зоне влияния Промзоны №1)
  { id: 'b13', address: 'Восточная ул., 2', path: 'M 1170 115 H 1265 V 210 H 1170 Z' }, // в зоне влияния ТЭЦ
  { id: 'b14', address: 'Восточная ул., 4', path: 'M 1170 240 H 1255 V 365 H 1170 Z' }, // в зоне влияния ТЭЦ
  { id: 'b15', address: 'пр. Мира, 54', path: 'M 1295 315 H 1415 V 375 H 1295 Z' }, // в зоне влияния ТЭЦ
  { id: 'b16', address: 'пр. Мира, 58', path: 'M 1440 310 H 1510 V 375 H 1440 Z' }, // в зоне влияния ТЭЦ

  // Квартал 5 (Запад, справа от Западной рощи)
  { id: 'b17', address: 'пр. Мира, 11', path: 'M 270 470 H 365 V 555 H 270 Z' },
  { id: 'b18', address: 'ул. Ленина, 9', path: 'M 270 580 H 365 V 695 H 320 V 620 H 270 Z' },

  // Квартал 6 (Восток от Центрального парка)
  { id: 'b19', address: 'пр. Мира, 35', path: 'M 815 475 H 920 V 535 H 855 V 605 H 815 Z' },
  { id: 'b20', address: 'Центральный пр., 14', path: 'M 815 630 H 920 V 695 H 815 Z' },
  { id: 'b21', address: 'пр. Мира, 41', path: 'M 980 475 H 1080 V 565 H 980 Z' },
  { id: 'b22', address: 'Восточная ул., 11', path: 'M 980 595 H 1080 V 695 H 1020 V 635 H 980 Z' },

  // Квартал 7 (Восток, середина)
  { id: 'b23', address: 'пр. Мира, 49', path: 'M 1175 475 H 1330 V 545 H 1175 Z' },
  { id: 'b24', address: 'Восточная ул., 16', path: 'M 1365 475 H 1505 V 550 H 1440 V 515 H 1365 Z' },
  { id: 'b25', address: 'Южное ш., 44', path: 'M 1175 615 H 1265 V 695 H 1175 Z' },
  { id: 'b26', address: 'Южное ш., 48', path: 'M 1295 615 H 1495 V 695 H 1440 V 655 H 1295 Z' },

  // Квартал 8 (Юго-Запад — рядом с Промзоной №2)
  { id: 'b27', address: 'Заводская ул., 1', path: 'M 290 785 H 365 V 875 H 290 Z' }, // в зоне влияния завода
  { id: 'b28', address: 'Заводская ул., 3', path: 'M 290 905 H 365 V 1005 H 290 Z' }, // в зоне влияния завода

  // Квартал 9 (Юг-Центр)
  { id: 'b29', address: 'Южное ш., 21', path: 'M 465 795 H 605 V 845 H 510 V 915 H 465 Z' },
  { id: 'b30', address: 'Южное ш., 25', path: 'M 635 795 H 715 V 920 H 635 Z' },
  { id: 'b31', address: 'Южная ул., 10', path: 'M 465 945 H 715 V 1005 H 465 Z' },

  // Квартал 10 (Юг-Восток 1)
  { id: 'b32', address: 'Южное ш., 31', path: 'M 815 795 H 920 V 880 H 815 Z' },
  { id: 'b33', address: 'Южное ш., 35', path: 'M 980 795 H 1085 V 905 H 1040 V 835 H 980 Z' },
  { id: 'b34', address: 'Южная ул., 18', path: 'M 815 915 H 920 V 1005 H 815 Z' },
  { id: 'b35', address: 'Южная ул., 22', path: 'M 980 930 H 1085 V 1005 H 980 Z' },

  // Квартал 11 (Юго-Восток)
  { id: 'b36', address: 'Южное ш., 45', path: 'M 1180 795 H 1345 V 855 H 1180 Z' },
  { id: 'b37', address: 'Южное ш., 49', path: 'M 1380 795 H 1510 V 910 H 1460 V 840 H 1380 Z' },
  { id: 'b38', address: 'Южная ул., 30', path: 'M 1180 885 H 1415 V 1005 H 1365 V 930 H 1230 V 1005 H 1180 Z' }
];

const criteriaIds = ['eco', 'transport', 'infra', 'quiet', 'building'];
const STORAGE_KEY = 'city_district_v3';

// Инициализация состояния: все рейтинги по умолчанию в 0
function loadHousesState() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  return DISTRICT_BUILDINGS.map(b => ({
    ...b,
    scores: saved[b.id]?.scores || { eco: 0, transport: 0, infra: 0, quiet: 0, building: 0 },
    notes: saved[b.id]?.notes || ''
  }));
}

let houses = loadHousesState();
let selectedHouseId = null;

// Элементы DOM
const buildingsLayer = document.getElementById('buildings-layer');
const houseForm = document.getElementById('house-form');
const housesListEl = document.getElementById('houses-list');
const housesCountEl = document.getElementById('houses-count');

function calculateAverage(scores) {
  const sum = Object.values(scores).reduce((acc, val) => acc + Number(val), 0);
  return (sum / 5).toFixed(1);
}

function getScoreVerdict(score) {
  const num = Number(score);
  if (num === 0) return 'Не оценено';
  if (num >= 8.0) return 'Высокий уровень';
  if (num >= 5.0) return 'Средний уровень';
  return 'Низкий уровень';
}

function updateLiveScorePreview() {
  const currentScores = {};
  criteriaIds.forEach(id => {
    const val = document.getElementById(`crit-${id}`).value;
    document.getElementById(`val-${id}`).textContent = val;
    currentScores[id] = Number(val);
  });

  const avg = calculateAverage(currentScores);
  document.getElementById('total-score-badge').textContent = avg;
  document.getElementById('score-verdict').textContent = getScoreVerdict(avg);
}

// Отрисовка домов в SVG
function renderBuildings() {
  buildingsLayer.innerHTML = '';

  houses.forEach(house => {
    const pathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pathEl.setAttribute('d', house.path);
    pathEl.setAttribute('class', `building-shape ${house.id === selectedHouseId ? 'selected' : ''}`);
    pathEl.innerHTML = `<title>${house.address}</title>`;

    pathEl.addEventListener('click', (e) => {
      e.stopPropagation();
      selectHouse(house.id);
    });

    buildingsLayer.appendChild(pathEl);
  });
}

function selectHouse(id) {
  const house = houses.find(h => h.id === id);
  if (!house) return;

  selectedHouseId = id;
  switchTab('rate');

  document.getElementById('house-id').value = house.id;
  document.getElementById('house-address').value = house.address;
  document.getElementById('house-notes').value = house.notes || '';

  criteriaIds.forEach(crit => {
    document.getElementById(`crit-${crit}`).value = house.scores[crit];
  });

  updateLiveScorePreview();
  renderBuildings();
  renderHousesList();
}

function renderHousesList() {
  const search = document.getElementById('search-input').value.toLowerCase();
  const filtered = houses.filter(h => h.address.toLowerCase().includes(search));

  housesCountEl.textContent = houses.length;
  housesListEl.innerHTML = '';

  filtered.forEach(house => {
    const avg = calculateAverage(house.scores);
    const item = document.createElement('div');
    item.className = `house-item ${house.id === selectedHouseId ? 'active' : ''}`;
    item.innerHTML = `
      <span class="house-item-title">${house.address}</span>
      <span class="house-badge">${avg}</span>
    `;
    item.addEventListener('click', () => selectHouse(house.id));
    housesListEl.appendChild(item);
  });
}

function saveToStorage() {
  const data = {};
  houses.forEach(h => {
    data[h.id] = { scores: h.scores, notes: h.notes };
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

criteriaIds.forEach(id => {
  document.getElementById(`crit-${id}`).addEventListener('input', updateLiveScorePreview);
});

houseForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!selectedHouseId) return;

  const house = houses.find(h => h.id === selectedHouseId);
  if (!house) return;

  criteriaIds.forEach(id => {
    house.scores[id] = Number(document.getElementById(`crit-${id}`).value);
  });
  house.notes = document.getElementById('house-notes').value.trim();

  saveToStorage();
  renderHousesList();
});

function switchTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.tab-content').forEach(content => {
    content.classList.toggle('active', content.id === `tab-${tabName}`);
  });
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

document.getElementById('search-input').addEventListener('input', renderHousesList);

// --- Масштабирование и перетаскивание карты ---
const mapViewport = document.getElementById('map-viewport');
const districtMap = document.getElementById('district-map');

let scale = 1;
let panX = 0;
let panY = 0;
let isDragging = false;
let startX = 0;
let startY = 0;

function applyTransform() {
  districtMap.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
}

document.getElementById('zoom-in').addEventListener('click', () => {
  scale = Math.min(scale + 0.25, 2.8);
  applyTransform();
});

document.getElementById('zoom-out').addEventListener('click', () => {
  scale = Math.max(scale - 0.25, 0.7);
  applyTransform();
});

document.getElementById('zoom-reset').addEventListener('click', () => {
  scale = 1;
  panX = 0;
  panY = 0;
  applyTransform();
});

mapViewport.addEventListener('wheel', (e) => {
  e.preventDefault();
  const delta = e.deltaY > 0 ? -0.1 : 0.1;
  scale = Math.min(Math.max(scale + delta, 0.7), 2.8);
  applyTransform();
});

mapViewport.addEventListener('mousedown', (e) => {
  if (e.target.classList.contains('building-shape')) return;
  isDragging = true;
  startX = e.clientX - panX;
  startY = e.clientY - panY;
});

window.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  panX = e.clientX - startX;
  panY = e.clientY - startY;
  applyTransform();
});

window.addEventListener('mouseup', () => {
  isDragging = false;
});

// Запуск
updateLiveScorePreview();
renderBuildings();
renderHousesList();
