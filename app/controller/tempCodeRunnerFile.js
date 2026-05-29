const data = await Employee.aggregate([
        {
          $group: {
            _id: "$department",
            employees: { $sum: 1 },
          },
          $match: {
            totalEmployees: { $gte: 5 },
          },
        },
      ]);