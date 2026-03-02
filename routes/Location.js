const express = require("express");
const { createLocation, deleteLocation, updateLocation, getAlllocations, getlocationById } = require("../controllers/Location");
const router = express.Router()


router.post("/create", createLocation);
router.delete("/delete/:id", deleteLocation);
router.put("/update/:id", updateLocation);
router.get("/all", getAlllocations);
router.get("/:id", getlocationById);


module.exports = router