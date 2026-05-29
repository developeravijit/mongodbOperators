const express = require("express");
const employeeController = require("../controller/employeeController");

const aggregationRouter = express.Router();

// Match
aggregationRouter.get("/match1", employeeController.match1);
aggregationRouter.get("/match2", employeeController.match2);
aggregationRouter.get("/match3", employeeController.match3);
aggregationRouter.get("/match4", employeeController.match4);
aggregationRouter.get("/match5", employeeController.match5);

// Gorup
aggregationRouter.get("/group1", employeeController.group1);
aggregationRouter.get("/group2", employeeController.group2);
aggregationRouter.get("/group3", employeeController.group3);
aggregationRouter.get("/group4", employeeController.group4);
aggregationRouter.get("/group5", employeeController.group5);
aggregationRouter.get("/group6", employeeController.group6);

// Sort
aggregationRouter.get("/sort1", employeeController.sort1);
aggregationRouter.get("/sort2", employeeController.sort2);
aggregationRouter.get("/sort3", employeeController.sort3);
aggregationRouter.get("/sort4", employeeController.sort4);

// Limit
aggregationRouter.get("/limit1", employeeController.limit1);
aggregationRouter.get("/limit2", employeeController.limit2);
aggregationRouter.get("/limit3", employeeController.limit3);

// Skip
aggregationRouter.get("/skip1", employeeController.skip1);
aggregationRouter.get("/skip2", employeeController.skip2);

// Add Field
aggregationRouter.get("/addField1", employeeController.addField1);
aggregationRouter.get("/addField2", employeeController.addField2);
aggregationRouter.get("/addField3", employeeController.addField3);
aggregationRouter.get("/addField4", employeeController.addField4);

// Sample
aggregationRouter.get("/sample1", employeeController.sample1);
aggregationRouter.get("/sample2", employeeController.sample2);

// Mix
aggregationRouter.get("/mix1", employeeController.mix1);
aggregationRouter.get("/mix2", employeeController.mix2);
aggregationRouter.get("/mix3", employeeController.mix3);
aggregationRouter.get("/mix4", employeeController.mix4);
aggregationRouter.get("/mix5", employeeController.mix5);
aggregationRouter.get("/mix6", employeeController.mix6);
aggregationRouter.get("/mix7", employeeController.mix7);
aggregationRouter.get("/mix8", employeeController.mix8);
aggregationRouter.get("/mix9", employeeController.mix9);
aggregationRouter.get("/mix10", employeeController.mix10);
aggregationRouter.get("/mix11", employeeController.mix11);
aggregationRouter.get("/mix12", employeeController.mix12);

module.exports = aggregationRouter;
