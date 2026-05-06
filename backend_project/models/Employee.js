const mongoose = require('mongoose') // Import mongoose so we can create a schema and model.

const employeeSchema = new mongoose.Schema({ // Create the employee schema that describes the data shape.
  employeeNumber: { type: String, required: true, unique: true }, // Store the employee number and require it to be unique.
  firstName: { type: String, required: true }, // Store the employee first name.
  lastName: { type: String, required: true }, // Store the employee last name.
  address: { type: String, required: true }, // Store the employee address.
  position: { type: String, required: true }, // Store the employee position.
  telephone: { type: String, required: true }, // Store the employee telephone number.
  gender: { type: String, required: true }, // Store the employee gender.
  hiredDate: { type: Date, required: true }, // Store the employee hired date as a real date.
  department: { type: String, required: true }, // Store the employee department name.
}) // Finish the employee schema definition.

const Employee = mongoose.model('Employee', employeeSchema) // Create the Employee model from the schema.

module.exports = Employee // Export the model so the server can use it in the routes.
