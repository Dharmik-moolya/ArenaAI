const express = require("express");

const router = express.Router();

const {
  askDoubt,
} = require("../controllers/doubtController");

router.post("/", askDoubt);

module.exports = router;