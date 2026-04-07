const sequelize = require('../config/database');
const Student = require('./Student');
const ClinicStaff = require('./ClinicStaff');
const VisitRecord = require('./VisitRecord');
const Medication = require('./Medication');
const Prescription = require('./Prescription');
const AttendanceLog = require('./AttendanceLog');

// Define relationships

// Student <-> VisitRecord
Student.hasMany(VisitRecord, { foreignKey: 'student_id', onDelete: 'CASCADE' });
VisitRecord.belongsTo(Student, { foreignKey: 'student_id' });

// ClinicStaff <-> VisitRecord
ClinicStaff.hasMany(VisitRecord, { foreignKey: 'staff_id', onDelete: 'CASCADE' });
VisitRecord.belongsTo(ClinicStaff, { foreignKey: 'staff_id' });

// VisitRecord <-> Prescription
VisitRecord.hasMany(Prescription, { foreignKey: 'visit_id', onDelete: 'CASCADE' });
Prescription.belongsTo(VisitRecord, { foreignKey: 'visit_id' });

// Medication <-> Prescription
Medication.hasMany(Prescription, { foreignKey: 'medication_id', onDelete: 'CASCADE' });
Prescription.belongsTo(Medication, { foreignKey: 'medication_id' });

// Student <-> AttendanceLog
Student.hasMany(AttendanceLog, { foreignKey: 'student_id', onDelete: 'CASCADE' });
AttendanceLog.belongsTo(Student, { foreignKey: 'student_id' });

// VisitRecord <-> AttendanceLog
VisitRecord.hasMany(AttendanceLog, { foreignKey: 'visit_id', onDelete: 'CASCADE' });
AttendanceLog.belongsTo(VisitRecord, { foreignKey: 'visit_id' });

module.exports = {
  sequelize,
  Student,
  ClinicStaff,
  VisitRecord,
  Medication,
  Prescription,
  AttendanceLog,
};
