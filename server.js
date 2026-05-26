const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

const classes = [
  { id: 'tt', title: 'Тяжёлые танки', image: 'https://i.ytimg.com/vi/xZ9ZgpYuxZw/maxresdefault.jpg', description: 'Основная фронтовая сила с максимальной защитой и высоким разовым уроном.' },
  { id: 'st', title: 'Средние танки', image: 'https://i.ytimg.com/vi/JSQjKXhgg48/maxresdefault.jpg', description: 'Универсальные машины для манёвров, поддержки и фланговых действий.' },
  { id: 'lt', title: 'Лёгкие танки', image: 'https://i.ytimg.com/vi/_gnKBRkaFaE/maxresdefault.jpg', description: 'Разведка и высокая мобильность для поиска и передачи информации.' },
  { id: 'pt', title: 'ПТ-САУ', image: 'https://i.ytimg.com/vi/JZ726qrWtqQ/maxresdefault.jpg', description: 'Скрытые позиции и точные выстрелы по важным целям.' },
  { id: 'arta', title: 'Артиллерия', image: 'https://i.ytimg.com/vi/5Yxr-LtFks8/maxresdefault.jpg', description: 'Дальний огонь для поддержки команды и контроля зоны.' }
];

app.use(express.static(path.join(__dirname)));
app.get('/api/classes', (req, res) => {
  res.json(classes);
});
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
