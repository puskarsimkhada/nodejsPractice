const express = require('express');
const path = require('path');
const hostRouter = express.Router();

hostRouter.get("/contact-us",(req, res, next) => {
    console.log("Handling /contact-us for getroute");
    res.sendFile(path.join(__dirname, '../views', 'contact.html'));
});

 hostRouter.post("/contact-us",(req, res, next) => {
    console.log("Handling /contact-us for postroute");
    res.sendFile(path.join(__dirname, '../views','success.html'));
});

module.exports = hostRouter;
