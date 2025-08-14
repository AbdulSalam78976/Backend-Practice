const express = require('express');
const dbConnection = require('./dbConnection');
const { ObjectId } = require('mongodb/mongodb'); // Make sure this is at the top

const app = express();
app.use(express.json()); // Parse JSON bodies

let DB;

// Wrap everything in an async IIFE to use await at top-level
(async () => {
  try {
    DB = await dbConnection();

    // Create unique index on 'email' (only once)
    await DB.collection('students').createIndex({ email: 1 }, { unique: true });

    // READ all students
    app.get('/students_read', async (req, res) => {
      try {
        const students = DB.collection('students');
        const data = await students.find().toArray();
        res.send(data);
      } catch (err) {
        res.status(500).send({ status: 500, message: 'Error fetching students', error: err });
      }
    });

    // READ student by email
    app.get('/students_read/:email', async (req, res) => {
      try {
        const students = DB.collection('students');
        const data = await students.find({ email: req.params.email }).toArray();
        if (data.length === 0) {
          res.status(404).send({ status: 404, message: 'No student found with that email' });
        } else {
          res.send(data);
        }
      } catch (err) {
        res.status(500).send({ status: 500, message: 'Error fetching student', error: err });
      }
    });

    // INSERT student
    app.post('/students_insert', async (req, res) => {
      try {
        const students = DB.collection('students');
        const insertResult = await students.insertOne(req.body);
        res.send({
          status: 200,
          message: "✅ Student inserted successfully",
          data: insertResult
        });
      } catch (err) {
        if (err.code === 11000) {
          res.status(400).send({
            status: 400,
            message: `❌ Email already exists: ${err.keyValue.email}`
          });
        } else {
          console.error(err);
          res.status(500).send({
            status: 500,
            message: "❌ Failed to insert student",
            error: err
          });
        }
      }
    });

    // UPDATE student
    app.put('/students_update/:id', async (req, res) => {
      const students = DB.collection('students');
      const filter = { _id: new ObjectId(req.params.id) }; 
      //const update = { $set: req.body };  or
      const update = { $set: { name: req.body.name, email: req.body.email } };
      const result = await students.updateOne(filter, update);
      res.send({
        status: 200,
        message: `✅ Updated ${result.modifiedCount} student(s)`
      });
    });

   // DELETE student
app.delete('/students_delete/:id', async (req, res) => {
  try {
    const students = DB.collection('students');
    const result = await students.deleteOne({ _id: new ObjectId(req.params.id) });

    if (result.deletedCount === 0) {
      return res.status(404).send({ status: 404, message: '❌ No student found with that ID' });
    }

    res.send({
      status: 200,
      message: `🗑️ Deleted ${result.deletedCount} student(s)`
    });
  } catch (err) {
    res.status(500).send({ status: 500, message: 'Error deleting student', error: err });
  }
});

    // Start server only after DB is connected
    app.listen(3000, () => {
      console.log('🚀 Server running at http://localhost:3000/');
    });

  } catch (err) {
    console.error('❌ Failed to connect to database:', err);
  }
})();
