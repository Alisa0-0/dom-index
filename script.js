const DEFAULT_HOUSES = [
  {
    id: '1',
    address: 'Зелёный двор, 8',
    x: 28,
    y: 24,
    scores: { eco: 9, transport: 8, infra: 9, quiet: 9, building: 9 },
    notes: 'Рядом городской парк, зелёный и спокойный район.'
  },
  {
    id: '2',
    address: 'Солнечный бульвар, 14',
    x: 74,
    y: 26,
    scores: { eco: 6, transport: 7, infra: 7, quiet: 6, building: 6 },
    notes: 'Средние показатели по району, вдали от дорог.'
  },
  {
    id: '3',
    address: 'Заводская ул., 3',
    x: 76,
    y: 84,
    scores: { eco: 2, transport: 5, infra: 4, quiet: 2, building: 4 },
    notes: 'Рядом расположен завод, низкая оценка экологии и тишины.'
  }
];

let houses = JSON.parse(localStorage.getItem('city_houses_v2')) || DEFAULT_HOUSES;
let selectedHouseId = null;
let isAddingMode = false;
let pendingCoords = null;

const mapContainer = document.getElementById('map-container');
const markersLayer = document.getElementById('markers-layer');
const addModeBtn = document.getElementById('add-mode-btn');
const addHint = document.getElementById('add-hint');
const houseForm = document.getElementById('house-form');
const deleteBtn = document.getElementById('delete-btn');
const housesListEl = document.getElementById('houses-list');
const housesCountEl = document.getElementById('houses-count');

const criteriaIds = ['eco', 'transport', 'infra', 'quiet', 'building'];

function calculateAverage(scores) {
  const sum = Object.values(scores).reduce((acc, val) => acc + Number(val), 0);
  return (sum / 5).toFixed(1);
}

function getScoreColor(score) {
  if (score >= 8.0) return 'var(--score-high)';
  if (score >= 5.0) return 'var(--score-mid)';
  return 'var(--score-low)';
}

function getScoreVerdict(score) {
  if (score >= 8.0) return 'Отличное место для жизни';
  if (score >= 6.0) return 'Хорошие условия';
  if (score >= 4.0) return 'Есть компромиссы';
  return 'Неблагоприятная среда';
}

function updateLiveScorePreview() {
  const currentScores = {};
  criteriaIds.forEach(id => {
    const val = document.getElementById(`crit-${id}`).value;
    document.getElementById(`val-${id}`).textContent = val;
    currentScores[id] = Number(val);
  });

  const avg = calculateAverage(currentScores);
  const badge = document.getElementById('total-score-badge');
  badge.textContent = avg;
  badge.style.background = getScoreColor(avg);
  document.getElementById('score-verdict').textContent = getScoreVerdict(avg);
}

function renderMarkers() {
  markersLayer.innerHTML = '';

  houses.forEach(house => {
    const avg = calculateAverage(house.scores);
    const marker = document.createElement('div');
    marker.className = `map-marker ${house.id === selectedHouseId ? 'selected' : ''}`;
    marker.style.left = `${house.x}%`;
    marker.style.top = `${house.y}%`;

    marker.innerHTML = `
      <div class="marker-pin" style="background: ${getScoreColor(avg)}">
        ${avg} ★ ${house.address}
      </div>
    `;

    marker.addEventListener('click', (e) => {
      e.stopPropagation();
      selectHouse(house.id);
    });

    markersLayer.appendChild(marker);
  });
}

function selectHouse(id) {
  const house = houses.find(h => h.id === id);
  if (!house) return;

  selectedHouseId = id;
  pendingCoords = null;
  switchTab('rate');

  document.getElementById('house-id').value = house.id;
  document.getElementById('house-address').value = house.address;
  document.getElementById('house-notes').value = house.notes || '';

  criteriaIds.forEach(crit => {
    document.getElementById(`crit-${crit}`).value = house.scores[crit];
  });

  deleteBtn.classList.remove('hidden');
  updateLiveScorePreview();
  renderMarkers();
}

