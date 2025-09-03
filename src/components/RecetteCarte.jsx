import React from 'react';

function RecetteCarte({ recette }) {
  return (
    <div className="recette-carte">
      <img src={recette.image} alt={recette.title} />
      <h3>{recette.title}</h3>
    </div>
  );
}

export default RecetteCarte;