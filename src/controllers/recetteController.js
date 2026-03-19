const { response } = require('express');
const Recette = require('../models/recetteModel');

const createRecette = async (req, res) => {
  const { titre, description, difficulty, prepTime } = req.body;

  try {
    const newRecette = new Recette({
      titre,
      description,
      difficulty,
      prepTime
    });

    await newRecette.save();

    res.status(201).json({
      message: "Recette créée",
      result: newRecette
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
      error: true
    });
  }
};
const findAll = async (request, response) => {
  try {
    const recettes = await Recette.find();

    response.status(200).json({
      message: 'Recettes récupérées',
      results: recettes
    });

  } catch (error) {
    response.status(500).json({ message: 'Erreur serveur', error: true });
  }
};

const findOneById = async (request, response) => {
  const id = request.params.id;

  try {
    const recette = await Recette.findById(id);

    if (!recette) {
      return response.status(404).json({
        message: 'Recette non trouvée',
        error: true
      });
    }

    response.status(200).json({
      message: 'Recette récupérée',
      result: recette
    });

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: true });
  }
};

const updateOneById = async (request, response) => {
  const id = request.params.id;
  const title = request.body.title;
  const difficulty = request.body.difficulty;
  const prepTime = request.body.prepTime;

  try {
    const recipe = await Recipe.findOne({ _id: id });

    if (!recipe) {
      return response
        .status(404)
        .json({ message: 'Recette non trouvée', error: true });
    }

    if (title) {
      recipe.title = title;
    }

    if (difficulty) {
      recipe.difficulty = difficulty;
    }

    if (prepTime !== undefined) {
      recipe.prepTime = prepTime;
    }

    await recipe.save();

    response
      .status(200)
      .json({ message: 'Recette mise à jour', result: recipe });
  } catch (error) {
    response.status(500).json({ message: 'Erreur serveur', error: true });
  }
};

const deleteOneById = async (req, res) => {
  const id = req.params.id;

  try {
    const recette = await Recette.findById(id);

    if (!recette) {
      return res.status(404).json({
        message: 'Recette non trouvée',
        error: true
      });
    }

    const result = await Recette.deleteOne({ _id: id });

    res.status(200).json({
      message: 'Recette supprimée',
      result
    });

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: true });
  }
};
const addIngredient = async (request, response) => {
  const id = request.params.id;
  const ingredientId = request.body?.ingredientId;
  const quantity = request.body?.quantity;
  const unit = request.body?.unit;

  if (!ingredientId || !quantity || !unit) {
    return response.status(400).json({
      message:
        "Merci de founir l'ID de l'ingredient ainsi que la quantité et l'unité aassociée",
    });
  }

  if (!mongoose.isValidObjectId(ingredientId)) {
    return response.status(400).json({
      message:
        "Merci de founir l'ID de l'ingredient et de s'assurer qu'il soit valide ",
    });
  }

  try {
    const recette = await Recette.findOne({ _id: id });

    if (!recette) {
      return response
        .status(404)
        .json({ message: 'Recette non trouvée', error: true });
    }

    const index = recette.ingredients.findIndex(
      (element) => String(element.ingredient) === ingredientId,
    );

    if (index !== -1) {
      /*if(recipe.ingredients[index].unit !== unit) {
        return response.status(400).json({message:"Attention, l'ingrédient existe déja, mais l'unité est différente"})
      }
        */
      recette.ingredients[index].quantity = quantity;
      recette.ingredients[index].unit = unit;
    } else {
      recette.ingredients.push({ ingredient: ingredientId, quantity, unit });
    }

    await recette.populate('ingredients.ingredient');
    await recette.save();

    response
      .status(200)
      .json({ message: 'Ingrédient ajouté a la recette', result: recette });
  } catch (error) {
    response.status(500).json({ message: 'Erreur serveur', error: true });
  }
};
module.exports = {
  createRecette,
  findAll,
  findOneById,
  updateOneById,
  deleteOneById,
  addIngredient
};