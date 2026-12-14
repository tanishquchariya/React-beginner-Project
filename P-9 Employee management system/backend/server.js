// Import the Express framework
import express from "express";

// Import employee data from employees.js
import employees from "./data/employees.js";

// Create an Express application
const app = express();

// // Parse incoming JSON request bodies into JavaScript objects
// app.use(express.json());

// Define the server port
const PORT = 5000;

// Create middleware to store the request time
function requestTimeMiddleware(req, res, next) {

  // Create a custom property inside the request object
  req.requestTime = new Date().toLocaleString();

  // Display a message when this middleware executes
  console.log("Request time middleware executed");

  // Pass control to the next middleware
  next();
}

// Create a custom logger middleware function
function logger(req, res, next) {
  // Display a message when middleware executes
  console.log("Logger middleware executed");

  // Display the HTTP request method
  console.log("Method", req.method);

  // Display the URL relative to the middleware mounting path
  console.log("URL:", req.url);

  // Display the complete original request URL
  console.log("Original URL:", req.originalUrl);

  // Display the middleware mounting path
  console.log("Base URL:", req.baseUrl);

  // Display the current date and time
  console.log("Time:", new Date().toLocaleString());

  // Display the request body inside the logger middleware
  console.log("Logger Request Body:", req.body);

  // Pass control to the next middleware or route handler
  next();
}

// // Create middleware specifically for employee deletion
// function deleteLogger(req, res, next) {

//   // Display a message when the middleware executes
//   console.log("Delete middleware executed");

//   // Extract and display the employee ID from the URL
//   console.log("Employee to delete:", req.params.id);

//   // Pass control to the DELETE route handler
//   next();
// }

// Register logger only for matching employee paths
app.use("/api/employees", logger);

// Parse incoming JSON request bodies
app.use(express.json());

// Create the home route
app.get("/", (req, res) => {
  // Send a welcome message
  res.send("Welcome to EMS Backend");
});

// Create a GET API to retrieve all employees
app.get("/api/employees", (req, res) => {
  // // Display the incoming request method
  // console.log("Method:", req.method);

  // // Display the requested URL
  // console.log("URL:", req.url);

  // Display employee data in the terminal
  console.log("Employees:", employees);

  // Send employee data as a JSON response
  res.status(200).json(employees);
});

// Create a GET API to retrieve a particular employee
app.get("/api/employees/:id", (req, res) => {
  // Extract the employee ID from the URL
  //   id is a variable that stores the employee ID received from the client.
  const id = req.params.id;

  // Display all route parameters
  console.log("Params:", req.params);

  // Display the requested employee ID
  console.log("Employee ID:", id);

  // Find the employee whose ID matches the requested ID
  const employee = employees.find((emp) => emp.id === id);

  // Display the employee found in the array
  console.log("Employee:", employee);

  // Check whether the employee does not exist
  if (!employee) {
    // Return a 404 response if the employee is not found
    return res.status(404).json({
      message: "Employee not found",
    });
  }

  // Return the employee details with a success status
  res.status(200).json(employee);
});

// Create a POST API to add a new employee
app.post("/api/employees", (req, res) => {
  // Extract the employee details from the request body
  const newEmployee = req.body;

  // Display the received employee data
  console.log("Request Body:", newEmployee);

  // Check whether required fields are missing
  if (!newEmployee?.id || !newEmployee?.name || !newEmployee?.email) {
    // Return a bad request response
    return res.status(400).json({
      message: "ID, name and email are required",
    });
  }

  // Check whether an employee with the same ID exists
  const existingEmployee = employees.find((emp) => emp.id === newEmployee.id);

  // Prevent duplicate employee IDs
  if (existingEmployee) {
    // Return a conflict response
    return res.status(409).json({
      message: "Employee ID already exists",
    });
  }

  // Add the new employee to the existing array
  employees.push(newEmployee);

  // Display the updated employee array
  console.log("Updated Employees:", employees);

  // Return the newly created employee
  res.status(201).json({
    message: "Employee added successfully",
    employee: newEmployee,
  });
});

