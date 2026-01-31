const http = require('http');
const calRequest = require('./home');
const PORT = 3003;

const server =http.createServer(calRequest);

server.listen(PORT, () => {
    console.log(`server is running at port ${PORT}`);
 })