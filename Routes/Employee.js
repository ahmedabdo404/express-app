const express = require('express');
const router = express.Router();
const Employee = require('./../models/Employee');

router.get('/getAll', async (req, res) => {
  var emps = await Employee.find()
  res.json(emps);
});

router.get('/getById/:id', async (req, res) => {
  try {
    let id = req.params.id
    console.log(id);
    var emp = await Employee.findById(id)
    res.json(emp);
  }
  catch (err) {
    res.status(400)
      .send("Invalid ID format");
  }
});

router.get('/getByName', async (req, res) => {
  let name = req.query.name
  console.log(name);
  var emp = await Employee.findOne({ name: name })
  res.json(emp);
});

router.post('/create', async (req, res) => {
  let emp = req.body;
  await Employee.create(emp)
  res.json(emp);
});

router.put('/update', async (req, res) => {
  let emp = req.body;
  await Employee.findByIdAndUpdate(emp.id, emp)
  res.json(emp);
});

router.delete('/delete/:id', async (req, res) => {
  try {
    let id = req.params.id
    console.log(id);
    await Employee.findByIdAndDelete(id)
    res.send("Deleted Successfully");
  }
  catch (err) {
    res.status(400)
      .send("Not Found - Invalid ID format");
  }
});

module.exports = router;