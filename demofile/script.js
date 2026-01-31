const fs = require('fs');
// read file
const fileRead = fs.readFileSync('text.txt');
console.log(fileRead.toString());

//write file
const writeData = fs.writeFileSync('data.txt', 'Hello Cipher');
console.log(writeData);


const {exec} = require('child_process');

exec('start chrome');