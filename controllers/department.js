const { Department } = require("../models");

const createDepartment = async (req, res) => {
  try {
    const { department_name } = req.body;
    if (!department_name) {
      return res.status(400).json("All fields are required");
    }

    const createDepartment = await Department.create(req.body);
    if (createDepartment) {
      return res.status(201).json(createDepartment);
    }
  } catch (error) {
    return res.status(500).json(error);
  }
};

const deleteDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    if (id) {
      const deleteDepartment = await Department.destroy({ where: { id } });
      if (deleteDepartment) {
        return res.status(200).json("Comment deleted");
      }
    }
  } catch (error) {
    return res.status(500).json(error);
  }
};

const updateDepartment = async(req, res) => {
  const { id } = req.params;
  const { department_name } = req.body;
  if (!department_name) {
    return res.status(400).json("All fields are required");
  }

  const updateDepartment = await Department.update(req.body, { where: { id } });
  if (updateDepartment) {
    return res.status(200).json("Department updated");
  }
}

const getAllDepartments = async(req,res)=>{
  try {
    const getAllDepartments = await Department.findAll();
    if (getAllDepartments) {
      return res.status(200).json(getAllDepartments);
    }
  } catch (error) {
    return res.status(500).json(error);
  }
}

const getDepartmentById = async(req,res)=>{
  try {
    const { id } = req.params
    const getDepartmentById = await Department.findByPk(id);
    if (getDepartmentById) {
      return res.status(200).json(getDepartmentById);
    }
  } catch (error) {
    return res.status(500).json(error);
  }
} 


module.exports = { createDepartment, deleteDepartment, updateDepartment, getAllDepartments, getDepartmentById };
