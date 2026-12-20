const DISTRICT_BUILDINGS = [
  { id: 'b1', address: 'Северная ул., 12', nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 95 110 H 195 V 148 H 134 V 222 H 95 Z' },
  { id: 'b2', address: 'Северная ул., 14', nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 156 172 H 232 V 220 H 156 Z' },
  { id: 'b3', address: 'ул. Ленина, 3', nearPark: false, nearMetro: true, nearInd: false,
    path: 'M 280 110 H 370 V 248 H 330 V 148 H 280 Z' },
  { id: 'b4', address: 'ул. Ленина, 5', nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 280 278 H 370 V 374 H 336 V 332 H 314 V 374 H 280 Z' },
  { id: 'b5', address: 'Западный пер., 4', nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 95 268 H 232 V 376 H 192 V 308 H 135 V 376 H 95 Z' },

  { id: 'b6', address: 'ул. Ленина, 2', nearPark: false, nearMetro: true, nearInd: false,
    path: 'M 462 112 H 598 V 162 H 542 V 144 H 518 V 162 H 462 Z' },
  { id: 'b7', address: 'ул. Ленина, 4', nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 462 188 H 516 V 336 H 462 Z' },
  { id: 'b8', address: 'Северная ул., 22', nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 622 112 H 720 V 226 H 678 V 154 H 622 Z' },
  { id: 'b9', address: 'Центральный пр., 1', nearPark: true, nearMetro: false, nearInd: false,
    path: 'M 548 248 H 720 V 376 H 676 V 288 H 548 Z' },
  { id: 'b10', address: 'Центральный пр., 3', nearPark: true, nearMetro: false, nearInd: false,
    path: 'M 548 314 H 646 V 376 H 548 Z' },

  { id: 'b11', address: 'Центральный пр., 2', nearPark: true, nearMetro: true, nearInd: false,
    path: 'M 808 282 H 934 V 326 H 852 V 382 H 808 Z' },
  { id: 'b12', address: 'Восточная ул., 5', nearPark: true, nearMetro: false, nearInd: false,
    path: 'M 964 282 H 1084 V 382 H 964 V 342 H 1044 V 322 H 964 Z' },

  { id: 'b13', address: 'Восточная ул., 2', nearPark: false, nearMetro: false, nearInd: true,
    path: 'M 1168 112 H 1268 V 212 H 1228 V 172 H 1168 Z' },
  { id: 'b14', address: 'Восточная ул., 4', nearPark: false, nearMetro: false, nearInd: true,
    path: 'M 1168 238 H 1258 V 374 H 1168 Z' },
  { id: 'b15', address: 'пр. Мира, 54', nearPark: false, nearMetro: false, nearInd: true,
    path: 'M 1295 316 H 1418 V 376 H 1295 Z' },
  { id: 'b16', address: 'пр. Мира, 58', nearPark: false, nearMetro: false, nearInd: true,
    path: 'M 1442 312 H 1512 V 376 H 1442 Z' },

  { id: 'b17', address: 'пр. Мира, 11', nearPark: true, nearMetro: false, nearInd: false,
    path: 'M 268 468 H 370 V 558 H 268 Z' },
  { id: 'b18', address: 'ул. Ленина, 9', nearPark: true, nearMetro: true, nearInd: false,
    path: 'M 268 582 H 370 V 702 H 324 V 626 H 268 Z' },

  { id: 'b19', address: 'пр. Мира, 35', nearPark: true, nearMetro: true, nearInd: false,
    path: 'M 812 472 H 926 V 526 H 856 V 608 H 812 Z' },
  { id: 'b20', address: 'Центральный пр., 14', nearPark: true, nearMetro: false, nearInd: false,
    path: 'M 812 630 H 926 V 702 H 812 Z' },
  { id: 'b21', address: 'пр. Мира, 41', nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 982 472 H 1084 V 572 H 982 Z' },
  { id: 'b22', address: 'Восточная ул., 11', nearPark: false, nearMetro: true, nearInd: false,
    path: 'M 982 596 H 1084 V 702 H 1026 V 638 H 982 Z' },

  { id: 'b23', address: 'пр. Мира, 49', nearPark: false, nearMetro: false, nearInd: true,
    path: 'M 1172 472 H 1340 V 552 H 1272 V 518 H 1172 Z' },
  { id: 'b24', address: 'Восточная ул., 16', nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 1368 472 H 1512 V 554 H 1445 V 514 H 1368 Z' },
  { id: 'b25', address: 'Южное ш., 44', nearPark: false, nearMetro: true, nearInd: false,
    path: 'M 1172 618 H 1272 V 702 H 1172 Z' },
  { id: 'b26', address: 'Южное ш., 48', nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 1296 618 H 1502 V 702 H 1444 V 660 H 1296 Z' },

  { id: 'b27', address: 'Заводская ул., 1', nearPark: false, nearMetro: true, nearInd: true,
    path: 'M 288 784 H 370 V 878 H 288 Z' },
  { id: 'b28', address: 'Заводская ул., 3', nearPark: false, nearMetro: false, nearInd: true,
    path: 'M 288 906 H 370 V 1008 H 288 Z' },

  { id: 'b29', address: 'Южное ш., 21', nearPark: false, nearMetro: true, nearInd: false,
    path: 'M 462 794 H 612 V 846 H 512 V 918 H 462 Z' },
  { id: 'b30', address: 'Южное ш., 25', nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 634 794 H 720 V 922 H 634 Z' },
  { id: 'b31', address: 'Южная ул., 10', nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 462 946 H 720 V 1008 H 462 Z' },

  { id: 'b32', address: 'Южное ш., 31', nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 812 794 H 926 V 882 H 812 Z' },
  { id: 'b33', address: 'Южное ш., 35', nearPark: false, nearMetro: true, nearInd: false,
    path: 'M 980 794 H 1088 V 908 H 1042 V 836 H 980 Z' },
  { id: 'b34', address: 'Южная ул., 18', nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 812 914 H 926 V 1008 H 812 Z' },
  { id: 'b35', address: 'Южная ул., 22', nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 980 930 H 1088 V 1008 H 980 Z' },

  { id: 'b36', address: 'Южное ш., 45', nearPark: false, nearMetro: true, nearInd: false,
    path: 'M 1178 794 H 1352 V 858 H 1178 Z' },
  { id: 'b37', address: 'Южное ш., 49', nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 1378 794 H 1514 V 912 H 1462 V 840 H 1378 Z' },
  { id: 'b38', address: 'Южная ул., 30', nearPark: false, nearMetro: false, nearInd: false,
    path: 'M 1178 886 H 1420 V 1008 H 1368 V 932 H 1230 V 1008 H 1178 Z' }
];

const INITIAL_REVIEWS = {
  b9: [
    { scores: { eco: 9, transport: 8, infra: 9, quiet: 8, building: 9 }, stars: 5, comment: 'Отличный вид на парк, чистый двор.', date: '10.12.2026' },
    { scores: { eco: 9, transport: 7, infra: 9, quiet: 8, building: 8 }, stars: 4, comment: 'Иногда не хватает мест на парковке вечером.', date: '15.12.2026' }
  ],
  b19: [
    { scores: { eco: 9, transport: 9, infra: 8, quiet: 8, building: 8 }, stars: 5, comment: 'Рядом метро и зелёная зона.', date: '12.12.2026' }
  ],
  b11: [
    { scores: { eco: 8, transport: 9, infra: 8, quiet: 7, building: 8 }, stars: 4, comment: 'Удобная транспортная развязка.', date: '14.12.2026' }
  ],
  b21: [
    { scores: { eco: 6, transport: 7, infra: 7, quiet: 6, building: 6 }, stars: 3, comment: 'Обычный квартал, всё рядом.', date: '11.12.2026' }
  ],
  b29: [
    { scores: { eco: 6, transport: 7, infra: 6, quiet: 5, building: 6 }, stars: 4, comment: 'Шумновато от шоссе, но магазины близко.', date: '13.12.2026' }
  ],
  b13: [
    { scores: { eco: 2, transport: 5, infra: 4, quiet: 2, building: 4 }, stars: 2, comment: 'Чувствуется близость ТЭЦ.', date: '09.12.2026' }
  ],
  b14: [
    { scores: { eco: 3, transport: 5, infra: 4, quiet: 3, building: 4 }, stars: 2, comment: 'Низкая экология в зоне влияния.', date: '16.12.2026' }
  ],
  b27: [
    { scores: { eco: 2, transport: 6, infra: 4, quiet: 2, building: 4 }, stars: 2, comment: 'Близко к промзоне №2.', date: '14.12.2026' }
  ],
  b28: [
    { scores: { eco: 2, transport: 4, infra: 3, quiet: 2, building: 3 }, stars: 1, comment: 'Нужно улучшать благоустройство и воздух.', date: '17.12.2026' }
  ]
};

const criteriaIds = ['eco', 'transport', 'infra', 'quiet', 'building'];
const STORAGE_KEY = 'city_district_v6_cache';

const SUPABASE_URL = 'https://vxglxfbaevpzziivuyfb.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ4Z2x4ZmJhZXZwenppaXZ1eWZiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc3OTgwNTUsImV4cCI6MjExMzM3NDA1NX0.XMLvR9n_fleiTUb7j7eSHUaWPpRmzCnicwaqSycKR7U';
const REVIEWS_ENDPOINT = `${SUPABASE_URL}/rest/v1/house_reviews`;

function supabaseHeaders(extra = {}) {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    ...extra
  };
}

function normalizeReview(r) {
  return {
    scores: {
      eco: Number(r.scores?.eco || 0),
      transport: Number(r.scores?.transport || 0),
      infra: Number(r.scores?.infra || 0),
      quiet: Number(r.scores?.quiet || 0),
      building: Number(r.scores?.building || 0)
    },
    stars: Number(r.stars || 0),
    comment: String(r.comment || ''),
    date: String(r.date || r.review_date || '')
  };
}

function saveLocalCache() {
  const data = {};
  houses.forEach(h => {
    data[h.id] = { reviews: h.reviews };
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function loadLocalFallbackHouses() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  return DISTRICT_BUILDINGS.map(b => {
    const rawReviews = Array.isArray(saved[b.id]?.reviews)
      ? saved[b.id].reviews
      : (INITIAL_REVIEWS[b.id] || []);
    return {
      ...b,
      reviews: rawReviews.map(normalizeReview)
    };
  });
}

async function fetchAllReviewsFromCloud() {
  const res = await fetch(`${REVIEWS_ENDPOINT}?select=*&order=created_at.asc`, {
    headers: supabaseHeaders()
  });
  if (!res.ok) throw new Error(`Supabase GET ${res.status}`);
  return res.json();
}

async function insertReviewToCloud(houseId, review) {
  const res = await fetch(REVIEWS_ENDPOINT, {
    method: 'POST',
    headers: supabaseHeaders({ Prefer: 'return=representation' }),
    body: JSON.stringify({
      house_id: houseId,
      scores: review.scores,
      stars: review.stars,
      comment: review.comment,
      review_date: review.date
    })
  });
  if (!res.ok) throw new Error(`Supabase POST ${res.status}`);
  return res.json();
}

async function deleteHouseReviewsFromCloud(houseId) {
  const res = await fetch(`${REVIEWS_ENDPOINT}?house_id=eq.${encodeURIComponent(houseId)}`, {
    method: 'DELETE',
    headers: supabaseHeaders()
  });
  if (!res.ok) throw new Error(`Supabase DELETE ${res.status}`);
}

let houses = loadLocalFallbackHouses();
let selectedHouseId = null;
let selectedStars = 0;

const sidebar = document.getElementById('sidebar');
const sidebarBackdrop = document.getElementById('sidebar-backdrop');
const closeSidebarBtn = document.getElementById('close-sidebar-btn');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');

const buildingsLayer = document.getElementById('buildings-layer');
const houseForm = document.getElementById('house-form');
const saveBtn = document.getElementById('save-btn');
const housesListEl = document.getElementById('houses-list');
const housesCountEl = document.getElementById('houses-count');
const reviewsListEl = document.getElementById('reviews-list');
const criteriaCountLabelEl = document.getElementById('criteria-count-label');
const starsCountLabelEl = document.getElementById('stars-count-label');
const reviewsAvgLabelEl = document.getElementById('reviews-avg-label');
const starButtons = document.querySelectorAll('.star-btn');
const starPickerLabelEl = document.getElementById('star-picker-label');

function isMobileView() {
  return window.innerWidth <= 768;
}

function openSidebar() {
  if (!isMobileView()) return;
  sidebar.classList.add('open');
  sidebarBackdrop.classList.add('open');
}

function closeSidebar() {
  sidebar.classList.remove('open');
  sidebarBackdrop.classList.remove('open');
}

closeSidebarBtn.addEventListener('click', closeSidebar);
sidebarBackdrop.addEventListener('click', closeSidebar);
mobileMenuBtn.addEventListener('click', openSidebar);

function calculateCriteriaAverage(scores) {
  const sum = criteriaIds.reduce((acc, id) => acc + Number(scores[id] || 0), 0);
  return sum / criteriaIds.length;
}

function calculateHouseCriteriaAverage(house) {
  if (!house.reviews || house.reviews.length === 0) return 0;
  const total = house.reviews.reduce((acc, rev) => acc + calculateCriteriaAverage(rev.scores), 0);
  return Number((total / house.reviews.length).toFixed(1));
}

function calculateHouseStarsStats(house) {
  const rated = (house.reviews || []).filter(r => r.stars >= 1 && r.stars <= 5);
  if (rated.length === 0) return { avg: 0, count: 0 };
  const sum = rated.reduce((acc, r) => acc + r.stars, 0);
  return { avg: Number((sum / rated.length).toFixed(1)), count: rated.length };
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

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function updateStarPickerUI() {
  starButtons.forEach(btn => {
    const val = Number(btn.dataset.star);
    btn.classList.toggle('active', val <= selectedStars);
  });
  starPickerLabelEl.textContent = selectedStars > 0 ? `${selectedStars} из 5` : 'Без звёзд';
}

starButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const val = Number(btn.dataset.star);
    selectedStars = selectedStars === val ? 0 : val;
    updateStarPickerUI();
  });
});

function updateSliderLabels() {
  criteriaIds.forEach(id => {
    const val = Number(document.getElementById(`crit-${id}`).value);
    document.getElementById(`val-${id}`).textContent = val;
  });
}

function renderHouseSummary(house) {
  const criteriaBadge = document.getElementById('total-score-badge');
  const criteriaVerdict = document.getElementById('score-verdict');
  const starsBadge = document.getElementById('stars-avg-badge');
  const starsVerdict = document.getElementById('stars-verdict');

  if (!house) {
    criteriaBadge.textContent = '0.0';
    criteriaBadge.style.background = getScoreColor(0);
    criteriaVerdict.textContent = 'Не оценено';
    criteriaCountLabelEl.textContent = 'Оценок: 0';

    starsBadge.textContent = '0.0★';
    starsVerdict.textContent = 'Нет отзывов';
    starsCountLabelEl.textContent = 'Отзывов: 0';

    reviewsAvgLabelEl.textContent = 'критерии: 0.0 · ★ 0.0';
    reviewsListEl.innerHTML = '<p class="reviews-empty">Выберите дом на карте, чтобы посмотреть отзывы.</p>';
    return;
  }

  const critAvg = calculateHouseCriteriaAverage(house);
  const starsStats = calculateHouseStarsStats(house);
  const totalEntries = house.reviews.length;

  criteriaBadge.textContent = critAvg.toFixed(1);
  criteriaBadge.style.background = getScoreColor(critAvg);
  criteriaVerdict.textContent = getScoreVerdict(critAvg);
  criteriaCountLabelEl.textContent = `Оценок: ${totalEntries}`;

  starsBadge.textContent = `${starsStats.avg.toFixed(1)}★`;
  starsVerdict.textContent = starsStats.count > 0 ? 'Среднее по звёздам' : 'Нет отзывов';
  starsCountLabelEl.textContent = `Со звёздами: ${starsStats.count}`;

  reviewsAvgLabelEl.textContent = `критерии: ${critAvg.toFixed(1)} · ★ ${starsStats.avg.toFixed(1)}`;

  if (totalEntries === 0) {
    reviewsListEl.innerHTML = '<p class="reviews-empty">Пока нет отправленных оценок и отзывов.</p>';
    return;
  }

  reviewsListEl.innerHTML = [...house.reviews]
    .reverse()
    .map((rev, idx) => {
      const revAvg = Number(calculateCriteriaAverage(rev.scores).toFixed(1));
      const num = totalEntries - idx;
      const body = rev.comment.trim()
        ? escapeHtml(rev.comment.trim())
        : '<em>Только числовая оценка без текста</em>';
      const starBadge = rev.stars > 0
        ? `<span class="review-stars">${'★'.repeat(rev.stars)}${'☆'.repeat(5 - rev.stars)}</span>`
        : '';
      return `
        <div class="review-card">
          <div class="review-meta">
            <span>#${num}${rev.date ? ` · ${escapeHtml(rev.date)}` : ''}</span>
            <div class="review-badges">
              <span class="review-score" style="background: ${getScoreColor(revAvg)}">${revAvg.toFixed(1)}</span>
              ${starBadge}
            </div>
          </div>
          <div class="review-text">${body}</div>
        </div>
      `;
    })
    .join('');
}

function renderBuildings() {
  buildingsLayer.innerHTML = '';

  houses.forEach(house => {
    const critAvg = calculateHouseCriteriaAverage(house);
    const starsStats = calculateHouseStarsStats(house);
    const pathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pathEl.setAttribute('d', house.path);
    pathEl.setAttribute('fill', getScoreColor(critAvg));
    pathEl.setAttribute('fill-opacity', critAvg === 0 ? '0.55' : '0.85');
    pathEl.setAttribute('class', `building-shape ${house.id === selectedHouseId ? 'selected' : ''}`);
    pathEl.innerHTML = `<title>${house.address} — критерии: ${critAvg.toFixed(1)}, звёзды: ${starsStats.avg.toFixed(1)}★</title>`;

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
  document.getElementById('house-notes').value = '';
  selectedStars = 0;
  updateStarPickerUI();

  const lastScores = house.reviews.length
    ? house.reviews[house.reviews.length - 1].scores
    : { eco: 0, transport: 0, infra: 0, quiet: 0, building: 0 };

  criteriaIds.forEach(crit => {
    document.getElementById(`crit-${crit}`).value = lastScores[crit];
  });

  updateSliderLabels();
  renderHouseSummary(house);
  renderBuildings();
  renderHousesList();
  openSidebar();
}

function renderHousesList() {
  const search = document.getElementById('search-input').value.toLowerCase();
  const filter = document.getElementById('filter-index').value;

  const filtered = houses.filter(h => {
    if (!h.address.toLowerCase().includes(search)) return false;
    const avg = calculateHouseCriteriaAverage(h);
    if (filter === 'high') return avg >= 8.0;
    if (filter === 'mid') return avg >= 5.0 && avg < 8.0;
    if (filter === 'low') return avg > 0 && avg < 5.0;
    if (filter === 'zero') return avg === 0;
    return true;
  });

  housesCountEl.textContent = houses.length;
  housesListEl.innerHTML = '';

  filtered.forEach(house => {
    const critAvg = calculateHouseCriteriaAverage(house);
    const starsStats = calculateHouseStarsStats(house);
    const item = document.createElement('div');
    item.className = `house-item ${house.id === selectedHouseId ? 'active' : ''}`;
    item.innerHTML = `
      <div>
        <span class="house-item-title">${escapeHtml(house.address)}</span>
        <span class="house-item-meta">оценок: ${house.reviews.length}</span>
      </div>
      <div class="house-badges-group">
        <span class="house-badge" style="background: ${getScoreColor(critAvg)}" title="Рейтинг по критериям">${critAvg.toFixed(1)}</span>
        <span class="house-badge star-badge" title="Средняя оценка звёздами">${starsStats.avg.toFixed(1)}★</span>
      </div>
    `;
    item.addEventListener('click', () => selectHouse(house.id));
    housesListEl.appendChild(item);
  });
}

criteriaIds.forEach(id => {
  document.getElementById(`crit-${id}`).addEventListener('input', updateSliderLabels);
});

houseForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!selectedHouseId) return;

  const house = houses.find(h => h.id === selectedHouseId);
  if (!house) return;

  const scores = {};
  criteriaIds.forEach(id => {
    scores[id] = Number(document.getElementById(`crit-${id}`).value);
  });
  const comment = document.getElementById('house-notes').value.trim();
  const date = new Date().toLocaleDateString('ru-RU');
  const newReview = normalizeReview({ scores, stars: selectedStars, comment, date });

  house.reviews.push(newReview);
  document.getElementById('house-notes').value = '';
  selectedStars = 0;
  updateStarPickerUI();
  saveLocalCache();

  renderHouseSummary(house);
  renderBuildings();
  renderHousesList();

  saveBtn.disabled = true;
  saveBtn.textContent = 'Сохраняем...';
  try {
    await insertReviewToCloud(house.id, newReview);
  } catch (err) {
    console.warn('Не удалось отправить в облако, сохранено локально:', err);
  } finally {
    saveBtn.disabled = false;
    saveBtn.textContent = 'Отправить оценку';
  }
});

document.getElementById('reset-btn').addEventListener('click', async () => {
  criteriaIds.forEach(id => {
    document.getElementById(`crit-${id}`).value = 0;
  });
  document.getElementById('house-notes').value = '';
  selectedStars = 0;
  updateStarPickerUI();
  updateSliderLabels();

  if (!selectedHouseId) return;
  const house = houses.find(h => h.id === selectedHouseId);
  if (!house) return;

  const ok = window.confirm(`Очистить историю оценок и отзывов для дома «${house.address}»?`);
  if (!ok) return;

  house.reviews = [];
  saveLocalCache();

  renderHouseSummary(house);
  renderBuildings();
  renderHousesList();

  try {
    await deleteHouseReviewsFromCloud(house.id);
  } catch (err) {
    console.warn('Не удалось очистить в облаке:', err);
  }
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

const mapViewport = document.getElementById('map-viewport');
const districtMap = document.getElementById('district-map');

let scale = 1, panX = 0, panY = 0, isDragging = false, startX = 0, startY = 0;

function applyTransform() {
  districtMap.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
}

document.getElementById('zoom-in').addEventListener('click', () => {
  scale = Math.min(scale + 0.25, 3.0);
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
  scale = Math.min(Math.max(scale + delta, 0.7), 3.0);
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

mapViewport.addEventListener('touchstart', (e) => {
  if (e.touches.length !== 1 || e.target.classList.contains('building-shape')) return;
  isDragging = true;
  startX = e.touches[0].clientX - panX;
  startY = e.touches[0].clientY - panY;
}, { passive: true });

mapViewport.addEventListener('touchmove', (e) => {
  if (!isDragging || e.touches.length !== 1) return;
  panX = e.touches[0].clientX - startX;
  panY = e.touches[0].clientY - startY;
  applyTransform();
}, { passive: true });

mapViewport.addEventListener('touchend', () => {
  isDragging = false;
});

window.addEventListener('resize', () => {
  if (!isMobileView()) {
    closeSidebar();
  }
});

async function initApp() {
  updateSliderLabels();
  updateStarPickerUI();
  renderHouseSummary(null);
  renderBuildings();
  renderHousesList();

  try {
    const rows = await fetchAllReviewsFromCloud();
    if (Array.isArray(rows) && rows.length > 0) {
      const byHouse = {};
      rows.forEach(row => {
        if (!byHouse[row.house_id]) byHouse[row.house_id] = [];
        byHouse[row.house_id].push(normalizeReview(row));
      });
      houses = DISTRICT_BUILDINGS.map(b => ({
        ...b,
        reviews: byHouse[b.id] || []
      }));
      saveLocalCache();
    } else {
      // Если таблица в Supabase пока пуста, один раз засеваем стартовые данные
      houses = DISTRICT_BUILDINGS.map(b => ({
        ...b,
        reviews: (INITIAL_REVIEWS[b.id] || []).map(normalizeReview)
      }));
      const seedPayload = [];
      houses.forEach(h => {
        h.reviews.forEach(rev => {
          seedPayload.push({
            house_id: h.id,
            scores: rev.scores,
            stars: rev.stars,
            comment: rev.comment,
            review_date: rev.date
          });
        });
      });
      if (seedPayload.length > 0) {
        await fetch(REVIEWS_ENDPOINT, {
          method: 'POST',
          headers: supabaseHeaders({ Prefer: 'return=minimal' }),
          body: JSON.stringify(seedPayload)
        });
      }
      saveLocalCache();
    }

    if (selectedHouseId) {
      renderHouseSummary(houses.find(h => h.id === selectedHouseId) || null);
    }
    renderBuildings();
    renderHousesList();
  } catch (err) {
    console.warn('Облако недоступно при старте, используем локальный кэш:', err);
  }
}

initApp();
