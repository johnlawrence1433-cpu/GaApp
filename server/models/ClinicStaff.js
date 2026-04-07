const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ClinicStaff = sequelize.define('ClinicStaff', {
  staff_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  first_name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  last_name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.STRING,
  },
  contact_number: {
    type: DataTypes.STRING,
  },
}, {
  tableName: 'clinic_staff',
  timestamps: true,
});

module.exports = ClinicStaff;
