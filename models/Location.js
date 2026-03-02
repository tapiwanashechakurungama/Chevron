module.exports = (sequelize, DataTypes) => {
  const Location = sequelize.define("Location", {

    location_name:{
      type:DataTypes.STRING,
      allowNull:false
    },
    location_code:{
      type:DataTypes.STRING,
      allowNull:false
    },
    country:{
      type:DataTypes.STRING,
      allowNull:false
    },
    
   

  });

 

  return Location;
};
