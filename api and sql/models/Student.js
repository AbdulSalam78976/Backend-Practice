const { DataTypes } = require('sequelize');
const sequelize = require('../dbConnection');

const Student = sequelize.define('Student', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  }
}, {
  tableName: 'students',
  timestamps: false,
});

module.exports = Student;
