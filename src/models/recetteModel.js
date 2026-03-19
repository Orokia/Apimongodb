const { Schema, default: mongoose } = require('mongoose');

const recetteSchema = new Schema({
  titre: {
     type: String,
     required: false,
  },
  description: {
     type: String,
     
     required: true,
  },
  difficulty:{
    type: String,
    enum: ['easy', 'medium', 'hard'],
  },
  
  prepTime: {
  type: Number,
   required: true
},
 createdAt: { type: Date, default: Date.now(), required: true },
  updatedAt: { type: Date, default: Date.now(), required: true },

  ingredients: [
      {
        ingredient : {
          type: Schema.Types.ObjectId,
          ref:"Ingredient"
        },
        quantity: Number,
        unit: String,
      },
    ],
     
      },
       { timestamps: true }
);
       recetteSchema.virtual('totalIngredients').get(() => {
  return this.ingredients.length;
     });


const Recette = mongoose.model('Recette', recetteSchema);

module.exports = Recette;