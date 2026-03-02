const express = require("express");
const { createDepartment, deleteDepartment, updateDepartment, getAllDepartments, getDepartmentById } = require("../controllers/department");
const router = express.Router()


router.post("/create", createDepartment);
router.delete("/delete/:id", deleteDepartment);
router.put("/update/:id", updateDepartment);
router.get("/all", getAllDepartments);
router.get("/:id", getDepartmentById);


module.exports = router