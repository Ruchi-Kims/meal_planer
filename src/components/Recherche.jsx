import React, { useState } from 'react';
import axios from 'axios';

// Utilise la variable d'environnement pour la clé API
const API_KEY = import.meta.env.VITE_SPOONACULAR_API_KEY;

function Recherche({ setRecettes, setIsLoading, setError }) {

  const [rechercheTerme, setRechercheTerme] = useState('');

  const handleRecherche = async () => {

     // Réinitialise les erreurs et active l'état de chargement
    setError(null);
    setIsLoading(true);
    setRecettes([]); // Vide la liste précédente

    try {
      const reponse = await axios.get(
        `https://api.spoonacular.com/recipes/complexSearch?query=${rechercheTerme}&apiKey=${API_KEY}`
      );

      setRecettes(reponse.data.results); 
      console.log(reponse.data.results); // Pour vérifier les données dans la console
    } catch (erreur) {
      console.error("Erreur lors de la recherche de recettes :", erreur);
      setError("Une erreur est survenue lors de la recherche. Veuillez réessayer.");
    }
    finally {
      // Désactive l'état de chargement, qu'il y ait une erreur ou non
      setIsLoading(false);
    }
  }
  return (
    <div className="recherche-container">
      <h2>Rechercher des Recettes</h2>
          <input
        type="text"
        placeholder="Rechercher par ingrédient..."
        value={rechercheTerme}
        onChange={(e) => setRechercheTerme(e.target.value)}
      />
      <button onClick={handleRecherche}>Rechercher</button>
    </div>
  );
}



export default Recherche;