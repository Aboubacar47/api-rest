// Importer les dépendances nécessaires
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config({ path: './config/.env' });

// Importer le modèle User
const User = require('./models/User');

// Initialiser l'application Express
const app = express();

// Middleware pour parser les corps de requêtes JSON
app.use(express.json());

// Connexion à la base de données MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connexion à MongoDB réussie'))
  .catch(err => console.error('Erreur de connexion à MongoDB :', err));

// Route GET - Retourner tous les utilisateurs de la base de données
app.get('/users', async (req, res) => {
  try {
    // Récupérer tous les utilisateurs de la base de données
    const users = await User.find();
    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des utilisateurs',
      error: error.message
    });
  }
});

// Route POST - Ajouter un nouvel utilisateur à la base de données
app.post('/users', async (req, res) => {
  try {
    // Créer un nouvel utilisateur avec les données du corps de la requête
    const newUser = await User.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Utilisateur créé avec succès',
      data: newUser
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Erreur lors de la création de l\'utilisateur',
      error: error.message
    });
  }
});

// Route PUT - Modifier un utilisateur par ID
app.put('/users/:id', async (req, res) => {
  try {
    // Trouver l'utilisateur par ID et mettre à jour avec les nouvelles données
    // { new: true } retourne le document mis à jour
    // { runValidators: true } assure la validation du schéma lors de la mise à jour
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    // Vérifier si l'utilisateur existe
    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Utilisateur mis à jour avec succès',
      data: updatedUser
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Erreur lors de la mise à jour de l\'utilisateur',
      error: error.message
    });
  }
});

// Route DELETE - Supprimer un utilisateur par ID
app.delete('/users/:id', async (req, res) => {
  try {
    // Trouver et supprimer l'utilisateur par ID
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    // Vérifier si l'utilisateur existe
    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Utilisateur supprimé avec succès',
      data: deletedUser
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Erreur lors de la suppression de l\'utilisateur',
      error: error.message
    });
  }
});

// Démarrer le serveur Express
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Le serveur fonctionne sur le port ${PORT}`);
});