function resetFormForNewHouse(x, y) {
  selectedHouseId = null;
  pendingCoords = { x, y };
  switchTab('rate');

  houseForm.reset();
  document.getElementById('house-id').value = '';
  deleteBtn.classList.add('hidden');
  updateLiveScorePreview();
  renderMarkers();
  document.getElementById('house-address').focus();
}

function renderHousesList() {
  const search = document.getElementById('search-input').value.toLowerCase();
  const filter = document.getElementById('filter-rating').value;

  const filtered = houses.filter(house => {
    const avg = Number(calculateAverage(house.scores));
    const matchesSearch = house.address.toLowerCase().includes(search);
    if (!matchesSearch) return false;

    if (filter === 'high') return avg >= 8.0;
    if (filter === 'mid') return avg >= 5.0 && avg < 8.0;
    if (filter === 'low') return avg < 5.0;
    return true;
  });

  housesCountEl.textContent = houses.length;
  housesListEl.innerHTML = '';

  if (filtered.length === 0) {
    housesListEl.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem;">Дома не найдены</p>';
    return;
  }

  filtered.forEach(house => {
    const avg = calculateAverage(house.scores);
    const item = document.createElement('div');
    item.className = 'house-item';
    item.innerHTML = `
      <div>
        <div class="house-item-title">${house.address}</div>
        <div class="house-item-note">${house.notes || 'Без заметок'}</div>
      </div>
      <div class="house-badge" style="background: ${getScoreColor(avg)}">${avg}</div>
    `;
    item.addEventListener('click', () => selectHouse(house.id));
    housesListEl.appendChild(item);
  });
}

function saveToStorage() {
  localStorage.setItem('city_houses_v2', JSON.stringify(houses));
  renderMarkers();
  renderHousesList();
}

function toggleAddMode(forceState) {
  isAddingMode = forceState !== undefined ? forceState : !isAddingMode;
  addModeBtn.classList.toggle('active', isAddingMode);
  addModeBtn.textContent = isAddingMode ? 'Кликните на карту...' : '+ Добавить дом на карту';
  mapContainer.classList.toggle('adding-mode', isAddingMode);
  addHint.classList.toggle('hidden', !isAddingMode);
}

addModeBtn.addEventListener('click', () => toggleAddMode());

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && isAddingMode) toggleAddMode(false);
});

mapContainer.addEventListener('click', (e) => {
  if (!isAddingMode) return;
  const rect = mapContainer.getBoundingClientRect();
  const x = (((e.clientX - rect.left) / rect.width) * 100).toFixed(2);
  const y = (((e.clientY - rect.top) / rect.height) * 100).toFixed(2);

  toggleAddMode(false);
  resetFormForNewHouse(x, y);
});

criteriaIds.forEach(id => {
  document.getElementById(`crit-${id}`).addEventListener('input', updateLiveScorePreview);
});

houseForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const address = document.getElementById('house-address').value.trim();
  const notes = document.getElementById('house-notes').value.trim();
  const scores = {};
  criteriaIds.forEach(id => {
    scores[id] = Number(document.getElementById(`crit-${id}`).value);
  });

  if (selectedHouseId) {
    const index = houses.findIndex(h => h.id === selectedHouseId);
    if (index !== -1) {
      houses[index] = { ...houses[index], address, notes, scores };
    }
  } else {
    const coords = pendingCoords || { x: 50, y: 50 };
    const newHouse = {
      id: Date.now().toString(),
      address,
      x: coords.x,
      y: coords.y,
      scores,
      notes
    };
    houses.push(newHouse);
    selectedHouseId = newHouse.id;
    pendingCoords = null;
    deleteBtn.classList.remove('hidden');
  }

  saveToStorage();
});

deleteBtn.addEventListener('click', () => {
  if (!selectedHouseId) return;
  houses = houses.filter(h => h.id !== selectedHouseId);
  selectedHouseId = null;
  houseForm.reset();
  deleteBtn.classList.add('hidden');
  updateLiveScorePreview();
  saveToStorage();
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
document.getElementById('filter-rating').addEventListener('change', renderHousesList);

updateLiveScorePreview();
renderMarkers();
renderHousesList();
