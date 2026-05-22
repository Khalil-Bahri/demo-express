const express = require("express");
const port = 3000;
const app = express();

var indexRouter = require("./routes/index");

app.use("/iset", indexRouter);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
