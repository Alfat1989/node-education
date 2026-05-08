const express = require("express");
const { getStatuses } = require("../controllers/statusesController");

const router = express.Router();

router.get("/", getStatuses);

module.exports = router;
