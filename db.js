const mongoose = require("mongoose");

const connection = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connecté");
  } catch (error) {
    console.log("Erreur connexion DB");
    console.log(error);
  }
};

module.exports = connection;