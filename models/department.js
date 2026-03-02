module.exports = (sequelize, DataTypes) => {
  const Department = sequelize.define("Department", {

    department_name:{
      type:DataTypes.STRING,
      allowNull:false
    },
   

  });

   Department.associate=(models)=>{
    Department.hasMany(models.Employee,{
      onDelete:"cascade"
    })
  }

  return Department;
};
