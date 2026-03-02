const express = require("express")
const cors = require("cors")
const db = require("./models")
const EmployeesRoutes = require("./routes/employees");
const DepartmentRoutes = require("./routes/department");
const TitleRoutes = require("./routes/Title");
const LocationRoutes = require("./routes/Location");
const PayrollRoutes = require("./routes/Payroll");

const app = express()

app.use(express.json())
app.use(cors())
app.use(express.urlencoded({extended:false}))
app.use("/api/employees", EmployeesRoutes);
app.use("/api/department", DepartmentRoutes);
app.use("/api/title", TitleRoutes);
app.use("/api/location", LocationRoutes);
app.use("/api/payroll", PayrollRoutes);
app.get("/", (req,res)=>{
  res.send("Hello this logic code")
})
try {
  db.sequelize.sync()
  app.listen(5000,()=>{
  console.log("server running on port 3001")
})
} catch (error) {
  console.log(error)
  process.exit(1)
}