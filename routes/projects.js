const express = require("express");
const { getProjects } = require("../controllers/pojectController");

const router = express.Router();

router.get("/", getProjects);

module.exports = router;
