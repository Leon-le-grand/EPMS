const express = require('express') // Import Express so we can create the backend server.
const cors = require('cors') // Import cors so the frontend can call the backend from another port.
const mongoose = require('mongoose') // Import mongoose so we can connect to MongoDB.
const dotenv = require('dotenv') // Import dotenv so we can read values from the .env file.
const Employee = require('./models/Employee') // Import the Employee model for database operations.

dotenv.config() // Load environment variables from the .env file into process.env.

const app = express() // Create the Express application.
const port = process.env.PORT || 1000 // Use the PORT from the environment or default to 1000.
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/epms' // Use the MongoDB URI from the environment or a local fallback.

app.use(express.json()) // Allow the server to read JSON data sent from the frontend.
app.use(cors()) // Allow requests from the frontend application.

mongoose // Start the mongoose connection setup.
  .connect(mongoUri) // Connect to the MongoDB database using the selected URI.
  .then(() => { // Run this block when the database connection succeeds.
    console.log('MongoDB connected') // Show a success message in the terminal.
  }) // End the success block.
  .catch((error) => { // Run this block if the database connection fails.
    console.log('MongoDB connection error:', error.message) // Show the database error message.
  }) // End the error block.

app.get('/', (req, res) => { // Create a simple home route to test the server.
  res.send('running on server') // Send a small text response back to the browser.
}) // Finish the home route.

app.post('/employees', async (req, res) => { // Create a route to add a new employee to MongoDB.
  try { // Start a try block so we can catch errors cleanly.
    const employee = new Employee(req.body) // Build a new employee document from the request body.
    const savedEmployee = await employee.save() // Save the new employee into the database.
    res.status(201).json(savedEmployee) // Return the saved employee with a created status code.
  } catch (error) { // Catch any validation or database error.
    res.status(400).json({ message: error.message }) // Return the error message with a bad request status.
  } // End the catch block.
}) // Finish the create employee route.

app.get('/employees', async (req, res) => { // Create a route to fetch all employees from MongoDB.
  try { // Start a try block for the database read.
    const employees = await Employee.find() // Read every employee document from the collection.
    res.status(200).json(employees) // Return the list of employees as JSON.
  } catch (error) { // Catch any read error.
    res.status(500).json({ message: error.message }) // Return the error message with a server error status.
  } // End the catch block.
}) // Finish the get all employees route.

app.get('/employees/:id', async (req, res) => { // Create a route to fetch one employee by MongoDB id.
  try { // Start a try block for the database read.
    const employee = await Employee.findById(req.params.id) // Find one employee using the id from the URL.
    if (!employee) { // Check if no employee was found.
      return res.status(404).json({ message: 'Employee not found' }) // Return a not found message if the id does not exist.
    } // Finish the not found check.
    res.status(200).json(employee) // Return the found employee as JSON.
  } catch (error) { // Catch any read error.
    res.status(500).json({ message: error.message }) // Return the error message with a server error status.
  } // End the catch block.
}) // Finish the get one employee route.

app.put('/employees/:id', async (req, res) => { // Create a route to update one employee by id.
  try { // Start a try block for the database update.
    const updatedEmployee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }) // Update the employee and return the new version.
    if (!updatedEmployee) { // Check if the employee was not found.
      return res.status(404).json({ message: 'Employee not found' }) // Return a not found message if there is no matching employee.
    } // Finish the not found check.
    res.status(200).json(updatedEmployee) // Return the updated employee as JSON.
  } catch (error) { // Catch any update error.
    res.status(400).json({ message: error.message }) // Return the error message with a bad request status.
  } // End the catch block.
}) // Finish the update employee route.

app.delete('/employees/:id', async (req, res) => { // Create a route to delete one employee by id.
  try { // Start a try block for the database delete.
    const deletedEmployee = await Employee.findByIdAndDelete(req.params.id) // Delete the employee that matches the id.
    if (!deletedEmployee) { // Check if the employee was not found.
      return res.status(404).json({ message: 'Employee not found' }) // Return a not found message if there is nothing to delete.
    } // Finish the not found check.
    res.status(200).json({ message: 'Employee deleted successfully' }) // Return a success message after deletion.
  } catch (error) { // Catch any delete error.
    res.status(500).json({ message: error.message }) // Return the error message with a server error status.
  } // End the catch block.
}) // Finish the delete employee route.

app.listen(port, () => { // Start the Express server on the selected port.
  console.log(`server is running on http://localhost:${port}`) // Show the server address in the terminal.
}) // Finish the server start block.
