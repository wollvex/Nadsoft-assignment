const express = require("express");
const router = express.Router();

const { newstud, readstud, readbyid, updatebyid, deletebyid } = require("../controllers/student");

router.post("/", newstud);
router.get("/", readstud);
router.get("/:id", readbyid);
router.put("/:id",updatebyid);
router.delete("/:id",deletebyid);

module.exports = router;
