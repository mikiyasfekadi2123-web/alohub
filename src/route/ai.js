const express = require("express");
const router = express.Router();
const { smokeTest } = require("../controllers/aiController");
router.get("/smoke", smokeTest);
module.exports = router;
