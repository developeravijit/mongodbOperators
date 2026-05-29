const express = require("express");
const empRouter = require("./empRouter");
const aggregationRouter = require("./aggregation");

const router = express.Router();

// Employee
router.use("/api", empRouter);

// Aggregation
router.use("/api", aggregationRouter);

module.exports = router;
