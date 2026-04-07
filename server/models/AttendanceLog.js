const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Student = require('./Student');
const VisitRecord = require('./VisitRecord');

const AttendanceLog = sequelize.define('AttendanceLog', {
  log_id: {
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
  visit_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: VisitRecord,
      key: 'visit_id',
    },
  },
  status: {
    type: DataTypes.STRING,
  },
  timestamp: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'attendance_logs',
  timestamps: false,
});

module.exports = AttendanceLog;
