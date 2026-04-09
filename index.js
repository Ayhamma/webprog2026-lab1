const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.text({ type: '*/*' }));;

// Заголовок для всех маршрутов
app.use((req, res, next) => {
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.set(
    'Access-Control-Allow-Headers',
    'x-test,ngrok-skip-browser-warning,Content-Type,Accept,Access-Control-Allow-Headers'
  );

  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }

  next();
});

// Задание 1
app.get('/', (req, res) => {
  res.set('X-Author', 'ayham');
  res.type('text/plain; charset=utf-8');
  res.send('ayham');
});

// Задание 2 и 3
app.get('/login/', (req, res) => {
  res.type('text/plain; charset=utf-8');
  res.send('ayham');
});

// Задание 2
app.get('/sample/', (req, res) => {
  res.type('text/plain; charset=utf-8');
  res.send('function task(x) { return x * x; }');
});

// Задание 3
app.get('/promise/', (req, res) => {
  res.type('text/plain; charset=utf-8');
  res.send(
    'function task(x) { return new Promise((resolve, reject) => { if (x < 18) { resolve(\"yes\"); } else { reject(\"no\"); } }); }'
  );
});

// Задание 3
app.get('/fetch/', (req, res) => {
  res.type('html');
  res.send(`<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Fetch task</title>
</head>
<body>
  <input id="inp" type="text" />
  <button id="bt" type="button">Получить</button>

  <script>
    const inp = document.getElementById('inp');
    const bt = document.getElementById('bt');

    bt.addEventListener('click', async () => {
      try {
        const response = await fetch(inp.value);
        const text = await response.text();
        inp.value = text;
      } catch (error) {
        inp.value = 'error';
      }
    });
  </script>
</body>
</html>`);
});

app.all('/result4/', (req, res) => {
  const xTestHeader = req.headers['x-test'] || '';
  const bodyData = typeof req.body === 'string' ? req.body : '';

  res.json({
    message: 'ayham',
    'x-result': xTestHeader,
    'x-body': bodyData
  });
});

// ===== ЗАДАНИЕ 5 =====

// Часть A — маршрут /DDMMYY
app.get('/:ddmmyy(\\d{6})', (req, res) => {

  const now = new Date();

  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();

  res.json({
    date: `${day}-${month}-${year}`,
    login: 'ayham'
  });

});

// Часть B — переворот строки
app.get('/api/rv/:text([a-z]+)', (req, res) => {

  const text = req.params.text;

  const reversed =
    text
      .split('')
      .reverse()
      .join('');

  res.type('text/plain; charset=utf-8');
  res.send(reversed);

});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});



