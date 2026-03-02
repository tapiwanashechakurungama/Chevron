module.exports = (sequelize, DataTypes) => {
  const Payroll = sequelize.define("Payroll", {

   pay_period_start:{
      type:DataTypes.STRING,
      allowNull:false
    },
    pay_period_end:{
      type:DataTypes.STRING,
      allowNull:false
    },
    gross_earning:{
        type:DataTypes.STRING,
        allowNull:false
    },
    bonuses:{
        type:DataTypes.STRING,
        allowNull:true
    },
    overtime_pay:{
        type:DataTypes.STRING,
        allowNull:true
    },
    total_earning:{
        type:DataTypes.STRING,
        allowNull:false
    },
    tax_deduction:{
        type:DataTypes.STRING,
        allowNull:true
    },
    pension_deductions:{
        type:DataTypes.STRING,
        allowNull:true
    },
    other_deductions:{
        type:DataTypes.STRING,
        allowNull:true
    },
    total_deductions:{
        type:DataTypes.STRING,
        allowNull:false
    },
    net_pay:{
        type:DataTypes.STRING,
        allowNull:false
    }

    
   

  });

   Payroll.associate=(models)=>{
    Payroll.hasMany(models.Employee,{
      onDelete:"cascade"
    })
  }



  return Payroll;
};

