const { Employee } = require("../models");

const createEmployee = async (req, res) => {
  try {
    const { first_name, last_name, hire_date } = req.body;
    // if (!first_name || !last_name || !hire_date) {
    //   return res.status(400).json("All fields are required");
    // }

    const createEmployee = await Employee.create(req.body);
    if (createEmployee) {
      return res.status(201).json(createEmployee);
    }
  } catch (error) {
    return res.status(500).json(error);
  }
};

const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    if (id) {
      const deleteEmployee = await Employee.destroy({ where: { id } });
      if (deleteEmployee) {
        return res.status(200).json("Employee Successfully deleted");
      }
    }
  } catch (error) {
    return res.status(500).json(error);
  }
};

const updateEmployee = async(req, res) => {
  const { id } = req.params;
  const { first_name, last_name, hire_date, employement_status, base_salary, pay_type } = req.body;
  if (!first_name || !last_name || !hire_date || !employement_status || !base_salary || !pay_type) {
    return res.status(400).json("All fields are required");
  }

  const updateEmployee = await Employee.update(req.body, { where: { id } });
  if (updateEmployee) {
    return res.status(200).json("Employee updated");
  }
}

const getAllEmployees = async(req,res)=>{
  try {
    const getAllEmployees = await Employee.findAll();
    if (getAllEmployees) {
      return res.status(200).json(getAllEmployees);
    }
  } catch (error) {
    return res.status(500).json(error);
  }
}

const getEmployeeById = async(req,res)=>{
  try {
    const { id } = req.params
    const getEmployeeById = await Employee.findByPk(id);
    if (getEmployeeById) {
      return res.status(200).json(getEmployeeById);
    }
  } catch (error) {
    return res.status(500).json(error);
  }
} 


module.exports = { createEmployee, deleteEmployee, updateEmployee, getAllEmployees, getEmployeeById };
