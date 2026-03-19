require('dotenv').config();
console.log("ENV:", process.env.MONGO_URI);
const express = require('express');
const connection = require('./db');
const ingredientRouter = require("./src/routers/ingredientRouter");
const recetteRouter = require('./src/routers/recetteRouteur');



const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connection();

app.get('/', (request, response) => {
  response.json({ message: 'hello' });
});

app.use('/ingredients', ingredientRouter);
app.use('/recettes',recetteRouter)
app.listen(3005, () => {
  console.log('Ca fonctionne');
});