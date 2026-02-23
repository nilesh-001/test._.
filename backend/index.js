const express = require('express')
const mongoose = require('mongoose');
const { execArgv } = require('process');
require('dotenv').config();

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Connected to the database");
}).catch((err)=>{
    console.log("Error connecting to the database", err);
})

const empSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String, 
        required: true, 
        unique: true
    },
    phone : {
        type: String, 
        required: true, 
        unique: true
    },
    department: {
        type: String,
        required: true
    },
    designation:{
        type: String, 
        required: true
    },
    salary: {
        type: String, 
        required: true
    }, 
    DoJ: {
        type: String, 
        required: true
    },
    emp_type: {
        type: String, 
        required: true
    },
    status: {
        type: String, 
        required: true
    },
});

const employee = mongoose.model("employee", empSchema);

app.post("/emp", async (req, res) => {
  try {
    const { name, email, phone, department, designation, salary, DoJ, emp_type, status } = req.body;
    const newEmployee = new employee({ name, email, phone, department, designation, salary, DoJ, emp_type, status });
    await newEmployee.save();
    res.status(201).json(newEmployee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/emp", async (req, res) => {
    try {
        const newEmployee = await employee.find();
        res.json(newEmployee);
        }
    catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
);

app.put("/emp/:id", async (req, res) => {
    try {
      const { name, phone, department, designation, salary, DoJ, emp_type, status } = req.body;
      const newEmployee = await employee.findByIdAndUpdate(
        req.params.id,
        { name, phone, department, designation, salary, DoJ, emp_type, status },
        { new: true }
      );
      if (!newEmployee) {
        return res.status(404).json({ error: "Employee not found" });
      }
      res.json(newEmployee);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
});

app.delete("/emp/:id", async (req, res) => {
    try {
      const newEmployee = await employee.findByIdAndDelete(req.params.id);
      if (!newEmployee) {
        return res.status(404).json({ error: "Employee not found" });
      }
      res.json({ message: "Employee deleted successfully" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    } });

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
