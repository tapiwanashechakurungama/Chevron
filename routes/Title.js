const express = require("express");
const { createTitle, deleteTitle, updateTitle, getAllTitles, getTitleById } = require("../controllers/Title");
const router = express.Router()


router.post("/create", createTitle);
router.delete("/delete/:id", deleteTitle);
router.put("/update/:id", updateTitle);
router.get("/all", getAllTitles);
router.get("/:id", getTitleById);


module.exports = router