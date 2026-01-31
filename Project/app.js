//external module
const express = require('express');
const path = require('path');
//local module
const hostRouter = require('./routes/hostRouter');
const userRouter = require('./routes/userRouter');
const rootDir = require('./utils/pathUtils');
const port = 3004;
const app = express();


app.use(express.urlencoded({ extended: true }));
app.use("/",userRouter);
app.use("/host",hostRouter);

app.use((req, res, next) => {
    console.log("404 error");
    res.status(404).sendFile(path.join(rootDir, 'views', '404error.html'));
});

 app.listen(port, () => {
    console.log(`server is running at port ${port}`);
 })