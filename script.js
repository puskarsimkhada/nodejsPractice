const { error } = require("console");
const fs = require("fs");

const requestHandler = (req, res) => {
  res.setHeader("Content-Type", "text/html");
  if (req.url === "/") {
    res.write(`
    <h1>Form Data</h1>
      <form action='/submit' method='POST'>
      Name: <input type='text' name='name'><br>
      Gender: <input type='radio' name='gender' value='male'> Male <input type='radio' name='gender' value='female'> Female<br>
      Email: <input type='email' name='email'><br>
      Password: <input type='password' name='password'><br>
      <input type='submit' value='Submit'>
      </form>
    `);
    return res.end();
  }
  if (req.url === "/submit" && req.method === "POST") {
    const body = [];
    req.on("data", (chunk) => {
      body.push(chunk);
      console.log("2");
    });

    req.on("end", () => {
      const parsedData = Buffer.concat(body).toString();
      const param = new URLSearchParams(parsedData);
      const fullyParsedData = Object.fromEntries(param);
      fs.writeFile("Object.txt", JSON.stringify(fullyParsedData), (error) => {
        res.setHeader("Location", "/");
        res.statusCode = 303;
        console.log("3");
        return res.end();
      });
    });
  }else{
    console.log("4");
    res.setHeader("Content-Type", "text/html");
    res.write(`<h1>Form Submitted Successfully</h1>`);
    return res.end();
  }

};

module.exports = requestHandler;
