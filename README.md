# Family website

Это статический сайт-визитка на основе PDF.

## Что менять

- Тексты, контакты, ссылки и список документов: `site-data.js`
- Фото семьи: `assets/photos/denis.png`, `assets/photos/nika.png`, `assets/photos/agata.png`
- Финансовые документы: положить файлы в `assets/financial-evidence/`, затем добавить их в `evidenceDocuments` в `site-data.js`

## Как открыть

Откройте `index.html` в браузере. Для проверки через локальный сервер можно запустить:

```bash
python3 -m http.server 8080
```

и открыть `http://localhost:8080/family-website/`.
