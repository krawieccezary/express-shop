const Sequelize = require('sequelize');

const sequelize = new Sequelize(
  process.env.DATABASE_NAME, 
  process.env.DATABASE_USERNAME, 
  process.env.DATABASE_PASSWORD, {
    host: process.env.DATABASE_HOST,
    dialect: process.env.DATABASE_DIALECT,
    logging: (msg) => {
      if (!process.env.SEQUELIZE_LOGGING) {
        return;
      }

      if (
        msg.startsWith("Executing (default): SELECT")
        || msg.startsWith("Executing (default): SHOW INDEX FROM")
        || msg.startsWith("Executing (default): UPDATE `Sessions` SET")
      ) {
        return;
      }
      
      console.log("SEQUELIZE LOG:", msg);
    }
});

try {
  sequelize.authenticate();
} catch (error) {
  console.error('Unable to connect to the database:', error);
}

module.exports = sequelize;