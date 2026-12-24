// Сокращённая функция для получения элементов по id.
const $ = id => document.getElementById(id);
const ALBUMS_KEY = 'archive-albums-v1';
const SELECTED_KEY = 'archive-selected-album-v1';
const nameRegex = /^.{2,100}$/u;
const durationRegex = /^\d{1,3}:[0-5]\d$/;

// Web Storage хранит строки. Массив преобразуется в JSON перед записью.
function loadAlbums() {
    try {
        const value = localStorage.getItem(ALBUMS_KEY);
        if (value !== null) {
            const parsed = JSON.parse(value);
            if (Array.isArray(parsed)) return parsed;
        }
        // При первом запуске записываем стартовую коллекцию.
        localStorage.setItem(ALBUMS_KEY, JSON.stringify(initialAlbums));
    } catch (error) {
        showStatus('Хранилище браузера недоступно. Данные могут не сохраниться.', true);
    }
    return JSON.parse(JSON.stringify(initialAlbums));
}

let albums = loadAlbums();

function loadSelected() {
    try {
        return sessionStorage.getItem(SELECTED_KEY);
    } catch (error) {
        return null;
    }
}

let selectedId = loadSelected();
if (!albums.some(album => album.id === selectedId)) {
    selectedId = albums.length ? albums[0].id : null;
}

function showStatus(text, isError = false) {
    $('appStatus').textContent = text;
    $('appStatus').classList.toggle('error', isError);
}

function saveAlbums(message = '') {
    try {
        localStorage.setItem(ALBUMS_KEY, JSON.stringify(albums));
        showStatus(message);
        return true;
    } catch (error) {
        showStatus('Изменения видны сейчас, но не сохранены в браузере.', true);
        return false;
    }
}

// Выбранный альбом сохраняем отдельно в sessionStorage (для текущей вкладки).
function saveSelected() {
    try {
        if (selectedId === null) sessionStorage.removeItem(SELECTED_KEY);
        else sessionStorage.setItem(SELECTED_KEY, selectedId);
    } catch (error) {
        // Каталог работает и при отключённом sessionStorage.
    }
}

