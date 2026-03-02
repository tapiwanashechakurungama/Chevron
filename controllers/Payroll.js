const { Payroll } = require("../models");

const createPayroll = async (req, res) => {
  try {
    const { pay_period_start, pay_period_end, gross_earning, bonuses, overtime_pay, total_earning, tax_deduction, pension_deductions, other_deductions, total_deductions, net_pay } = req.body;
    if (!pay_period_start || !pay_period_end || !gross_earning || !bonuses || !overtime_pay || !total_earning || !tax_deduction || !pension_deductions || !other_deductions || !total_deductions || !net_pay) {
      return res.status(400).json("All fields are required");
    }

    const createPayroll = await Payroll.create(req.body);
    if (createPayroll) {
      return res.status(201).json(createPayroll);
    }
  } catch (error) {
    return res.status(500).json(error);
  }
};

const deletePayroll = async (req, res) => {
  try {
    const { id } = req.params;
    if (id) {
      const deletePayroll = await Payroll.destroy({ where: { id } });
      if (deletePayroll) {
        return res.status(200).json("Comment deleted");
      }
    }
  } catch (error) {
    return res.status(500).json(error);
  }
};

const updatePayroll = async(req, res) => {
  const { id } = req.params;
  const { pay_period_start, pay_period_end, gross_earning, bonuses, overtime_pay, total_earning, tax_deduction, pension_deductions, other_deductions, total_deductions, net_pay } = req.body;
  if (!pay_period_start || !pay_period_end || !gross_earning || !bonuses || !overtime_pay || !total_earning || !tax_deduction || !pension_deductions || !other_deductions || !total_deductions || !net_pay) {
    return res.status(400).json("All fields are required");
  }

  const updatePayroll = await Payroll.update(req.body, { where: { id } });
  if (updatePayroll) {
    return res.status(200).json("Payroll updated");
  }
}

const getAllPayrolls = async(req,res)=>{
  try {
    const getAllPayrolls = await Payroll.findAll();
    if (getAllPayrolls) {
      return res.status(200).json(getAllPayrolls);
    }
  } catch (error) {
    return res.status(500).json(error);
  }
}

const getPayrollById = async(req,res)=>{
  try {
    const { id } = req.params
    const getPayrollById = await Payroll.findByPk(id);
    if (getPayrollById) {
      return res.status(200).json(getPayrollById);
    }
  } catch (error) {
    return res.status(500).json(error);
  }
} 


module.exports = { createPayroll, deletePayroll, updatePayroll, getAllPayrolls, getPayrollById };
