const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    status: "ok",
    data: [
      { id: 1, name: "Alex", age: 34 },
      { id: 2, name: "Max", age: 36 },
    ],
  });
});

module.exports = router;
