const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'contracts.json');

function readContracts() {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

function saveContracts(contracts) {
    fs.writeFileSync(
        DATA_FILE,
        JSON.stringify(contracts, null, 2),
        'utf8'
    );
}

module.exports = {
    readContracts,
    saveContracts
};