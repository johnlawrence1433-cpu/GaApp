const express = require('express');
const router = express.Router();
const { Student, VisitRecord, ClinicStaff, Medication, Prescription, AttendanceLog } = require('../models');

// --- Students CRUD ---
router.get('/students', async (req, res) => {
  try {
    const students = await Student.findAll();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/students', async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/students/:id', async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (student) {
      await student.update(req.body);
      res.json(student);
    } else {
      res.status(404).json({ error: 'Student not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/students/:id', async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (student) {
      await student.destroy();
      res.json({ message: 'Student deleted' });
    } else {
      res.status(404).json({ error: 'Student not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- Clinic Staff CRUD ---
router.get('/staff', async (req, res) => {
  try {
    const staff = await ClinicStaff.findAll();
    res.json(staff);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/staff', async (req, res) => {
  try {
    const staff = await ClinicStaff.create(req.body);
    res.json(staff);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/staff/:id', async (req, res) => {
  try {
    const staff = await ClinicStaff.findByPk(req.params.id);
    if (staff) {
      await staff.update(req.body);
      res.json(staff);
    } else {
      res.status(404).json({ error: 'Staff not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/staff/:id', async (req, res) => {
  try {
    const staff = await ClinicStaff.findByPk(req.params.id);
    if (staff) {
      await staff.destroy();
      res.json({ message: 'Staff deleted' });
    } else {
      res.status(404).json({ error: 'Staff not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- Medications CRUD ---
router.get('/medications', async (req, res) => {
  try {
    const meds = await Medication.findAll();
    res.json(meds);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/medications', async (req, res) => {
  try {
    const med = await Medication.create(req.body);
    res.json(med);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/medications/:id', async (req, res) => {
  try {
    const med = await Medication.findByPk(req.params.id);
    if (med) {
      await med.update(req.body);
      res.json(med);
    } else {
      res.status(404).json({ error: 'Medication not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/medications/:id', async (req, res) => {
  try {
    const med = await Medication.findByPk(req.params.id);
    if (med) {
      await med.destroy();
      res.json({ message: 'Medication deleted' });
    } else {
      res.status(404).json({ error: 'Medication not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- Visits CRUD ---
router.get('/visits', async (req, res) => {
  try {
    const visits = await VisitRecord.findAll({
      include: [Student, ClinicStaff],
      order: [['visit_date', 'DESC'], ['createdAt', 'DESC']]
    });
    res.json(visits);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/visits', async (req, res) => {
  try {
    const visit = await VisitRecord.create(req.body);
    // Also create an attendance log automatically
    await AttendanceLog.create({
      student_id: visit.student_id,
      visit_id: visit.visit_id,
      status: 'Visited Clinic'
    });
    res.json(visit);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/visits/:id', async (req, res) => {
  try {
    const visit = await VisitRecord.findByPk(req.params.id);
    if (visit) {
      await visit.update(req.body);
      res.json(visit);
    } else {
      res.status(404).json({ error: 'Visit not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/visits/:id', async (req, res) => {
  try {
    const visit = await VisitRecord.findByPk(req.params.id);
    if (visit) {
      await visit.destroy();
      res.json({ message: 'Visit deleted' });
    } else {
      res.status(404).json({ error: 'Visit not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- Attendance Logs CRUD ---
router.get('/logs', async (req, res) => {
  try {
    const logs = await AttendanceLog.findAll({
      include: [Student, VisitRecord],
      order: [['timestamp', 'DESC']]
    });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- Prescriptions CRUD ---
router.get('/prescriptions', async (req, res) => {
  try {
    const prescriptions = await Prescription.findAll({
      include: [
        {
          model: VisitRecord,
          include: [Student]
        },
        Medication
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/prescriptions', async (req, res) => {
  try {
    const prescription = await Prescription.create(req.body);
    res.json(prescription);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/prescriptions/:id', async (req, res) => {
  try {
    const prescription = await Prescription.findByPk(req.params.id);
    if (prescription) {
      await prescription.update(req.body);
      res.json(prescription);
    } else {
      res.status(404).json({ error: 'Prescription not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/prescriptions/:id', async (req, res) => {
  try {
    const prescription = await Prescription.findByPk(req.params.id);
    if (prescription) {
      await prescription.destroy();
      res.json({ message: 'Prescription deleted' });
    } else {
      res.status(404).json({ error: 'Prescription not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
