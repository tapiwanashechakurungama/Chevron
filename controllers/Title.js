const { Title } = require("../models");

const createTitle = async (req, res) => {
  try {
    const { title , salaryGrade , salary } = req.body;
    if (!title) {
      return res.status(400).json("All fields are required");
    }

    const createTitle = await Title.create(req.body);
    if (createTitle) {
      return res.status(201).json(createTitle);
    }
  } catch (error) {
    return res.status(500).json(error);
  }
};

const deleteTitle = async (req, res) => {
  try {
    const { id } = req.params;
    if (id) {
      const deleteTitle = await Title.destroy({ where: { id } });
      if (deleteTitle) {
        return res.status(200).json("Comment deleted");
      }
    }
  } catch (error) {
    return res.status(500).json(error);
  }
};

const updateTitle = async(req, res) => {
  const { id } = req.params;
  const { title , salaryGrade , salary } = req.body;
  if (!title) {
    return res.status(400).json("All fields are required");
  }

  const updateTitle = await Title.update(req.body, { where: { id } });
  if (updateTitle) {
    return res.status(200).json("Title updated");
  }
}

const getAllTitles = async(req,res)=>{
  try {
    const getAllTitles = await Title.findAll();
    if (getAllTitles) {
      return res.status(200).json(getAllTitles);
    }
  } catch (error) {
    return res.status(500).json(error);
  }
}

const getTitleById = async(req,res)=>{
  try {
    const { id } = req.params
    const getTitleById = await Title.findByPk(id);
    if (getTitleById) {
      return res.status(200).json(getTitleById);
    }
  } catch (error) {
    return res.status(500).json(error);
  }
} 


module.exports = { createTitle, deleteTitle, updateTitle, getAllTitles, getTitleById };
