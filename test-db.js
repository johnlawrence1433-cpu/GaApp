const { Student, VisitRecord, sequelize } = require('./server/models');

async function test() {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
    
    // Sync to create tables if they don't exist
    await sequelize.sync({ force: false });
    console.log('Database synced.');

    const visits = await VisitRecord.findAll({
      include: Student,
      order: [['visit_date', 'DESC'], ['createdAt', 'DESC']]
    });
    console.log('Visits fetched successfully:', visits.length);
  } catch (error) {
    console.error('Unable to connect to the database or query failed:', error);
  } finally {
    await sequelize.close();
  }
}

test();
