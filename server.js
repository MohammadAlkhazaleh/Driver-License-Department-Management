import app from "./app.js";
import {sequelize} from "./models/index.js"; // هذا الكائن يحتوي على sequelize المرتبط بالجداول
const PORT = 3000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');

    // هنا سيتم رؤية الجداول وتعديلها فعلياً
    await sequelize.sync({ alter: true });
    console.log('Models have been synchronized successfully.');

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
}
start();
