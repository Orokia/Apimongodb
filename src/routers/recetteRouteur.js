const express = require('express');

const { createRecette,findAll,updateOneById,findOneById,deleteOneById,addIngredient  } = require("../controllers/recetteController");
const recetteRouter = express.Router();


recetteRouter.post('/', createRecette );
recetteRouter.get('/', findAll );
recetteRouter.get('/:id', findOneById,);
recetteRouter.patch('/:id', updateOneById );
recetteRouter.delete('/:id', deleteOneById);
recetteRouter.post('/:id/ingredients', addIngredient );
module.exports = recetteRouter;