// Create a PUT API to replace employee details
app.put("/api/employees/:id", (req, res) => {
  // Extract the employee ID from the URL
  const id = req.params.id;

  // Extract updated employee details from the request body
  const updatedEmployee = req.body;

  // Display the received ID
  console.log("Employee ID:", id);

  // Display the received employee details
  console.log("Request Body:", updatedEmployee);

  // Find the index of the employee in the array
  const index = employees.findIndex((emp) => emp.id === id);

  // Display the employee index
  console.log("Employee Index:", index);

  // Check whether the employee exists
  if (index === -1) {
    return res.status(404).json({
      message: "Employee not found",
    });
  }
  // Display the employee's existing data
  console.log("Existing Employee:", employees[index]);

  // Display the new data received from Postman
  console.log("Request Body:", req.body);

  // Check whether required employee fields are present
  if (
    !updatedEmployee?.name ||
    !updatedEmployee?.email ||
    !updatedEmployee?.department ||
    !updatedEmployee?.position ||
    !updatedEmployee?.joiningDate ||
    !updatedEmployee?.status
  ) {
    return res.status(400).json({
      message: "All employee fields are required",
    });
  }

  // Replace the employee while preserving the original ID
  employees[index] = { ...updatedEmployee, id: id };

  // Display the updated employee
  console.log("Updated Employee:", employees[index]);

  // Send the updated employee to the client
  res.status(200).json({
    message: "Employee updated successfully",
    employee: employees[index],
  });
});

// Create a PATCH API to partially update employee details
app.patch("/api/employees/:id", (req, res) => {
  // Extract the employee ID from the URL
  const id = req.params.id;

  // Extract the fields received from the client
  const updatedEmployee = req.body;

  // Display the requested employee ID
  console.log("Employee ID:", id);

  // Display the incoming request body
  console.log("Request Body:", updatedEmployee);

  // Find the index of the existing employee
  const index = employees.findIndex((emp) => emp.id === id);

  // Display the employee index
  console.log("Employee Index:", index);

  // Check whether the employee exists
  if (index === -1) {
    return res.status(404).json({
      message: "Employee not found",
    });
  }

  // Display existing employee data before updating
  console.log("Existing Employee:", employees[index]);

  // Validate whether the request body contains update fields
  if (
    !updatedEmployee ||
    typeof updatedEmployee !== "object" ||
    Array.isArray(updatedEmployee) ||
    Object.keys(updatedEmployee).length === 0
  ) {
    return res.status(400).json({
      message: "Provide fields to update",
    });
  }

  // Merge existing and incoming data while preserving ID
  employees[index] = {
    ...employees[index],
    ...updatedEmployee,
    id: id,
  };

  // Display employee data after updating
  console.log("Updated Employee:", employees[index]);

  // Return the updated employee to the client
  res.status(200).json({
    message: "Employee updated successfully",
    employee: employees[index],
  });
});

// Create a DELETE API to remove an employee
app.delete("/api/employees/:id", (req, res) => {
  // Extract the employee ID from the URL
  const id = req.params.id;

  // Display the requested employee ID
  console.log("Employee ID:", id);

  // Find the index of the employee in the array
  const index = employees.findIndex((emp) => emp.id === id);

  // Display the employee index
  console.log("Employee Index:", index);

  // Check whether the employee exists
  if (index === -1) {
    // Return an error if the employee does not exist
    return res.status(404).json({
      message: "Employee not found",
    });
  }

  // Display the employee before deleting
  console.log("Existing Employee:", employees[index]);

  // Remove one employee from the specified index
  const deletedEmployee = employees.splice(index, 1);

  // Display the deleted employee
  console.log("Deleted Employee:", deletedEmployee);

  // Display all remaining employees
  console.log("Remaining Employees:", employees);

  // Return the deleted employee with a success message
  res.status(200).json({
    message: "Employee deleted successfully",
    employee: deletedEmployee[0],
  });
});

// Start the Express server
app.listen(PORT, () => {
  // Display a server startup message
  console.log(`Server running on port ${PORT}`);
});
