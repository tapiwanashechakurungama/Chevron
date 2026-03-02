module.exports = (sequelize, DataTypes) => {
  const Title = sequelize.define("Title", {

    title:{
      type:DataTypes.STRING,
      allowNull:false
    },
    salaryGrade:{
      type:DataTypes.INTEGER,
      allowNull:false
    },
    salary:{
      type:DataTypes.DECIMAL,
      allowNull:false
    }
   

  });

   Title.associate=(models)=>{
    Title.hasMany(models.Employee,{
      onDelete:"cascade"
    })
  }

  return Title;
};
