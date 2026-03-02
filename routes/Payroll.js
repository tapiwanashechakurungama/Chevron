const express = require("express");
const { createPayroll, deletePayroll, updatePayroll, getAllPayrolls, getPayrollById } = require("../controllers/Payroll");
const router = express.Router()


router.post("/create", createPayroll);
router.delete("/delete/:id", deletePayroll);
router.put("/update/:id", updatePayroll);
router.get("/all", getAllPayrolls);
router.get("/:id", getPayrollById);


module.exports = router