const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      minlength: [3, "Name must be atleast 3 characters"],
    },

    department: {
      type: String,
      enum: ["it", "admin", "hr", "sales"],
      default: "",
    },

    salary: {
      type: Number,
    },

    age: {
      type: Number,
      max: [80, "Age can not be greater than 80"],
    },

    city: {
      type: String,
    },

    joiningDate: {
      type: Date,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true, versionKey: false },
);

const Employee = mongoose.model("Employee", employeeSchema);

module.exports = Employee;
