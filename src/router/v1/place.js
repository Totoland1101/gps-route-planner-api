const express = require("express");
const mainRouter = express.Router();
const router = express.Router();
const handler = require("../../handler/v1/place");

// master
router.get("/", handler.getSavedLocation);
router.post("/create/saved", handler.createSavedLocation);

router.delete("/:id", handler.deletedSavedLocation);

mainRouter.use("/place", router);

module.exports = mainRouter;
