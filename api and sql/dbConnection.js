const { Sequelize } = require('sequelize');
require('dotenv').config();

const DB = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'mysql',
  logging: false,
});

module.exports = DB;
