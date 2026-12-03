const express = require('express');
const router = express.Router();

const { readContracts } = require('../utils/storage');

router.get('/', (req, res) => {
    const contracts = readContracts();

    const available = contracts.filter(
        contract => contract.status === 'доступен'
    ).length;

    const inProgress = contracts.filter(
        contract => contract.status === 'выполняется'
    ).length;

    const completed = contracts.filter(
        contract => contract.status === 'выполнен'
    ).length;

    const earnedCoins = contracts
        .filter(contract => contract.status === 'выполнен')
        .reduce((sum, contract) => sum + contract.reward, 0);

    const highestReward = contracts.length
        ? contracts.reduce((highest, contract) =>
            contract.reward > highest.reward ? contract : highest
        )
        : null;

    res.json({
        total: contracts.length,
        available,
        inProgress,
        completed,
        earnedCoins,
        highestReward
    });
});

module.exports = router;