const express = require('express');
const router = express.Router();

const { readContracts, saveContracts } = require('../utils/storage');
////ПРЕДУПРЕЖДЕНИЕ: ТУТ КОММЕНТЫ МНОГО
//все контракты получить / фильтр по статусу
router.get('/', (req, res) => {
    let contracts = readContracts();

    if (req.query.status) {
        contracts = contracts.filter(
            contract => contract.status === req.query.status
        );
    }
    res.json(contracts);
});
////////////////////////////////////////////////////////////////
//контаркт по айдишнику
router.get('/:id', (req, res) => {
    const contracts = readContracts();
    const contract = contracts.find(
        item => item.id === Number(req.params.id)
    );

    if (!contract) {
        return res.status(404).json({ message: 'Контракт не найден' });
    }

    res.json(contract);
});
////////////////////////////////////////////////////////////////
//новый
router.post('/', (req, res) => {
    const { title, description, difficulty, reward } = req.body;

    if (!title || !title.trim()) 
    {
        return res.status(400).json({ message: 'ЭЙ! название обязательно' });
    }
    if (!Number.isInteger(difficulty) || difficulty < 1 || difficulty > 5) 
    {
        return res.status(400).json({ message: 'СЛОЖНОСТЬ ОТ 1 ДО 5' });
    }
    if (typeof reward !== 'number' || !Number.isFinite(reward) || reward <= 0) 
    {
        return res.status(400).json({ message: 'НАГРАДА ПОЛОЖИТЕЛЬНАЯ!!!' });
    }

    const contracts = readContracts();

    const newContract = {
        id: contracts.length
        ? Math.max(...contracts.map(item => item.id)) + 1
        : 1,
        title: title.trim(),
        description: description || '',
        difficulty,
        reward,
        status: 'доступен'
    };

    contracts.push(newContract);
    saveContracts(contracts);

    res.status(201).json(newContract);
});
////////////////////////////////////////////////////////////////
//менять:
router.put('/:id', (req, res) => {
    const contracts = readContracts();
    const contract = contracts.find(
        item => item.id === Number(req.params.id)
    );

    if (!contract) 
    {
        return res.status(404).json({ message: 'НЕТУ ТАКОГО' });
    }

    if (contract.status === 'выполнен') 
    {
        return res.status(409).json({ message: 'нельзя изменить то, что выполнено!' });
    }

    const { title, description, difficulty, reward } = req.body;

    if (title !== undefined && (typeof title !== 'string' || !title.trim())) 
    {
        return res.status(400).json({ message: 'название не может быть пустым' });
    }

    if (difficulty !== undefined && (!Number.isInteger(difficulty) || difficulty < 1 || difficulty > 5)) 
    {
        return res.status(400).json({ message: 'СЛОЖНОСТЬ ОТ 1 ДО 5' });
    }

    if (reward !== undefined && (typeof reward !== 'number' || !Number.isFinite(reward) || reward <= 0)) 
    {
        return res.status(400).json({ message: 'НАГРАДА ПОЛОЖИТЕЛЬНАЯ!!' });
    }

    if (title !== undefined) contract.title = title.trim();
    if (description !== undefined) contract.description = description;
    if (difficulty !== undefined) contract.difficulty = difficulty;
    if (reward !== undefined) contract.reward = reward;

    saveContracts(contracts);
    res.json(contract);
});
////////////////////////////////////////////////////////////////
//принять:
router.post('/:id/accept', (req, res) => 
{
    const contracts = readContracts();
    const contract = contracts.find(
        item => item.id === Number(req.params.id)
    );

    if (!contract) 
    {
        return res.status(404).json({ message: 'нету такого1' });
    }

    if (contract.status !== 'доступен') {
        return res.status(409).json({message: 'только доступный надо!'});
    }

    contract.status = 'выполняется';
    saveContracts(contracts);

    res.json(contract);
});
////////////////////////////////////////////////////////////////
//завершить!
router.post('/:id/complete', (req, res) => 
{
    const contracts = readContracts();
    const contract = contracts.find(
        item => item.id === Number(req.params.id)
    );

    if (!contract) 
    {
        return res.status(404).json({ message: 'нету такого!' });
    }

    if (contract.status !== 'выполняется') 
    {
        return res.status(409).json({message: 'только выполняемый завершить можна!'});
    }

    contract.status = 'выполнен';
    saveContracts(contracts);

    res.json(contract);
});
////////////////////////////////////////////////////////////////
//отмена!
router.post('/:id/cancel', (req, res) => 
{
    const contracts = readContracts();
    const contract = contracts.find(
        item => item.id === Number(req.params.id)
    );

    if (!contract) 
    {
        return res.status(404).json({ message: 'нету такогО!' });
    }

    if (contract.status !== 'выполняется') 
    {
        return res.status(409).json({ message: 'ОТМЕНИТЬ ТОЛЬКО ВЫПОЛНЯЕМЫЙ МОЖНА!'});
    }

    contract.status = 'доступен';
    saveContracts(contracts);

    res.json(contract);
});
////////////////////////////////////////////////////////////////
// Удалить доступный контракт
router.delete('/:id', (req, res) => 
{
    const contracts = readContracts();
    const index = contracts.findIndex(
        item => item.id === Number(req.params.id)
    );

    if (index === -1) 
    {
        return res.status(404).json({ message: 'нету такого!' });
    }

    if (contracts[index].status !== 'доступен') 
    {
        return res.status(409).json({ message: 'тольо доступынй можно!'});
    }

    const deletedContract = contracts.splice(index, 1)[0];
    saveContracts(contracts);

    res.json({
        message: 'Контракт удалён',
        contract: deletedContract
    });
});
////////////////////////////////////////////////////////////////
module.exports = router;