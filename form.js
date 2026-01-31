const http = require("http");
const fs = require("fs");
const port = 3000;

const server = http.createServer((req, res) => {
//   console.log(req.url, req.method, req.headers);
  res.setHeader("Content-Type", "text/html");
  if(req.url === '/'){
      res.write("<h1>Form Data</h1>");
      res.write("<form action='/submit' method='POST'>");
      res.write("Name: <input type='text' name='name'><br>");
      res.write("Gender: <input type='radio' name='gender' value='male'> Male <input type='radio' name='gender' value='female'> Female<br>");
      res.write("Email: <input type='email' name='email'><br>");
      res.write("Password: <input type='password' name='password'><br>");
      res.write("<input type='submit' value='Submit'>");
      res.write("</form>");
      return res.end();
  } else if (req.url === "/submit" && req.method === "POST") {
    const body = [];
    req.on("data", (chunk) => {
      console.log("CHUNK : ",chunk.toString());
      body.push(chunk);
      console.log("BODY :", body.toString());
    });
    req.on("end", () => {
        const parsedBody = Buffer.concat((body)).toString();
        console.log("Before : ",parsedBody);
        const param = new URLSearchParams(parsedBody);
        const data = Object.fromEntries(param);
        // const data = {};
        // for(const [key, value] of param.entries()){
        //     data[key] = value;
        // }
        console.log("After : ",data);
    });
    fs.writeFile(
      "form.txt",
      "Puskar Simkhada \n Form Submitted Successfully",
    );
    res.statusCode = 302;
    res.setHeader("Location", "/");
    return res.end();
  }
//   res.write("<a href='/' >Myntra</a> \t");
//   res.write("<a href='/men' >Men</a> \t");
//   res.write("<a href='/women' >Women</a>\t");
//   res.write("<a href='/kid' >Kid</a>\t");
//   res.write("<a href='/cart' >Cart</a>");
//   if (req.url === "/") {
//     res.write("<h1>Myntra Home Page</h1>");
//     res.write(`<h1>This is ${req.url}</h1>`);
//     return res.end();
//   } else if (req.url === "/men") {
//     res.write("<h1>Men's Section</h1>");
//     res.write(`<h1>This is ${req.url}</h1>`);
//     return res.end();
//   } else if (req.url === "/women") {
//     res.write("<h1>Women's Section</h1>");
//     res.write(`<h1>This is ${req.url}</h1>`);
//     return res.end();
//   } else if (req.url === "/kid") {
//     res.write("<h1>Kid's Section</h1>");
//     res.write(`<h1>This is ${req.url}</h1>`);
//     return res.end();
//   } else if (req.url === "/cart") {
//     res.write("<h1>Cart Section</h1>");
//     res.write(`<h1>This is ${req.url}</h1>`);
//     return res.end();
//   } 

  res.write("<h1>Random Url</h1>");
  return res.end();
});
server.listen(port, () => {
  console.log(`server is running at port ${port}`);
});
