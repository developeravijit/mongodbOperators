const Employee = require("../model/employee");
const httpCodes = require("../utils/httpCodes");

class employeeController {
  async register(req, res) {
    try {
      const { name, department, salary, age, city, joiningDate } = req.body;

      if (!name || !department || !salary || !age || !city || !joiningDate) {
        return res.status(httpCodes.bad_request).json({
          success: false,
          message: "All fields are required",
        });
      }

      const joining = new Date(joiningDate);

      if (joining < new Date()) {
        return res.status(httpCodes.bad_request).json({
          success: false,
          message: "Joining date can not be the past date",
        });
      }

      const existingEmployee = await Employee.findOne({ name });

      if (existingEmployee) {
        return res.status(httpCodes.bad_request).json({
          success: false,
          message: "Employee already exist",
        });
      }

      const empData = new Employee({
        name,
        department,
        salary,
        age,
        city,
        joiningDate,
      });

      const data = await empData.save();

      return res.status(httpCodes.created).json({
        success: true,
        message: "Employee created successfully",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async bultRegister(req, res) {
    try {
      const employees = req.body;

      const data = await Employee.insertMany(employees);

      return res.status(httpCodes.created).json({
        success: true,
        message: "Bulk employees created successfully",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async showEmployees(req, res) {
    try {
      const data = await Employee.find({ isActive: true });

      return res.status(httpCodes.ok).json({
        success: true,
        message: "All employees data",
        data: {
          totalEmployees: data.length,
          employees: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  //   Match Aggregation
  async match1(req, res) {
    try {
      const data = await Employee.aggregate([{ $match: { department: "it" } }]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Department wise aggregation",
        data: {
          totalEmployee: data.length,
          data: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async match2(req, res) {
    try {
      const data = await Employee.aggregate([
        { $match: { salary: { $gte: 50000 } } },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Salary wise aggregation",
        data: {
          totalEmployee: data.length,
          data: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async match3(req, res) {
    try {
      const data = await Employee.aggregate([{ $match: { isActive: true } }]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "List of active employees",
        data: {
          totalEmployee: data.length,
          data: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async match4(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $match: {
            age: {
              $gte: 25,
              $lte: 35,
            },
          },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Employees between age 25 and 35",
        data: {
          totalEmployee: data.length,
          data: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async match5(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $match: {
            salary: {
              $gte: 40000,
            },
            city: "Kolkata",
          },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Employees who are in kolkata and salary above 40000",
        data: {
          totalEmployee: data.length,
          data: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  //   Group Aggregation
  async group1(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $group: {
            _id: "$department",
            totalEmployees: { $sum: 1 },
          },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Department wise total employees list",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async group2(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $group: {
            _id: "$department",
            totalEmployees: { $sum: 1 },
            avgSalary: { $avg: "$salary" },
          },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Avarage salary of each department",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async group3(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $group: {
            _id: "$department",
            totalEmployees: { $sum: 1 },
            maxSalary: { $max: "$salary" },
          },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Maximum salary of each department",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async group4(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $group: {
            _id: "$department",
            totalEmployees: { $sum: 1 },
            minSalary: { $min: "$salary" },
          },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Minimum salary of each department",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async group5(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $group: {
            _id: "$city",
            totalEmployees: { $sum: 1 },
          },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Total employee count in each city",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async group6(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $group: {
            _id: "$department",
            totalEmployees: { $sum: 1 },
          },
        },
        {
          $match: {
            totalEmployees: { $gt: 5 },
          },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Total employee in department greater than 5",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  //   Sort Aggregation
  async sort1(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $sort: { salary: 1 },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Ascending wise salary",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async sort2(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $sort: { salary: -1 },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Decending wise salary",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async sort3(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $sort: { age: -1 },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Decending wise age",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async sort4(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $sort: { department: -1, age: -1 },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "deparment wise salary in decending order",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  //   Limit Aggregation
  async limit1(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $sort: {
            salary: -1,
          },
        },
        {
          $limit: 5,
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Top 5 highest paid employees",
        data: {
          totalEmp: data.length,
          data: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async limit2(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $limit: 10,
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Top 5 highest paid employees",
        data: {
          totalEmp: data.length,
          data: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async limit3(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $sort: {
            age: 1,
          },
        },
        {
          $limit: 3,
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "3 yongest employee",
        data: {
          totalEmp: data.length,
          data: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  //   Skip Aggregation
  async skip1(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $skip: 5,
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Skip fisrt 5 employees data",
        data: {
          total: data.length,
          data: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async skip2(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = 10;

      const data = await Employee.aggregate([
        {
          $skip: (page - 1) * limit,
        },
        {
          $limit: limit,
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Implement page 2 with page size 10",
        data: {
          total: data.length,
          data: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Add Field Aggregation
  async addField1(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $addFields: {
            bonus: {
              $multiply: ["$salary", 0.1],
            },
          },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Add bonus field",
        data: {
          totalEmp: data.length,
          data: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async addField2(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $addFields: {
            annualSalary: {
              $multiply: ["$salary", 12],
            },
          },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Add Annual Salary",
        data: {
          totalEmp: data.length,
          data: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async addField3(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $addFields: {
            SalaryCategory: {
              $switch: {
                branches: [
                  {
                    case: { $gt: ["$salary", 70000] },
                    then: "High",
                  },
                  {
                    case: {
                      $and: [
                        { $gt: ["$salary", 40000] },
                        { $lt: ["$salary", 70000] },
                      ],
                    },
                    then: "Medium",
                  },
                ],
                default: "Low",
              },
            },
          },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Add Salary Category",
        data: {
          totalEmp: data.length,
          data: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async addField4(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $addFields: {
            EmployeeLabel: {
              $concat: [
                "$name",
                " - ",
                "$department",
                " ",
                "department",
                " , ",
                "Salary: ",
                { $toString: "$salary" },
              ],
            },
          },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Add Employe Labler",
        data: {
          totalEmp: data.length,
          data: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Sample Aggregation
  async sample1(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $sample: { size: 5 },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "5 random employees",
        data: {
          totalEmp: data.length,
          data: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async sample2(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $match: { department: "it" },
        },

        {
          $sample: { size: 3 },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "3 random employees from it department",
        data: {
          totalEmp: data.length,
          data: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Mix Aggregation
  async mix1(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $match: { isActive: true },
        },
        {
          $group: {
            _id: "$department",
            totalEmployee: { $sum: 1 },
            avgSalary: { $avg: "$salary" },
          },
        },
        {
          $sort: {
            avgSalary: -1,
          },
        },
        {
          $limit: 5,
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Top 4 departments with highest average salary",
        data: {
          totalData: data.length,
          data: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async mix2(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $group: {
            _id: "$department",
            totalEmployee: { $sum: 1 },
            TotalSalary: { $sum: "$salary" },
            AvgSalary: { $avg: "$salary" },
            MaximumSalary: { $max: "$salary" },
            MinimumSalary: { $min: "$salary" },
          },
        },
        {
          $sort: {
            avgSalary: -1,
          },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Department Report",
        data: {
          totalData: data.length,
          data: data,
        },
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async mix3(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $sort: { salary: -1 },
        },
        {
          $skip: 1,
        },
        {
          $limit: 1,
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Second highest salary",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async mix4(req, res) {
    try {
      const currentYear = new Date().getFullYear();
      const data = await Employee.aggregate([
        {
          $match: {
            $expr: {
              $eq: [{ $year: "$joiningDate" }, currentYear],
            },
          },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Employee who joined in current year",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async mix5(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $group: {
            _id: "$department",
            employeeNames: {
              $push: "$name",
            },
          },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "All employees name in department wise",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async mix6(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $group: {
            _id: { deptname: "$city" },
            AvgSalary: { $avg: "$salary" },
          },
        },
        {
          $match: {
            AvgSalary: {
              $gt: 50000,
            },
          },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "City-wise average salary greater than 50,000",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async mix7(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $group: {
            _id: { deptname: `$department` },
            totalEmp: { $sum: 1 },
          },
        },
        {
          $sort: {
            totalEmp: -1,
          },
        },
        { $limit: 3 },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Top 3 departments having maximum employees",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async mix8(req, res) {
    try {
      const currentDate = new Date();

      const data = await Employee.aggregate([
        {
          $addFields: {
            experienceYears: {
              $dateDiff: {
                startDate: "$joiningDate",
                endDate: currentDate,
                unit: "year",
              },
            },
          },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Add field experienceYears from joiningDate",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async mix9(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $group: {
            _id: "$name",
            count: {
              $sum: 1,
            },
          },
        },
        {
          $match: {
            count: { $gt: 1 },
          },
        },
      ]);

      if (!data || data.length === 0) {
        return res.status(httpCodes.not_found).json({
          success: false,
          message: "No duplicate employee found",
        });
      }

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Find duplicate employee names",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async mix10(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $group: {
            _id: { deptname: "$department" },
            AvgSalary: { $avg: "$salary" },
          },
        },
        {
          $match: {
            AvgSalary: {
              $gt: 60000,
            },
          },
        },
      ]);

      if (!data || data.length === 0) {
        return res.status(httpCodes.not_found).json({
          success: false,
          message: "Avg salary not exceed",
        });
      }

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Find departments where average salary exceeds 60,000",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async mix11(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $sample: {
            size: 5,
          },
        },
        {
          $group: {
            _id: "$department",
            employeeName: {
              $first: "$name",
            },
          },
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Get random employee from every department",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }

  async mix12(req, res) {
    try {
      const data = await Employee.aggregate([
        {
          $match: {
            isActive: true,
          },
        },
        {
          $group: {
            _id: "$department",
            totalEmployees: {
              $sum: 1,
            },
            avgSalary: {
              $avg: "$salary",
            },
            avgAge: {
              $avg: "$age",
            },
            totalSalary: {
              $sum: "$salary",
            },
          },
        },
        {
          $addFields: {
            salaryCategory: {
              $switch: {
                branches: [
                  {
                    case: { $gt: ["$salary", 70000] },
                    then: "High",
                  },
                  {
                    case: {
                      $and: [
                        { $gte: ["$salary", 40000] },
                        { $lte: ["$salary", 70000] },
                      ],
                    },
                    then: "Medium",
                  },
                ],
                default: "Low",
              },
            },
          },
        },
        {
          $sort: {
            avgSalary: -1,
          },
        },
        {
          $limit: 5,
        },
      ]);

      return res.status(httpCodes.ok).json({
        success: true,
        message: "Employee dashboard report ",
        data: data,
      });
    } catch (error) {
      return res.status(httpCodes.server_error).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new employeeController();
