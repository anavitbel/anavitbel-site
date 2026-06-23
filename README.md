# Лендинг — Беленко Анастасия, репетитор по информатике

Статический сайт для GitHub Pages с доменом **anavitbel.online**.

## Структура

```
.
├── index.html      # Главная страница
├── css/
│   └── style.css   # Стили
├── CNAME           # Пользовательский домен для GitHub Pages
└── README.md
```

## Публикация на GitHub Pages

### 1. Создайте репозиторий

1. На [github.com](https://github.com) создайте новый публичный репозиторий (например, `anavitbel-site`).
2. Загрузите все файлы из этой папки в корень репозитория.

### 2. Включите GitHub Pages

1. Откройте репозиторий → **Settings** → **Pages**.
2. В разделе **Build and deployment**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` (или `master`) → папка **/ (root)**
3. Сохраните. Через 1–3 минуты сайт будет доступен по адресу `https://<username>.github.io/<repo>/`.

### 3. Подключите домен anavitbel.online (RuCenter)

Файл `CNAME` уже содержит домен `anavitbel.online`. После публикации:

1. В **Settings → Pages → Custom domain** укажите `anavitbel.online` и сохраните.
2. В панели **RuCenter** для домена `anavitbel.online` добавьте DNS-записи:

| Тип | Имя / Host | Значение |
|-----|------------|----------|
| A   | `@`        | `185.199.108.153` |
| A   | `@`        | `185.199.109.153` |
| A   | `@`        | `185.199.110.153` |
| A   | `@`        | `185.199.111.153` |
| CNAME | `www`    | `<username>.github.io` |

Замените `<username>` на ваш логин GitHub.

3. В GitHub Pages включите **Enforce HTTPS** (появится после проверки DNS, обычно до 24 часов).

### 4. Запись на занятия

Все кнопки «Записаться» ведут в Telegram-бот: [t.me/ACSchoolbot](https://t.me/ACSchoolbot).

## Локальный просмотр

Откройте `index.html` в браузере или запустите простой сервер:

```bash
python -m http.server 8080
```

Затем откройте http://localhost:8080

## Замена заглушек изображений

На странице используются текстовые заглушки для фото. Чтобы добавить реальные изображения:

1. Положите файлы в папку `images/` (например, `photo.jpg`, `class.jpg`).
2. Замените блоки `.photo-placeholder` и `.image-placeholder` в `index.html` на теги `<img>`.
