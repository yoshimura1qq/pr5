# ARCHIVE — каталог музыкальных альбомов

Практическая работа №5, вариант 10. Статический сайт на HTML, CSS и JavaScript.

## Запуск и публикация

- Откройте index.html в браузере или запустите проект на статическом веб-сервере.
- Для GitHub Pages загрузите **всё содержимое** проекта, включая папку covers, в корень публичного репозитория. В Settings → Pages выберите Deploy from a branch, main, /(root) и Save.
- В проекте нет аудиозаписей и функции воспроизведения. Избранное — это каталогизированный список любимых треков, а не потоковый сервис.

## Функции

- Стартовая коллекция из шести релизов и 67 треков, поиск по названию, исполнителю и жанру, сортировка по исполнителю и году.
- Выбор альбома, оценки 1–5, динамическое добавление альбомов и треков, избранное.
- localStorage: массив альбомов (ключ archive-albums-v1); sessionStorage: id выбранного альбома (ключ archive-selected-album-v1).
- Валидация исполнителя, названия и длительности регулярными выражениями; проверка года, жанра и необязательного URL обложки. Данные пользователя добавляются в DOM через textContent.

## Источники сведений о треках и обложках

Метаданные разных цифровых изданий могут различаться на секунду; в каталоге использованы указанные ниже версии. Жанры указаны как ориентиры для учебной классификации.

- Ecco2k — E: [YEAR0001](https://year0001.com/label/cases/yr0096); изображение виниловой обложки: [Thrills](https://thrills.cl/products/vinilo-e-ecco2k).
- Kanye West — Yeezus: [TIDAL](https://tidal.com/album/yeezus/20753857); изображение: [nss magazine](https://www.nssmag.com/en/art-design/22790/album-cover-virgil-abloh).
- Kanye West — ye: [TIDAL](https://tidal.com/album/ye/98156343); изображение: [Shazam](https://www.shazam.com/song/1441456791/violent-crimes).
- Kanye West — Graduation: [Apple Music](https://music.apple.com/us/album/graduation/1442845779); изображение: [Foul Play Records](https://foulplayrecords.com/products/kanye-west-graduation-deluxe-edition).
- Sematary — Butcher House: [TIDAL](https://tidal.com/track/270606649); изображение: [SoundCloud](https://soundcloud.com/underground-music-archive/sets/sematary-butcher-house-mixtape).
- Sematary — Rainbow Bridge: [MusicBrainz](https://musicbrainz.org/release/26848505-8f8c-4862-9c12-31f4e6f7b8dc/disc/1); изображение CD: [Grailed](https://www.grailed.com/listings/77987588-haunted-mound-haunted-mound-sematary-rainbow-bridge-1-cd).

Обложки принадлежат соответствующим правообладателям; используются как иллюстрации релизов в учебном проекте.
