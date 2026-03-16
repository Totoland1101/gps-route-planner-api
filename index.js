const express = require("express");
const cors = require("cors");

const routerV1 = require("./src/router/v1");

const app = express();
const PORT = 4004;

app.use(express.json());
app.use(cors());

app.use(routerV1);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});