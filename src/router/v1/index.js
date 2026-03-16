const express = require("express");
const router = express.Router();
const mainRouter = express.Router();

const place = require("./place");
router.use(place);

mainRouter.use("/api/v1", router);

module.exports = mainRouter;
