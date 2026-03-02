const { Location } = require("../models");

const createLocation = async (req, res) => {
  try {
    const { location_name, location_code, country } = req.body;
    if (!location_name || !location_code || !country) {
      return res.status(400).json("All fields are required");
    }

    const createLocation = await Location.create(req.body);
    if (createLocation) {
      return res.status(201).json(createLocation);
    }
  } catch (error) {
    return res.status(500).json(error);
  }
};

const deleteLocation = async (req, res) => {
  try {
    const { id } = req.params;
    if (id) {
      const deleteLocation = await Location.destroy({ where: { id } });
      if (deleteLocation) {
        return res.status(200).json("Comment deleted");
      }
    }
  } catch (error) {
    return res.status(500).json(error);
  }
};

const updateLocation = async(req, res) => {
  const { id } = req.params;
  const { location_name, location_code, country } = req.body;
  if (!location_name || !location_code || !country) {
    return res.status(400).json("All fields are required");
  }

  const updateLocation = await Location.update(req.body, { where: { id } });
  if (updateLocation) {
    return res.status(200).json("Location updated");
  }
}

const getAlllocations = async(req,res)=>{
  try {
    const getAlllocations = await Location.findAll();
    if (getAlllocations) {
      return res.status(200).json(getAlllocations);
    }
  } catch (error) {
    return res.status(500).json(error);
  }
}

const getlocationById = async(req,res)=>{
  try {
    const { id } = req.params
    const getlocationById = await Location.findByPk(id);
    if (getlocationById) {
      return res.status(200).json(getlocationById);
    }
  } catch (error) {
    return res.status(500).json(error);
  }
} 


module.exports = { createLocation, deleteLocation, updateLocation, getAlllocations, getlocationById };
