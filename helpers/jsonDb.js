const fs = require('fs');
const path = require('path');
const DB_FILE = path.join(__dirname, '..', 'db.json');

if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({
    users: [],
    courses: [],
    rooms: [],
    schedules: []
  }, null, 2));
}

function readAll() {
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}

function writeAll(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

module.exports = {
  read: (collection) => {
    const all = readAll();
    return all[collection] || [];
  },
  write: (collection, arr) => {
    const all = readAll();
    all[collection] = arr;
    writeAll(all);
  }
};
