const mongoose = require('mongoose');
const schema = mongoose.Schema;

const employeeSchema = new schema({
  name: String,
  age: Number,
  salary: Number,
  skills: [String],
  department: { name: String }
});

const Employee = mongoose.model('Employee', employeeSchema);

module.exports = Employee;
