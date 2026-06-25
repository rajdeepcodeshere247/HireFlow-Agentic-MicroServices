const fs = require('fs');
const path = require('path');

const dataPath = path.resolve(__dirname, '../../database/postgres/mock-data.json');

function readData() {
  const raw = fs.readFileSync(dataPath, 'utf8');
  return JSON.parse(raw);
}

module.exports = { readData };
