require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const PORT = Number(process.env.PORT) || 5000;
const { MONGODB_URI } = process.env;

async function start() {
  if (!MONGODB_URI) {
    console.error('Не задана переменная MONGODB_URI — скопируйте .env.example в .env');
    process.exit(1);
  }
  await mongoose.connect(MONGODB_URI);
  console.log(`MongoDB: подключено к ${mongoose.connection.name}`);
  app.listen(PORT, () => console.log(`API: http://localhost:${PORT}/api/articles`));
}

start().catch((error) => {
  console.error('Не удалось запустить сервер:', error.message);
  process.exit(1);
});
