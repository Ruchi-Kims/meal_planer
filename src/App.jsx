import React, { useState } from 'react';
import Recherche from './components/Recherche';
import ListeRecettes from './components/ListeRecettes';
import './App.css';

function App() {

  const [recettes, setRecettes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);



  return (
    <div className="App">
      <header className="App-header">
        <h1>Planificateur de Repas</h1>
      </header>
       <main>
        {/* On passe la fonction setRecettes au composant Recherche */}
         <Recherche setRecettes={setRecettes} setIsLoading={setIsLoading} setError={setError} />
        {/* On passe l'état des recettes au composant ListeRecettes */}
        <ListeRecettes recettes={recettes} isLoading={isLoading} error={error} />
      </main>
    </div>
  );
}

export default App;