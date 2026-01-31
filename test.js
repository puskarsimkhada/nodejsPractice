// const {Worker} = require('worker_threads');
// console.time('start');
// new Worker("./a");
// new Worker("./b");
// new Worker("./c");

//environment variable
// const environmentVariables = process.env.num;
// console.log(environmentVariables);

// const {exec} = require('child_process');
// exec(`powershell -Command "setx variable_name2 'messi'"`);

// console.timeEnd('start');

//reading file
// const fs = require("fs");
// const fileData = fs.readFileSync("./.env").toString();
// fileData.split("[/!@#$%^&*/]").forEach((data) => {
//     const [key, value] = data.split("=")
//     process.env[key] = value;
//     console.log(`Key is ${key} and value is ${value}`);
// });

// console.log(process.env);

// setInterval(() => {
//     const a = process.env;
//     console.log("hello")
// }, 1000);
// console.log(fileData.split("\n"));