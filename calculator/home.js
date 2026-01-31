const sumHandler = require("./sum");

const calRequest = (req, res) => {
  res.setHeader("Content-Type", "text/html");
  if (req.url === "/") {
    res.write("Welcome to the Calculator Home Page </br>");
    res.write(`<a href='/calculate'>Calculator</a>`);
    return res.end();
  } else if (req.url === "/calculate") {
    res.write("<h1>Calculator Page</h1>");
    res.write('<form action="/calculate-result" method="POST">');
    res.write('Number 1: <input type="number" name="num1"><br>');
    res.write('Number 2: <input type="number" name="num2"><br>');
    res.write('<input type="submit" value="Sum">');
    res.write("</form>");
  } else if (req.url === "/calculate-result" && req.method === "POST") {
    return sumHandler(req, res);
  }

  return res.end();
};

module.exports = calRequest;
