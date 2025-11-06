// Importer la bibliothèque mongoose
const mongoose = require('mongoose');

// Définir le schéma User avec les règles de validation
const userSchema = new mongoose.Schema({
  // Champ nom de l'utilisateur - requis
  name: {
    type: String,
    required: [true, 'Le nom est requis'],
    trim: true
  },
  // Champ email de l'utilisateur - requis et doit être unique
  email: {
    type: String,
    required: [true, 'L\'email est requis'],
    unique: true,
    lowercase: true,
    trim: true
  },
  // Champ âge de l'utilisateur - optionnel
  age: {
    type: Number,
    min: [0, 'L\'âge doit être positif']
  },
  // Date de création de l'utilisateur
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Créer et exporter le modèle User basé sur le schéma
module.exports = mongoose.model('User', userSchema);
