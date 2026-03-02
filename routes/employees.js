const express = require("express");
const { createEmployee, deleteEmployee, updateEmployee, getAllEmployees, getEmployeeById } = require("../controllers/employees");
const router = express.Router()


router.post("/create", createEmployee);
router.delete("/delete/:id", deleteEmployee);
router.put("/update/:id", updateEmployee);
router.get("/all", getAllEmployees);
router.get("/:id", getEmployeeById);


module.exports = router