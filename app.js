const http = require("http");
const requestHandler = require("./script");
const port = 3001;

const server= http.createServer(requestHandler);

 server.listen(port, () => {
    console.log(`server is running at port ${port}`);
 })