// Создаём DOM-узлы. Пользовательский текст добавляется через textContent.
function element(tag, className = '', text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

// Обложка с запасным вариантом, если изображение отсутствует или не загрузилось.
function coverElement(album) {
    const cover = element('div', 'cover');
    const initial = element('span', 'cover-initial', album.title.slice(0, 2).toUpperCase());
    cover.append(initial);
    if (album.cover) {
        const image = element('img');
        image.src = album.cover;
        image.alt = 'Обложка ' + album.title;
        image.addEventListener('error', () => image.remove());
        cover.append(image);
    }
    return cover;
}

function selectedAlbum() {
    return albums.find(album => album.id === selectedId);
}

function plural(count, forms) {
    const last = count % 10;
    const tens = count % 100;
    return forms[tens >= 11 && tens <= 14 ? 2 : last === 1 ? 0 : last >= 2 && last <= 4 ? 1 : 2];
}

function seconds(duration) {
    const [minutes, secs] = duration.split(':').map(Number);
    return minutes * 60 + secs;
}

function timeText(total) {
    return Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0');
}

function updateStats() {
    const trackTotal = albums.reduce((sum, album) => sum + album.tracks.length, 0);
    const favoriteTotal = getFavorites().length;
    $('collectionSummary').textContent = albums.length + ' ' + plural(albums.length, ['альбом', 'альбома', 'альбомов']) +
        ' · ' + trackTotal + ' ' + plural(trackTotal, ['трек', 'трека', 'треков']);
    $('navFavCount').textContent = favoriteTotal;
}

// Фильтрация и сортировка работают с копией массива, не меняя сохранённый порядок.
function getVisibleAlbums() {
    const query = $('search').value.trim().toLowerCase();
    const sorted = albums.filter(album =>
        [album.artist, album.title, album.genre].join(' ').toLowerCase().includes(query)
    );

    switch ($('sort').value) {
        case 'year-desc': sorted.sort((a, b) => b.year - a.year); break;
        case 'year-asc': sorted.sort((a, b) => a.year - b.year); break;
        case 'artist': sorted.sort((a, b) => a.artist.localeCompare(b.artist) || a.title.localeCompare(b.title)); break;
    }
    return sorted;
}

function renderAlbums() {
    const visible = getVisibleAlbums();
    $('albumGrid').replaceChildren();
    $('albumCount').textContent = visible.length;
    $('albumEmpty').hidden = visible.length > 0;

    for (const album of visible) {
        const card = element('button', 'album-card');
        card.type = 'button';
        card.classList.toggle('selected', album.id === selectedId);
        card.setAttribute('aria-pressed', String(album.id === selectedId));
        const meta = element('span', 'album-meta');
        meta.append(element('span', '', album.year + ' · ' + album.genre),
            element('span', '', album.rating ? '★ ' + album.rating + '/5' : '—'));
        card.append(coverElement(album), element('span', 'album-title', album.title),
            element('span', 'album-artist', album.artist), meta);
        card.addEventListener('click', () => selectAlbum(album.id, true));
        $('albumGrid').append(card);
    }
}

function selectAlbum(id, scroll = false) {
    if (!albums.some(album => album.id === id)) return;
    selectedId = id;
    saveSelected();
    closeTrackForm();
    renderAll();
    if (scroll && window.innerWidth <= 700) {
        $('detailPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Пользовательская оценка от 1 до 5. Повторное нажатие снимает оценку.
function renderRating(album) {
    $('rating').replaceChildren();
    for (let rating = 1; rating <= 5; rating++) {
        const button = element('button', 'star' + (rating <= album.rating ? ' on' : ''), '★');
        button.type = 'button';
        button.setAttribute('aria-label', 'Оценка ' + rating + ' из 5');
        button.setAttribute('aria-pressed', String(album.rating === rating));
        button.addEventListener('click', function () {
            album.rating = album.rating === rating ? 0 : rating;
            saveAlbums('Оценка обновлена.');
            renderAll();
        });
        $('rating').append(button);
    }
    $('ratingLabel').textContent = album.rating ? album.rating + '/5' : 'Не оценён';
}

function favoriteButton(album, index) {
    const track = album.tracks[index];
    const button = element('button', 'favorite-btn' + (track.isFavorite ? ' on' : ''), track.isFavorite ? '♥' : '♡');
    button.type = 'button';
    button.title = track.isFavorite ? 'Убрать из избранного' : 'В избранное';
    button.setAttribute('aria-label', button.title + ': ' + track.name);
    button.setAttribute('aria-pressed', String(track.isFavorite));
    button.addEventListener('click', () => toggleFavorite(album.id, index));
    return button;
}

function renderDetail() {
    const album = selectedAlbum();
    $('detailPanel').hidden = !album;
    if (!album) return;
    $('detailCover').replaceChildren(coverElement(album));
    $('detailTitle').textContent = album.title;
    $('detailArtist').textContent = album.artist;
    const total = album.tracks.reduce((sum, track) => sum + seconds(track.duration), 0);
    $('detailMeta').textContent = album.year + ' · ' + album.genre + ' · ' + timeText(total);
    renderRating(album);
    $('trackCount').textContent = album.tracks.length;
    $('trackList').replaceChildren();
    $('trackEmpty').hidden = album.tracks.length > 0;

    album.tracks.forEach((track, index) => {
        const row = element('div', 'track-row');
        row.append(element('span', 'track-index', String(index + 1).padStart(2, '0')),
            element('span', 'track-name', track.name),
            element('span', 'track-duration', track.duration),
            favoriteButton(album, index));
        $('trackList').append(row);
    });
}

// Плейлист строится автоматически из треков с isFavorite === true.
function getFavorites() {
    const result = [];
    for (const album of albums) {
        album.tracks.forEach((track, index) => {
            if (track.isFavorite) result.push({ album, track, index });
        });
    }
    return result;
}

function toggleFavorite(id, index) {
    const album = albums.find(item => item.id === id);
    if (!album || !album.tracks[index]) return;
    const track = album.tracks[index];
    track.isFavorite = !track.isFavorite;
    saveAlbums(track.isFavorite ? 'Трек добавлен в избранное.' : 'Трек убран из избранного.');
    renderAll();
}

function renderFavorites() {
    const favorites = getFavorites();
    $('favoriteList').replaceChildren();
    $('favoriteEmpty').hidden = favorites.length > 0;
    $('favoriteCount').textContent = favorites.length;
    const total = favorites.reduce((sum, item) => sum + seconds(item.track.duration), 0);
    $('favoritesSummary').textContent = favorites.length + ' ' + plural(favorites.length, ['трек', 'трека', 'треков']) + ' · ' + timeText(total);

    favorites.forEach(({ album, track, index }) => {
        const row = element('div', 'favorite-row');
        const info = element('div');
        const link = element('button', 'favorite-album', album.artist + ' · ' + album.title);
        link.type = 'button';
        link.addEventListener('click', function () {
            showPage('catalog');
            $('search').value = '';
            selectAlbum(album.id, true);
        });
        info.append(element('div', 'favorite-title', track.name), link);
        row.append(coverElement(album), info, element('span', 'track-duration', track.duration), favoriteButton(album, index));
        $('favoriteList').append(row);
    });
}

function renderAll() {
    renderAlbums();
    renderDetail();
    renderFavorites();
    updateStats();
}

function showPage(page) {
    const catalog = page === 'catalog';
    $('catalogPage').hidden = !catalog;
    $('favoritesPage').hidden = catalog;
    $('navCatalog').classList.toggle('active', catalog);
    $('navFavorites').classList.toggle('active', !catalog);
    if (catalog) {
        $('navCatalog').setAttribute('aria-current', 'page');
        $('navFavorites').removeAttribute('aria-current');
    } else {
        $('navFavorites').setAttribute('aria-current', 'page');
        $('navCatalog').removeAttribute('aria-current');
    }
}

// Правила валидации. Обязательная проверка длины и формата через regex.
const fieldRules = {
    artist: { test: value => nameRegex.test(value), message: 'Введите от 2 до 100 символов.' },
    title: { test: value => nameRegex.test(value), message: 'Введите от 2 до 100 символов.' },
    year: { test: value => /^\d{4}$/.test(value) && +value >= 1900 && +value <= new Date().getFullYear() + 1, message: 'Введите корректный год (4 цифры).' },
    genre: { test: value => /^.{2,60}$/u.test(value), message: 'Введите от 2 до 60 символов.' },
    cover: { test: value => {
        if (!value) return true;
        try {
            const url = new URL(value);
            return url.protocol === 'https:' || url.protocol === 'http:';
        } catch (error) { return false; }
    }, message: 'Введите ссылку http:// или https://.' },
    trackName: { test: value => nameRegex.test(value), message: 'Введите от 2 до 100 символов.' },
    duration: { test: value => durationRegex.test(value), message: 'Формат М:СС, секунды от 00 до 59.' }
};

function validateField(id) {
    const input = $(id);
    const rule = fieldRules[id];
    const valid = rule.test(input.value.trim());
    $(id + 'Error').textContent = valid ? '' : rule.message;
    input.classList.toggle('invalid', !valid);
    input.setAttribute('aria-invalid', String(!valid));
    return valid;
}

// Проверяются все поля сразу, а не только первое, в котором есть ошибка.
function validateForm(ids) {
    const results = ids.map(validateField);
    const firstInvalid = results.indexOf(false);
    if (firstInvalid !== -1) $(ids[firstInvalid]).focus();
    return firstInvalid === -1;
}

const albumFields = ['artist', 'title', 'year', 'genre', 'cover'];
const trackFields = ['trackName', 'duration'];
function clearErrors(ids) {
    ids.forEach(id => {
        $(id + 'Error').textContent = '';
        $(id).classList.remove('invalid');
        $(id).removeAttribute('aria-invalid');
    });
}

Object.keys(fieldRules).forEach(id => {
    $(id).addEventListener('input', () => validateField(id));
});

function openAlbumForm() {
    showPage('catalog');
    $('albumFormPanel').hidden = false;
    $('albumFormPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
    $('artist').focus({ preventScroll: true });
}

function closeAlbumForm() {
    $('albumFormPanel').hidden = true;
    $('albumForm').reset();
    clearErrors(albumFields);
}

// Новый альбом добавляется в массив и сразу отображается в каталоге.
$('albumForm').addEventListener('submit', event => {
    event.preventDefault();
    if (!validateForm(albumFields)) return;

    const album = {
        id: 'album-' + Date.now() + '-' + Math.random().toString(36).slice(2),
        artist: $('artist').value.trim(),
        title: $('title').value.trim(),
        year: Number($('year').value),
        genre: $('genre').value.trim(),
        cover: $('cover').value.trim(),
        rating: 0,
        tracks: []
    };
    albums.push(album);
    saveAlbums('Альбом добавлен.');
    $('search').value = '';
    closeAlbumForm();
    selectAlbum(album.id);
    $('catalogHeading').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

function closeTrackForm() {
    $('trackForm').hidden = true;
    $('trackForm').reset();
    clearErrors(trackFields);
}

$('openTrackForm').addEventListener('click', () => {
    $('trackForm').hidden = !$('trackForm').hidden;
    if (!$('trackForm').hidden) $('trackName').focus();
});

// Добавляем трек именно в выбранный альбом.
$('trackForm').addEventListener('submit', event => {
    event.preventDefault();
    const album = selectedAlbum();
    if (!album || !validateForm(trackFields)) return;
    album.tracks.push({
        name: $('trackName').value.trim(),
        duration: $('duration').value.trim(),
        isFavorite: false
    });
    saveAlbums('Трек добавлен.');
    closeTrackForm();
    renderAll();
});

$('cancelTrack').addEventListener('click', closeTrackForm);
$('openAlbumForm').addEventListener('click', openAlbumForm);
$('cancelAlbum').addEventListener('click', closeAlbumForm);
$('navCatalog').addEventListener('click', () => showPage('catalog'));
$('navFavorites').addEventListener('click', () => showPage('favorites'));
$('backCatalog').addEventListener('click', () => showPage('catalog'));
$('search').addEventListener('input', renderAlbums);
$('sort').addEventListener('change', renderAlbums);

// При изменениях в соседней вкладке обновляем локальную коллекцию.
window.addEventListener('storage', event => {
    if (event.key !== ALBUMS_KEY && event.key !== null) return;
    albums = loadAlbums();
    if (!albums.some(album => album.id === selectedId)) {
        selectedId = albums.length ? albums[0].id : null;
        saveSelected();
    }
    renderAll();
});

saveSelected();
renderAll();
