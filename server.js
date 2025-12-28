// server.js
// where your node app starts

// Import Fastify et le plugin static
const fastify = require('fastify')({ logger: true });
const path = require('path');

// Enregistrer le plugin pour servir les fichiers statiques
fastify.register(require('@fastify/static'), {
  root: path.join(__dirname, 'public'),
  prefix: '/'
});

// Stockage des noms en mémoire (dans un vrai projet, utiliser une base de données)
let noms = [];

// Route pour servir la page d'accueil
fastify.get('/', async (request, reply) => {
  return reply.sendFile('index.html', path.join(__dirname, 'views'));
});

// Schéma de validation pour la requête POST
const postNomSchema = {
  body: {
    type: 'object',
    required: ['nom'],
    properties: {
      nom: {
        type: 'string',
        minLength: 1,
        maxLength: 50
      }
    }
  }
};

// Route POST pour ajouter un nom à la liste
fastify.post('/api/noms', {
  schema: postNomSchema
}, async (request, reply) => {
  const { nom } = request.body;
  
  // Validation supplémentaire
  const nomTrimmed = nom.trim();
  
  if (nomTrimmed === '') {
    return reply.code(400).send({
      success: false,
      message: 'Le nom ne peut pas être vide'
    });
  }
  
  // Ajouter le nom au tableau
  noms.push(nomTrimmed);
  
  // Retourner une réponse de succès
  return reply.code(201).send({
    success: true,
    message: 'Nom ajouté avec succès!'
  });
});

// Route GET pour récupérer tous les noms
fastify.get('/api/noms', async (request, reply) => {
  return reply.send({
    noms: noms
  });
});

// Route DELETE pour supprimer tous les noms
fastify.delete('/api/noms', async (request, reply) => {
  noms = [];
  return reply.send({
    success: true,
    message: 'Tous les noms ont été supprimés'
  });
});

// Démarrage du serveur
const start = async () => {
  try {
    const port = process.env.PORT || 3000;
    const host = process.env.HOST || '0.0.0.0';
    
    await fastify.listen({ port, host });
    console.log(`🚀 Serveur Fastify démarré sur http://${host}:${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

// Démarrer le serveur
start();

