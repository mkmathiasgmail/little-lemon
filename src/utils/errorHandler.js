// Gestionnaire d'erreurs pour afficher des messages clairs aux utilisateurs
// et logger les erreurs techniques dans la console

const errorMessages = {
  // Erreurs réseau
  NETWORK_ERROR: 'Erreur de connexion. Veuillez vérifier votre connexion internet.',
  TIMEOUT_ERROR: 'Le serveur met trop temps à répondre. Veuillez réessayer.',
  
  // Erreurs d'authentification
  UNAUTHORIZED: 'Vous devez être connecté pour accéder à cette page.',
  FORBIDDEN: 'Vous n\'avez pas les permissions nécessaires pour cette action.',
  INVALID_CREDENTIALS: 'Email ou mot de passe incorrect.',
  TOKEN_EXPIRED: 'Votre session a expiré. Veuillez vous reconnecter.',
  
  // Erreurs de validation
  VALIDATION_ERROR: 'Veuillez vérifier les informations saisies.',
  REQUIRED_FIELD: 'Ce champ est obligatoire.',
  INVALID_EMAIL: 'Veuillez saisir une adresse email valide.',
  INVALID_PASSWORD: 'Le mot de passe doit contenir au moins 8 caractères.',
  
  // Erreurs de serveur
  SERVER_ERROR: 'Une erreur est survenue. Veuillez réessayer plus tard.',
  NOT_FOUND: 'La ressource demandée n\'existe pas.',
  CONFLICT: 'Cette information existe déjà.',
  
  // Erreurs génériques
  UNKNOWN_ERROR: 'Une erreur inattendue est survenue.',
  DEFAULT_ERROR: 'Une erreur est survenue. Veuillez réessayer.'
};

const getErrorMessage = (error) => {
  // Loguer l'erreur technique pour le débogage
  console.error('Technical Error Details:', {
    message: error.message,
    status: error.response?.status,
    data: error.response?.data,
    stack: error.stack,
    timestamp: new Date().toISOString()
  });

  // Analyser le type d'erreur et retourner un message clair
  if (error.code === 'NETWORK_ERROR' || error.message === 'Network Error') {
    return errorMessages.NETWORK_ERROR;
  }
  
  if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
    return errorMessages.TIMEOUT_ERROR;
  }
  
  if (error.response) {
    switch (error.response.status) {
      case 400:
        if (error.response.data?.message) {
          return error.response.data.message;
        }
        return errorMessages.VALIDATION_ERROR;
      case 401:
        if (error.response.data?.message?.includes('token')) {
          return errorMessages.TOKEN_EXPIRED;
        }
        return errorMessages.UNAUTHORIZED;
      case 403:
        return errorMessages.FORBIDDEN;
      case 404:
        return errorMessages.NOT_FOUND;
      case 409:
        return errorMessages.CONFLICT;
      case 422:
        if (error.response.data?.errors) {
          const errors = error.response.data.errors;
          const firstError = Object.values(errors)[0];
          return Array.isArray(firstError) ? firstError[0] : firstError;
        }
        return errorMessages.VALIDATION_ERROR;
      case 500:
      case 502:
      case 503:
      case 504:
        return errorMessages.SERVER_ERROR;
      default:
        return errorMessages.DEFAULT_ERROR;
    }
  }
  
  // Erreurs spécifiques aux formulaires
  if (error.message?.includes('email')) {
    return errorMessages.INVALID_EMAIL;
  }
  
  if (error.message?.includes('password')) {
    return errorMessages.INVALID_PASSWORD;
  }
  
  if (error.message?.includes('required')) {
    return errorMessages.REQUIRED_FIELD;
  }
  
  // Message par défaut
  return errorMessages.UNKNOWN_ERROR;
};

const logError = (error, context = '') => {
  const errorLog = {
    context,
    message: error.message,
    status: error.response?.status,
    data: error.response?.data,
    stack: error.stack,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    url: window.location.href
  };
  
  console.error('Application Error:', errorLog);
  
  // Envoyer les erreurs critiques à un service de monitoring (optionnel)
  if (error.response?.status >= 500) {
    // Ici vous pourriez envoyer à Sentry, LogRocket, etc.
    console.warn('Critical error detected:', errorLog);
  }
};

const handleError = (error, context = '') => {
  logError(error, context);
  return getErrorMessage(error);
};

export { errorMessages, getErrorMessage, logError, handleError };
