const express = require('express');
const sequelize = require('./dbConnection');

const Student = require('./models/Student');

const app = express();
app.use(express.json());

// Connect and sync DB
(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); // creates table if not exists
    console.log('✅ MySQL connected and synced');

    // GET all students
    app.get('/students_read', async (req, res) => {
      try {
        const students = await Student.findAll();
        res.send(students);
      } catch (err) {
        res.status(500).send({ status: 500, message: 'Error fetching students', error: err });
      }
    });

    // GET by email
    app.get('/students_read/:email', async (req, res) => {
      try {
        const student = await Student.findOne({ where: { email: req.params.email } });
        if (!student) return res.status(404).send({ status: 404, message: 'No student found' });
        res.send(student);
      } catch (err) {
        res.status(500).send({ status: 500, message: 'Error fetching student', error: err });
      }
    });

    // INSERT student
    app.post('/students_insert', async (req, res) => {
      try {
        const student = await Student.create(req.body);
        res.send({ status: 200, message: '✅ Student inserted', data: student });
      } catch (err) {
        if (err.name === 'SequelizeUniqueConstraintError') {
          res.status(400).send({ status: 400, message: `❌ Email already exists` });
        } else {
          res.status(500).send({ status: 500, message: '❌ Failed to insert', error: err });
        }
      }
    });

    // UPDATE student
    app.put('/students_update/:id', async (req, res) => {
      try {
        const updated = await Student.update(req.body, { where: { id: req.params.id } });
        res.send({ status: 200, message: `✅ Updated ${updated[0]} student(s)` });
      } catch (err) {
        res.status(500).send({ status: 500, message: 'Error updating student', error: err });
      }
    });

    // DELETE student
    app.delete('/students_delete/:id', async (req, res) => {
      try {
        const deleted = await Student.destroy({ where: { id: req.params.id } });
        if (deleted === 0) return res.status(404).send({ status: 404, message: 'No student found' });
        res.send({ status: 200, message: `🗑️ Deleted ${deleted} student(s)` });
      } catch (err) {
        res.status(500).send({ status: 500, message: 'Error deleting student', error: err });
      }
    });

    // Start server
    app.listen(3000, () => console.log('🚀 Server running at http://localhost:3000'));

  } catch (err) {
    console.error('❌ Failed to connect to MySQL:', err);
  }
})();
