const express = require("express");
const employeeController = require("../controller/employeeController");

const empRouter = express.Router();

empRouter.post("/register", employeeController.register);

empRouter.post("/bulk-register", employeeController.bultRegister);

empRouter.get("/employees", employeeController.showEmployees);

module.exports = empRouter;
