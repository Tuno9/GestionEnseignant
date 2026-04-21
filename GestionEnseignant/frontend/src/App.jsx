// App.js
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import BilanPage from "./pages/BilanPage";
import "./App.css";

// Pages placeholder
const AjoutPage = () => (
  <div className="page-container fade-in">
    <div className="page-card">
      <div className="page-icon">➕</div>
      <h2>Ajouter un enseignant</h2>
      <p>Formulaire d'ajout en cours de développement</p>
      <div className="coming-soon">Bientôt disponible</div>
    </div>
  </div>
);

const SuppressionPage = () => (
  <div className="page-container fade-in">
    <div className="page-card">
      <div className="page-icon">🗑️</div>
      <h2>Supprimer un enseignant</h2>
      <p>Interface de suppression en cours de développement</p>
      <div className="coming-soon">Bientôt disponible</div>
    </div>
  </div>
);

const ModificationPage = () => (
  <div className="page-container fade-in">
    <div className="page-card">
      <div className="page-icon">✏️</div>
      <h2>Modifier un enseignant</h2>
      <p>Formulaire de modification en cours de développement</p>
      <div className="coming-soon">Bientôt disponible</div>
    </div>
  </div>
);

function App() {
  const [isLogged, setIsLogged] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedLoginState = localStorage.getItem('isLogged');
    
    if (savedLoginState === 'true' && savedUser) {
      setIsLogged(true);
      setUser(JSON.parse(savedUser));
    }
    
    setLoading(false);
  }, []);

  const handleLogin = (loggedIn, userData) => {
    setIsLogged(loggedIn);
    if (userData) {
      setUser(userData);
      localStorage.setItem('isLogged', 'true');
      localStorage.setItem('user', JSON.stringify(userData));
    } else {
      localStorage.removeItem('isLogged');
      localStorage.removeItem('user');
    }
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <Router>
      <div className="app">
        {isLogged && <Navbar onLogout={() => handleLogin(false, null)} user={user} />}
        
        <main className={`main-content ${!isLogged ? 'centered' : ''}`}>
          <Routes>
            <Route path="/" element={<LoginPage onLogin={handleLogin} />} />
            
            {isLogged ? (
              <>
                <Route path="/accueil" element={<HomePage user={user} />} />
                <Route path="/bilan" element={<BilanPage />} />
                <Route path="/ajout" element={<AjoutPage />} />
                <Route path="/suppression" element={<SuppressionPage />} />
                <Route path="/modification" element={<ModificationPage />} />
                <Route path="*" element={<Navigate to="/accueil" replace />} />
              </>
            ) : (
              <Route path="*" element={<Navigate to="/" replace />} />
            )}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;