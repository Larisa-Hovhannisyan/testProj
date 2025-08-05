const fs = require('fs').promises;
const { read } = require('fs');
const path = require('path');

const readFile = async (folder, file) => {
    const data = await fs.readFile(path.join(__dirname, '..', folder, file));
    return data
}

module.exports = {
    readFile
}