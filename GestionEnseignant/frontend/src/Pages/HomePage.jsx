// pages/HomePage.jsx
import { useEffect, useState } from "react";
import "./HomePage.css";

export default function HomePage({ user }) {
  const [stats, setStats] = useState({
    totalEnseignants: 0,
    totalPrestations: 0,
    moyennePrestations: 0
  });
  const [isConnected, setIsConnected] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    let eventSource;

    try {
      // Connexion SSE pour les données en temps réel
      eventSource = new EventSource("http://localhost:5000/api/bilan/stream");

      eventSource.onopen = () => {
        console.log("Connexion SSE établie pour HomePage");
        setIsConnected(true);
      };

      eventSource.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          // Mapper les données du bilan vers les stats de l'accueil
          setStats({
            totalEnseignants: data.nombre_enseignants || 0,
            totalPrestations: data.total || 0,
            moyennePrestations: data.moyenne || 0
          });
          setLastUpdate(new Date());
        } catch (error) {
          console.error("Erreur parsing données:", error);
        }
      };

      eventSource.onerror = (error) => {
        console.error("Erreur SSE:", error);
        setIsConnected(false);
        eventSource.close();
        
        // Tentative de reconnexion après 5 secondes
        setTimeout(() => {
          if (eventSource.readyState === EventSource.CLOSED) {
            window.location.reload();
          }
        }, 5000);
      };

    } catch (error) {
      console.error("Erreur création EventSource:", error);
      setIsConnected(false);
    }

    return () => {
      if (eventSource) {
        eventSource.close();
      }
    };
  }, []);

  const formatCurrency = (value) => {
    if (!value && value !== 0) return "0 Ar";
    return new Intl.NumberFormat('fr-FR').format(value) + ' Ar';
  };

  return (
    <div className="home-container">
      <div className="welcome-section">
        <div>
          <h1>Tableau de bord</h1>
          <p>Bienvenue, <strong>{user?.username || "Utilisateur"}</strong> !</p>
          {user?.isAdmin && <span className="admin-badge">Administrateur</span>}
        </div>
        
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M18 20C18 17.8 15.3 16 12 16C8.7 16 6 17.8 6 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M21 11.5C21 13.4 19.4 15 17.5 15C15.6 15 14 13.4 14 11.5C14 9.6 15.6 8 17.5 8C19.4 8 21 9.6 21 11.5Z" stroke="currentColor" strokeWidth="2"/>
              <path d="M3 13.5C3 11.6 4.6 10 6.5 10C8.4 10 10 11.6 10 13.5C10 15.4 8.4 17 6.5 17C4.6 17 3 15.4 3 13.5Z" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <div className="stat-info">
            <h3>Enseignants</h3>
            <p className="stat-value">{stats.totalEnseignants}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2V4M12 20V22M4 12H2M6.31412 6.31412L4.8999 4.8999M17.6859 6.31412L19.1001 4.8999M6.31412 17.69L4.8999 19.1042M17.6859 17.69L19.1001 19.1042M22 12H20M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <div className="stat-info">
            <h3>Total Prestations</h3>
            <p className="stat-value">{formatCurrency(stats.totalPrestations)}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 3V21H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M7 15L11 9L15 13L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="7" cy="15" r="1.5" fill="currentColor"/>
              <circle cx="11" cy="9" r="1.5" fill="currentColor"/>
              <circle cx="15" cy="13" r="1.5" fill="currentColor"/>
              <circle cx="19" cy="7" r="1.5" fill="currentColor"/>
            </svg>
          </div>
          <div className="stat-info">
            <h3>Moyenne Prestations</h3>
            <p className="stat-value">{formatCurrency(stats.moyennePrestations)}</p>
          </div>
        </div>
      </div>

      <div className="actions-section">
        <h2>Actions rapides</h2>
        <div className="actions-grid">
          <a href="/ajout" className="action-card">
            <div className="action-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <h3>Ajouter</h3>
            <p>Ajouter un nouvel enseignant</p>
          </a>
          
          <a href="/enseignant" className="action-card">
            <div className="action-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 6H20M4 12H20M4 18H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="16" cy="18" r="2" stroke="currentColor" strokeWidth="2"/>
                <path d="M18 16L21 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <h3>Liste</h3>
            <p>Liste des enseignants</p>
          </a>
          
          <a href="/bilan" className="action-card">
            <div className="action-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 12C21 13.2 20.5 14.2 19.7 15.1C18.9 15.9 17.8 16.5 16.5 16.8C15.2 17.1 13.8 17.1 12.3 16.8M3 12C3 10.8 3.5 9.8 4.3 8.9C5.1 8.1 6.2 7.5 7.5 7.2C8.8 6.9 10.2 6.9 11.7 7.2M12 5V7M12 19V17M12 12H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <h3>Bilan</h3>
            <p>Consulter le bilan général</p>
          </a>
        </div>
      </div>

      {!isConnected && (
        <div className="warning-banner">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 8V12M12 16H12.01M3 12C3 16.97 7.03 21 12 21C16.97 21 21 16.97 21 12C21 7.03 16.97 3 12 3C7.03 3 3 7.03 3 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <span>Connexion au serveur perdue. Tentative de reconnexion...</span>
        </div>
      )}
    </div>
  );
}