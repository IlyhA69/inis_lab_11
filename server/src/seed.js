require('dotenv').config();
const mongoose = require('mongoose');
const Article = require('./models/Article');
const Comment = require('./models/Comment');
const articles = require('./data/articles.json');

const COMMENTS = {
  stalker: [
    { author: 'Олег', text: 'Пересмотрел после рецензии. Сцена с дрезиной всё так же лучшая.' },
    { author: 'Катя', text: 'Согласна про большой экран, дома фильм теряет половину.' },
  ],
  parasite: [{ author: 'Максим', text: 'Сцена с ливнем — лучшее, что я видел в кино за год.' }],
};

/** Начальные статьи — те же рецензии, что в клиенте из прошлых работ. */
async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  await Promise.all([Article.deleteMany({}), Comment.deleteMany({})]);
  for (const { slug, title, content, author, previewText, tags, image, film, likes, publishedAt } of articles) {
    const article = await Article.create({ title, content, author, previewText, tags, image, film, likes, publishedAt });
    for (const comment of COMMENTS[slug] ?? []) {
      await Comment.create({ ...comment, article: article._id });
    }
  }
  console.log(`Записано статей: ${articles.length}`);
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
