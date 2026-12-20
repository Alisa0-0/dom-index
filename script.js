// Реалистичная застройка района (Г-, П-, Т-образные корпуса, дворовые каре, башни, секции)
const DISTRICT_BUILDINGS = [
  // Квартал 1 (Северо-Запад)
  { id: 'b1', address: 'Северная ул., 12', cx: 145, cy: 165, nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 95 110 H 195 V 148 H 134 V 222 H 95 Z' },
  { id: 'b2', address: 'Северная ул., 14', cx: 192, cy: 196, nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 156 172 H 232 V 220 H 156 Z' },
  { id: 'b3', address: 'ул. Ленина, 3', cx: 325, cy: 178, nearPark: false, nearMetro: true, nearInd: false,
    path: 'M 280 110 H 370 V 248 H 330 V 148 H 280 Z' },
  { id: 'b4', address: 'ул. Ленина, 5', cx: 325, cy: 325, nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 280 278 H 370 V 374 H 336 V 332 H 314 V 374 H 280 Z' },
  { id: 'b5', address: 'Западный пер., 4', cx: 160, cy: 322, nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 95 268 H 232 V 376 H 192 V 308 H 135 V 376 H 95 Z' },

  // Квартал 2 (Север-Центр)
  { id: 'b6', address: 'ул. Ленина, 2', cx: 530, cy: 138, nearPark: false, nearMetro: true, nearInd: false,
    path: 'M 462 112 H 598 V 162 H 542 V 144 H 518 V 162 H 462 Z' },
  { id: 'b7', address: 'ул. Ленина, 4', cx: 488, cy: 262, nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 462 188 H 516 V 336 H 462 Z' },
  { id: 'b8', address: 'Северная ул., 22', cx: 670, cy: 168, nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 622 112 H 720 V 226 H 678 V 154 H 622 Z' },
  { id: 'b9', address: 'Центральный пр., 1', cx: 638, cy: 312, nearPark: true, nearMetro: false, nearInd: false,
    path: 'M 548 248 H 720 V 376 H 676 V 288 H 548 Z' },
  { id: 'b10', address: 'Центральный пр., 3', cx: 584, cy: 344, nearPark: true, nearMetro: false, nearInd: false,
    path: 'M 548 314 H 646 V 376 H 548 Z' },

  // Квартал 3 (Ниже Северного сквера)
  { id: 'b11', address: 'Центральный пр., 2', cx: 870, cy: 332, nearPark: true, nearMetro: true, nearInd: false,
    path: 'M 808 282 H 934 V 326 H 852 V 382 H 808 Z' },
  { id: 'b12', address: 'Восточная ул., 5', cx: 1022, cy: 332, nearPark: true, nearMetro: false, nearInd: false,
    path: 'M 964 282 H 1084 V 382 H 964 V 342 H 1044 V 322 H 964 Z' },

  // Квартал 4 (Северо-Восток — зона влияния Промзоны №1)
  { id: 'b13', address: 'Восточная ул., 2', cx: 1218, cy: 162, nearPark: false, nearMetro: false, nearInd: true,
    path: 'M 1168 112 H 1268 V 212 H 1228 V 172 H 1168 Z' },
  { id: 'b14', address: 'Восточная ул., 4', cx: 1212, cy: 306, nearPark: false, nearMetro: false, nearInd: true,
    path: 'M 1168 238 H 1258 V 374 H 1168 Z' },
  { id: 'b15', address: 'пр. Мира, 54', cx: 1355, cy: 346, nearPark: false, nearMetro: false, nearInd: true,
    path: 'M 1295 316 H 1418 V 376 H 1295 Z' },
  { id: 'b16', address: 'пр. Мира, 58', cx: 1476, cy: 344, nearPark: false, nearMetro: false, nearInd: true,
    path: 'M 1442 312 H 1512 V 376 H 1442 Z' },

  // Квартал 5 (Запад, справа от Западной рощи)
  { id: 'b17', address: 'пр. Мира, 11', cx: 318, cy: 514, nearPark: true, nearMetro: false, nearInd: false,
    path: 'M 268 468 H 370 V 558 H 268 Z' },
  { id: 'b18', address: 'ул. Ленина, 9', cx: 320, cy: 642, nearPark: true, nearMetro: true, nearInd: false,
    path: 'M 268 582 H 370 V 702 H 324 V 626 H 268 Z' },

  // Квартал 6 (Восток от Центрального парка)
  { id: 'b19', address: 'пр. Мира, 35', cx: 868, cy: 540, nearPark: true, nearMetro: true, nearInd: false,
    path: 'M 812 472 H 926 V 526 H 856 V 608 H 812 Z' },
  { id: 'b20', address: 'Центральный пр., 14', cx: 868, cy: 664, nearPark: true, nearMetro: false, nearInd: false,
    path: 'M 812 630 H 926 V 702 H 812 Z' },
  { id: 'b21', address: 'пр. Мира, 41', cx: 1032, cy: 522, nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 982 472 H 1084 V 572 H 982 Z' },
  { id: 'b22', address: 'Восточная ул., 11', cx: 1032, cy: 648, nearPark: false, nearMetro: true, nearInd: false,
    path: 'M 982 596 H 1084 V 702 H 1026 V 638 H 982 Z' },

  // Квартал 7 (Восток, середина)
  { id: 'b23', address: 'пр. Мира, 49', cx: 1255, cy: 512, nearPark: false, nearMetro: false, nearInd: true,
    path: 'M 1172 472 H 1340 V 552 H 1272 V 518 H 1172 Z' },
  { id: 'b24', address: 'Восточная ул., 16', cx: 1438, cy: 514, nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 1368 472 H 1512 V 554 H 1445 V 514 H 1368 Z' },
  { id: 'b25', address: 'Южное ш., 44', cx: 1222, cy: 658, nearPark: false, nearMetro: true, nearInd: false,
    path: 'M 1172 618 H 1272 V 702 H 1172 Z' },
  { id: 'b26', address: 'Южное ш., 48', cx: 1398, cy: 658, nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 1296 618 H 1502 V 702 H 1444 V 660 H 1296 Z' },

  // Квартал 8 (Юго-Запад — зона влияния Промзоны №2)
  { id: 'b27', address: 'Заводская ул., 1', cx: 328, cy: 830, nearPark: false, nearMetro: true, nearInd: true,
    path: 'M 288 784 H 370 V 878 H 288 Z' },
  { id: 'b28', address: 'Заводская ул., 3', cx: 328, cy: 956, nearPark: false, nearMetro: false, nearInd: true,
    path: 'M 288 906 H 370 V 1008 H 288 Z' },

  // Квартал 9 (Юг-Центр)
  { id: 'b29', address: 'Южное ш., 21', cx: 535, cy: 856, nearPark: false, nearMetro: true, nearInd: false,
    path: 'M 462 794 H 612 V 846 H 512 V 918 H 462 Z' },
  { id: 'b30', address: 'Южное ш., 25', cx: 676, cy: 858, nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 634 794 H 720 V 922 H 634 Z' },
  { id: 'b31', address: 'Южная ул., 10', cx: 590, cy: 976, nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 462 946 H 720 V 1008 H 462 Z' },

  // Квартал 10 (Юг-Восток 1)
  { id: 'b32', address: 'Южное ш., 31', cx: 868, cy: 838, nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 812 794 H 926 V 882 H 812 Z' },
  { id: 'b33', address: 'Южное ш., 35', cx: 1034, cy: 850, nearPark: false, nearMetro: true, nearInd: false,
    path: 'M 980 794 H 1088 V 908 H 1042 V 836 H 980 Z' },
  { id: 'b34', address: 'Южная ул., 18', cx: 868, cy: 960, nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 812 914 H 926 V 1008 H 812 Z' },
  { id: 'b35', address: 'Южная ул., 22', cx: 1034, cy: 968, nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 980 930 H 1088 V 1008 H 980 Z' },

  // Квартал 11 (Юго-Восток)
  { id: 'b36', address: 'Южное ш., 45', cx: 1264, cy: 826, nearPark: false, nearMetro: true, nearInd: false,
    path: 'M 1178 794 H 1352 V 858 H 1178 Z' },
  { id: 'b37', address: 'Южное ш., 49', cx: 1446, cy: 852, nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 1378 794 H 1514 V 912 H 1462 V 840 H 1378 Z' },
  { id: 'b38', address: 'Южная ул., 30', cx: 1298, cy: 946, nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 1178 886 H 1420 V 1008 H 1368 V 932 H 1230 V 1008 H 1178 Z' }
];

// Стартовые оценки (0 = не оценено; часть домов уже раскрашена для наглядности)
const INITIAL_SCORES = {
  b9:  { eco: 9, transport: 8, infra: 9, quiet: 8, building: 9 },
  b19: { eco: 9, transport: 9, infra: 8, quiet: 8, building: 8 },
  b11: { eco: 8, transport: 9, infra: 8, quiet: 7, building: 8 },
  b21: { eco: 6, transport: 7, infra: 7, quiet: 6, building: 6 },
  b29: { eco: 6, transport: 7, infra: 6, quiet: 5, building: 6 },
  b13: { eco: 2, transport: 5, infra: 4, quiet: 2, building: 4 },
  b14: { eco: 3, transport: 5, infra: 4, quiet: 3, building: 4 },
  b27: { eco: 2, transport: 6, infra: 4, quiet: 2, building: 4 },
  b28: { eco: 2, transport: 4, infra: 3, quiet: 2, building: 3 }
};

const criteriaIds = ['eco', 'transport', 'infra', 'quiet', 'building'];
const STORAGE_KEY = 'city_district_v4';

function loadHousesState() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  return DISTRICT_BUILDINGS.map(b => {
    const base = INITIAL_SCORES[b.id] || { eco: 0, transport: 0, infra: 0, quiet: 0, building: 0 };
    return {
      ...b,
      scores: saved[b.id]?.scores || { ...base },
      notes: saved[b.id]?.notes || ''
    };
  });
}

let houses = loadHousesState();
let selectedHouseId = null;

const buildingsLayer = document.getElementById('buildings-layer');
const houseForm = document.getElementById('house-form');
const housesListEl = document.getElementById('houses-list');
const housesCountEl = document.getElementById('houses-count');

function calculateAverage(scores) {
  const sum = Object.values(scores).reduce((acc, val) => acc + Number(val), 0);
  return Number((sum / 5).toFixed(1));
}

function getScoreColor(avg) {
  if (avg === 0) return 'var(--score-zero)';
  if (avg >= 8.0) return 'var(--score-high)';
  if (avg >= 5.0) return 'var(--score-mid)';
  return 'var(--score-low)';
}

function getScoreVerdict(avg) {
  if (avg === 0) return 'Не оценено';
  if (avg >= 8.0) return 'Высокий индекс';
  if (avg >= 5.0) return 'Средний индекс';
  return 'Низкий индекс';
}

function formatContext(house) {
  const tags = [];
  if (house.nearPark) tags.push('рядом парк');
  if (house.nearMetro) tags.push('рядом метро');
  if (house.nearInd) tags.push('в зоне влияния промзоны');
  return tags.length ? `Окружение: ${tags.join(', ')}` : 'Окружение: стандартная застройка';
}

function updateLiveScorePreview() {
  const currentScores = {};
  criteriaIds.forEach(id => {
    const val = Number(document.getElementById(`crit-${id}`).value);
    document.getElementById(`val-${id}`).textContent = val;
    currentScores[id] = val;
  });

  const avg = calculateAverage(currentScores);
  const badge = document.getElementById('total-score-badge');
  badge.textContent = avg.toFixed(1);
  badge.style.background = getScoreColor(avg);
  document.getElementById('score-verdict').textContent = getScoreVerdict(avg);
}

function renderBuildings() {
  buildingsLayer.innerHTML = '';

  houses.forEach(house => {
    const avg = calculateAverage(house.scores);
    const pathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pathEl.setAttribute('d', house.path);
    pathEl.setAttribute('fill', getScoreColor(avg));
    pathEl.setAttribute('fill-opacity', avg === 0 ? '0.55' : '0.85');
    pathEl.setAttribute('class', `building-shape ${house.id === selectedHouseId ? 'selected' : ''}`);
    pathEl.innerHTML = `<title>${house.address} — индекс ${avg.toFixed(1)}</title>`;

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
  document.getElementById('env-context').textContent = formatContext(house);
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
  const filter = document.getElementById('filter-index').value;

  const filtered = houses.filter(h => {
    if (!h.address.toLowerCase().includes(search)) return false;
    const avg = calculateAverage(h.scores);
    if (filter === 'high') return avg >= 8.0;
    if (filter === 'mid') return avg >= 5.0 && avg < 8.0;
    if (filter === 'low') return avg > 0 && avg < 5.0;
    if (filter === 'zero') return avg === 0;
    return true;
  });

  housesCountEl.textContent = houses.length;
  housesListEl.innerHTML = '';

  filtered.forEach(house => {
    const avg = calculateAverage(house.scores);
    const item = document.createElement('div');
    item.className = `house-item ${house.id === selectedHouseId ? 'active' : ''}`;
    item.innerHTML = `
      <span class="house-item-title">${house.address}</span>
      <span class="house-badge" style="background: ${getScoreColor(avg)}">${avg.toFixed(1)}</span>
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
  renderBuildings();
  renderHousesList();
});

document.getElementById('reset-btn').addEventListener('click', () => {
  criteriaIds.forEach(id => {
    document.getElementById(`crit-${id}`).value = 0;
  });
  updateLiveScorePreview();
  if (!selectedHouseId) return;

  const house = houses.find(h => h.id === selectedHouseId);
  if (!house) return;
  house.scores = { eco: 0, transport: 0, infra: 0, quiet: 0, building: 0 };
  saveToStorage();
  renderBuildings();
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
document.getElementById('filter-index').addEventListener('change', renderHousesList);

// Масштабирование и панорамирование
const mapViewport = document.getElementById('map-viewport');
const districtMap = document.getElementById('district-map');

let scale = 1, panX = 0, panY = 0, isDragging = false, startX = 0, startY = 0;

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
  scale = 1; panX = 0; panY = 0;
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

updateLiveScorePreview();
renderBuildings();
renderHousesList();
