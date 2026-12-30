
const express = require("express");
const router = express.Router();

const {
  createMessage,
  getMessageCount,
} = require("../controllers/messageController");

router.get("/count", getMessageCount);
router.post("/", createMessage);

module.exports = router;
