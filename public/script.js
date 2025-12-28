// script.js
// Gestion du formulaire et de l'affichage des noms avec API Fetch

/**
 * Configuration de l'API
 */
const API_CONFIG = {
  BASE_URL: '/api',
  ENDPOINTS: {
    NOMS: '/api/noms'
  },
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
};

/**
 * Éléments du DOM
 */
const nomForm = document.getElementById('nomForm');
const nomInput = document.getElementById('nomInput');
const submitButton = nomForm.querySelector('button[type="submit"]');
const nomsList = document.getElementById('nomsList');
const messageDiv = document.getElementById('message');
const clearBtn = document.getElementById('clearBtn');

/**
 * État de l'application
 */
let isLoading = false;
let nomsCache = [];

/**
 * Initialisation de l'application
 */
document.addEventListener('DOMContentLoaded', function() {
  initialiserApp();
});

/**
 * Initialise l'application au chargement
 */
function initialiserApp() {
  chargerNoms();
  configurerEvenements();
}

/**
 * Configure tous les événements
 */
function configurerEvenements() {
  // Soumission du formulaire
  nomForm.addEventListener('submit', handleSubmitForm);
  
  // Bouton effacer tout
  clearBtn.addEventListener('click', handleClearAll);
  
  // Validation en temps réel
  nomInput.addEventListener('input', handleInputValidation);
}

/**
 * Gère la soumission du formulaire avec API Fetch
 */
async function handleSubmitForm(e) {
  e.preventDefault();
  
  // Empêcher les soumissions multiples
  if (isLoading) {
    return;
  }
  
  const nom = nomInput.value.trim();
  
  // Validation côté client
  if (!validerNom(nom)) {
    return;
  }
  
  // Désactiver le formulaire pendant la soumission
  setLoadingState(true);
  
  try {
    // Appel API avec Fetch
    const response = await fetch(API_CONFIG.ENDPOINTS.NOMS, {
      method: 'POST',
      headers: API_CONFIG.HEADERS,
      body: JSON.stringify({ nom: nom })
    });
    
    // Vérifier si la réponse est OK
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status} ${response.statusText}`);
    }
    
    // Parser la réponse JSON
    const data = await response.json();
    
    // Traiter la réponse
    if (data.success) {
      afficherMessage(data.message || 'Nom ajouté avec succès!', 'success');
      nomInput.value = '';
      nomInput.focus();
      
      // Recharger la liste depuis le serveur
      await chargerNoms();
    } else {
      afficherMessage(data.message || 'Erreur lors de l\'ajout du nom', 'error');
    }
    
  } catch (error) {
    console.error('Erreur lors de la soumission:', error);
    afficherMessage(
      'Erreur de connexion. Vérifiez votre connexion réseau.', 
      'error'
    );
  } finally {
    // Réactiver le formulaire
    setLoadingState(false);
  }
}

/**
 * Valide le nom avant soumission
 */
function validerNom(nom) {
  if (nom === '') {
    afficherMessage('Veuillez entrer un nom', 'error');
    nomInput.focus();
    return false;
  }
  
  if (nom.length < 2) {
    afficherMessage('Le nom doit contenir au moins 2 caractères', 'error');
    nomInput.focus();
    return false;
  }
  
  if (nom.length > 50) {
    afficherMessage('Le nom ne peut pas dépasser 50 caractères', 'error');
    nomInput.focus();
    return false;
  }
  
  return true;
}

/**
 * Gère la validation en temps réel
 */
function handleInputValidation() {
  const nom = nomInput.value.trim();
  if (nom.length > 0 && nom.length < 2) {
    nomInput.setCustomValidity('Le nom doit contenir au moins 2 caractères');
  } else {
    nomInput.setCustomValidity('');
  }
}

/**
 * Charge et affiche les noms depuis le serveur
 */
async function chargerNoms() {
  try {
    // Afficher un indicateur de chargement
    afficherChargement();
    
    // Appel API avec Fetch
    const response = await fetch(API_CONFIG.ENDPOINTS.NOMS, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    });
    
    // Vérifier si la réponse est OK
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status} ${response.statusText}`);
    }
    
    // Parser la réponse JSON
    const data = await response.json();
    
    // Mettre à jour le cache
    nomsCache = data.noms || [];
    
    // Afficher les noms
    if (nomsCache.length > 0) {
      afficherNoms(nomsCache);
      clearBtn.style.display = 'block';
    } else {
      afficherListeVide();
      clearBtn.style.display = 'none';
    }
    
  } catch (error) {
    console.error('Erreur lors du chargement des noms:', error);
    afficherErreurChargement();
  }
}

