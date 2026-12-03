const express = require('express');
const cors = require('cors');

const contractsRouter = require('./routes/contracts');
const statsRouter = require('./routes/stats');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

//главная:
app.get('/', (req, res) => {
    res.json({
        message: 'Гильдия приключений [НАЗВАНИЕ КРУТОЕ 228 В КОНЦЕ ОБЯЗАТЕЛЬНО] - сервер работает!'
    });
});

//маршрутики:
app.use('/contracts', contractsRouter);
app.use('/stats', statsRouter);

//обработочка:
app.use((req, res) => {
    res.status(404).json({message: 'нету такого!'});
});

//запускаем сервак:
app.listen(PORT, () => {console.log(`Сервер запущен: http://localhost:${PORT}`);});