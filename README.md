<h1 align="center">BirthdayBot</h1>

<h3>ENG</h3>
<h4>A project, the idea of which is to flexibly send reminders of birthdays of people registered in the bot, as well as holidays</h4> 
<h5>Opportunities:</h5>
<ul>
  <li>Birthday notification on the day/in a day/three days/week</li>
  <li>Holiday notification per day/per day/three days/week</li>
  <li>Birthday/holiday notification this month</li>
</ul>

<h4>Project link: https://t.me/AnnunciationBirthdayBot</h4> 


<h6>Project for yourself</h6>

<h4>Setup</h4>

1. Copy `.env.example` to `.env` and fill in the Telegram token, admin id and PostgreSQL credentials.
2. Install dependencies, build and start from the project root (`.env` lives there):
   ```bash
   npm ci
   npm run build
   pm2 start ecosystem.config.js && pm2 save
   ```

After code changes on the server:
```bash
npm run build && pm2 restart birthday-bot
```
Use `pm2 restart`, not `pm2 reload`: with `reload` the old and new processes poll Telegram at the same time and get `409 Conflict`.

For development: `npm run dev` (ts-node and nodemon).


<h3>RU</h3>
<h4>Проект, идея которого заключается в гибкой рассылке напоминания о днях рождений записанных в бота людей, а так же праздников</h4>
<h5>Возможности:</h5>
<ul>
  <li>Уведомление о дне рождения в день/за день/три дня/неделю</li>
  <li>Уведомление о празднике в день/за день/три дня/неделю</li>
  <li>Рассылка о днях рождения/праздниках в этом месяце</li>
</ul>

<h4>Ссылка на проект: https://t.me/AnnunciationBirthdayBot</h4> 


<h6>Проект для себя</h6>

<h4>Запуск</h4>

1. Скопировать `.env.example` в `.env` и заполнить токен Telegram, id админа и доступ к PostgreSQL.
2. Установить зависимости, собрать и запустить из корня проекта (там лежит `.env`):
   ```bash
   npm ci
   npm run build
   pm2 start ecosystem.config.js && pm2 save
   ```

После изменений кода на сервере:
```bash
npm run build && pm2 restart birthday-bot
```
Используйте `pm2 restart`, а не `pm2 reload`: при `reload` старый и новый процессы одновременно опрашивают Telegram и получают `409 Conflict`.

Для разработки: `npm run dev` (ts-node и nodemon).
