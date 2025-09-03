import React from 'react';
import RecetteCarte from './RecetteCarte';

function ListeRecettes({ recettes, isLoading, error }) {

  if (isLoading) {
    return <p>Chargement des recettes...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  return (
    <div className="liste-recettes-container">
      <h2>Liste des Recettes</h2>
      <div className="recettes-grid">
          {recettes.length > 0 ? (recettes.map((recette) => (
             <RecetteCarte  key={recette.id} recette={recette}/> 
          ))) : (
              <p>Aucune recette trouvée. Essayez une autre recherche !</p>
          ) }
      </div>
     
    </div>
  );
}

export default ListeRecettes;