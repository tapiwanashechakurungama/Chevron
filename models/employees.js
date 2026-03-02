module.exports = (sequelize, DataTypes) => {
  const Employee = sequelize.define("Employee", {
    first_name:{
      type:DataTypes.STRING,
      allowNull:false
    },
    last_Name:{
      type:DataTypes.STRING,
      allowNull:false
    },
    hire_date:{
      type:DataTypes.DATE,
      allowNull:false
    },
    employement_status:{
      type:DataTypes.STRING,
      allowNull:false
    },
    base_salary:{
      type:DataTypes.DECIMAL,
      allowNull:false
    },
    pay_type:{
      type:DataTypes.STRING,
      allowNull:false
    },

  });

  return Employee;
};
