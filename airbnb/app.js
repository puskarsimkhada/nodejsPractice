const express = require("express");
const userRouter  = require('./routes/userRouter');
const hostRouter  = require('./routes/hostRouter');
const rootDir = require('./utils/pathUtils');

const path = require("path");
const app = express();
const PORT = 3000;

app.use(express.urlencoded());
app.use(userRouter);
app.use("/host",hostRouter);

app.use((req, res, next) => {
    res.status(404).sendFile(path.join(rootDir,'views','404error.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
