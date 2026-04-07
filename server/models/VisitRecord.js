const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Student = require('./Student');
const ClinicStaff = require('./ClinicStaff');

const VisitRecord = sequelize.define('VisitRecord', {
  visit_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  student_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Student,
      key: 'student_id',
    },
  },
  staff_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: ClinicStaff,
      key: 'staff_id',
    },
  },
  visit_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  time_in: {
    type: DataTypes.STRING, // Using String for simpler time handling in SQLite
    allowNull: true,
  },
  time_out: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  chief_complaint: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  diagnosis: {
    type: DataTypes.STRING,
  },
  treatment: {
    type: DataTypes.STRING,
  },
  remarks: {
    type: DataTypes.STRING,
  },
}, {
  tableName: 'visit_records',
  timestamps: true,
});

module.exports = VisitRecord;
