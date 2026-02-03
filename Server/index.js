const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');
const EmployeeModel=require('./Models/Employees')
const PORT=3000;
const app=express();
app.use(express.json());
app.use(cors);

mongoose.connect('mongodb://localhost:27017/Employee')

app.post('/register',(req,res)=>{
    EmployeeModel.create(req,body)
    .status(201)
    .then(Employees=>res.json(Employees))
    .catch(err=>res.json(err))
})

app.listen('3000',()=>{
    console.log(`Server is running on port: ${PORT}`)
})

