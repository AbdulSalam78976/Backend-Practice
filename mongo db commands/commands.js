
// DATABASE COMMANDS
show dbs                               // List all databases
use myDB                               // Switch to or create database
db                                     // Show current database
db.dropDatabase()                      // Drop the current database

// COLLECTION COMMANDS
show collections                       // List collections in current DB
db.createCollection("students")        // Create a collection
db.students.drop()                     // Drop the 'students' collection

// INSERT COMMANDS
db.students.insertOne({ name: "Ali", age: 20, dept: "CS" })

db.students.insertMany([
  { name: "Sara", age: 22, dept: "Math" },
  { name: "Ahmed", age: 19, dept: "Physics" },
  { name: "Zara", age: 21, dept: "Chemistry" }
])

// READ/FIND COMMANDS
db.students.find()                                 // Find all
db.students.find({ age: 22 })                      // Filter by age
db.students.find({ age: { $lt: 21 } })             // Age less than 21
db.students.find({ dept: "Physics", age: { $lt: 21 } })  // Multiple conditions
db.students.find({}, { name: 1, _id: 0 })           // Projection (only name)

// UPDATE COMMANDS
db.students.updateOne(
  { name: "Ali" },
  { $set: { age: 21 } }
)

db.students.updateMany(
  { dept: "Math" },
  { $set: { level: "intermediate" } }
)

db.students.replaceOne(
  { name: "Sara" },
  { name: "Sara", age: 23, dept: "Biology" }
)

// DELETE COMMANDS
db.students.deleteOne({ name: "Ali" })
db.students.deleteMany({ age: { $lt: 21 } })
db.students.deleteMany({ dept: "Physics", age: { $lt: 21 } })

// COUNT, SORT, LIMIT
db.students.countDocuments()
db.students.find().sort({ age: 1 })        // Sort by age ascending
db.students.find().sort({ name: -1 })      // Sort by name descending
db.students.find().limit(3)                // Limit to 3 results
db.students.find().skip(2)                 // Skip first 2 results

// INDEX COMMANDS
db.students.createIndex({ name: 1 })
db.students.dropIndex("name_1")
db.students.getIndexes()

// AGGREGATION PIPELINE
db.students.aggregate([
  { $match: { dept: "CS" } },
  { $group: { _id: "$dept", total: { $sum: 1 } } },
  { $sort: { total: -1 } }
])

// ADVANCED QUERY OPERATORS
db.students.find({ $and: [ { age: { $gt: 18 } }, { dept: "CS" } ] })
db.students.find({ $or: [ { dept: "Math" }, { dept: "Physics" } ] })
db.students.find({ dept: { $in: ["CS", "Math"] } })
db.students.find({ age: { $not: { $gt: 23 } } })
db.students.find({ phone: { $exists: true } })
db.students.find({ name: { $regex: "ah", $options: "i" } })
db.students.find({ "address.city": "Lahore" })
db.students.find({ grades: { $elemMatch: { $gte: 80 } } })
db.students.find({ date: { $gte: ISODate("2024-01-01") } })