/**
 * Affiche les noms dans la liste de manière dynamique
 */
function afficherNoms(noms) {
  // Vider la liste
  nomsList.innerHTML = '';
  
  // Créer les éléments de liste
  noms.forEach((nom, index) => {
    const li = document.createElement('li');
    li.textContent = `${index + 1}. ${nom}`;
    li.setAttribute('data-index', index);
    
    // Animation d'apparition
    li.style.opacity = '0';
    li.style.transform = 'translateY(-10px)';
    
    nomsList.appendChild(li);
    
    // Animation avec requestAnimationFrame pour un rendu fluide
    requestAnimationFrame(() => {
      li.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      li.style.opacity = '1';
      li.style.transform = 'translateY(0)';
    });
  });
}

/**
 * Affiche le message de liste vide
 */
function afficherListeVide() {
  nomsList.innerHTML = '<li class="empty-message">Aucun nom ajouté pour le moment</li>';
}

/**
 * Affiche un indicateur de chargement
 */
function afficherChargement() {
  nomsList.innerHTML = '<li class="empty-message">Chargement...</li>';
}

/**
 * Affiche un message d'erreur de chargement
 */
function afficherErreurChargement() {
  nomsList.innerHTML = '<li class="empty-message" style="color: var(--danger-color);">Erreur lors du chargement des noms</li>';
}

/**
 * Gère la suppression de tous les noms
 */
async function handleClearAll() {
  if (!confirm('Êtes-vous sûr de vouloir supprimer tous les noms ?')) {
    return;
  }
  
  try {
    // Appel API avec Fetch
    const response = await fetch(API_CONFIG.ENDPOINTS.NOMS, {
      method: 'DELETE',
      headers: API_CONFIG.HEADERS
    });
    
    // Vérifier si la réponse est OK
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status} ${response.statusText}`);
    }
    
    // Parser la réponse JSON
    const data = await response.json();
    
    if (data.success) {
      afficherMessage(data.message || 'Tous les noms ont été supprimés', 'success');
      // Recharger la liste depuis le serveur
      await chargerNoms();
    } else {
      afficherMessage(data.message || 'Erreur lors de la suppression', 'error');
    }
    
  } catch (error) {
    console.error('Erreur lors de la suppression:', error);
    afficherMessage('Erreur lors de la suppression des noms', 'error');
  }
}

/**
 * Affiche un message à l'utilisateur
 */
function afficherMessage(text, type) {
  messageDiv.textContent = text;
  messageDiv.className = `message ${type}`;
  
  // Effacer le message après 4 secondes
  const timeoutId = setTimeout(() => {
    messageDiv.textContent = '';
    messageDiv.className = 'message';
  }, 4000);
  
  // Stocker l'ID du timeout pour pouvoir l'annuler si nécessaire
  messageDiv.dataset.timeoutId = timeoutId;
}

/**
 * Gère l'état de chargement du formulaire
 */
function setLoadingState(loading) {
  isLoading = loading;
  submitButton.disabled = loading;
  nomInput.disabled = loading;
  
  if (loading) {
    submitButton.textContent = 'Ajout en cours...';
    submitButton.style.opacity = '0.7';
    submitButton.style.cursor = 'not-allowed';
  } else {
    submitButton.textContent = 'Ajouter';
    submitButton.style.opacity = '1';
    submitButton.style.cursor = 'pointer';
  }
}

/**
 * Fonction utilitaire pour formater les erreurs
 */
function formaterErreur(error) {
  if (error instanceof TypeError && error.message.includes('fetch')) {
    return 'Erreur de connexion au serveur';
  }
  return error.message || 'Une erreur est survenue';
}

