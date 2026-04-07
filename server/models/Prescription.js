const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const VisitRecord = require('./VisitRecord');
const Medication = require('./Medication');

const Prescription = sequelize.define('Prescription', {
  prescription_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  visit_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: VisitRecord,
      key: 'visit_id',
    },
  },
  medication_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Medication,
      key: 'medication_id',
    },
  },
  dosage: {
    type: DataTypes.STRING,
  },
  frequency: {
    type: DataTypes.STRING,
  },
  duration: {
    type: DataTypes.STRING,
  },
}, {
  tableName: 'prescriptions',
  timestamps: true,
});

module.exports = Prescription;
