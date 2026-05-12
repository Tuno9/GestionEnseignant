import axios from "axios";
import { useEffect, useState } from "react";
import "./EnseignantPage.css";

const EnseignantPage = () => {
  const [enseignants, setEnseignants] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetchEnseignants();
  }, []);

  // Auto-hide message
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const fetchEnseignants = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/enseignant");
      setEnseignants(res.data);
    } catch (err) {
      console.error("Erreur lors du chargement", err);
      setMessage({ type: "error", text: "Erreur de chargement" });
    }
  };

  const handleEditClick = (prof) => {
    setEditingItem({ ...prof });
  };

  const handleDeleteClick = (prof) => {
    setDeletingItem({ ...prof });
  };

  const handleUpdate = async () => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/enseignant/${editingItem.id}`,
        editingItem
      );

      setMessage({ type: "success", text: res.data.message });
      setEditingItem(null);
      fetchEnseignants();
    } catch (err) {
      setMessage({ type: "error", text: "Échec de la modification" });
    }
  };

  const handleDelete = async () => {
    try {
      const res = await axios.delete(
        `http://localhost:5000/api/enseignant/${deletingItem.id}`
      );

      setMessage({ type: "success", text: res.data.message });
      setDeletingItem(null);
      fetchEnseignants();
    } catch (err) {
      setMessage({ type: "error", text: "Échec de la suppression" });
    }
  };

  return (
    <div className="page-container">

      {/* MESSAGE */}
      {message && (
        <div className={message.type === "success" ? "msg-success" : "msg-error"}>
          {message.text}
        </div>
      )}

      <div className="table-container">
        <h2 className="table-title">Liste des Enseignants</h2>

        <table>
          <thead>
            <tr>
              <th>Matricule</th>
              <th>Nom</th>
              <th>Taux horaire</th>
              <th>Heures</th>
              <th>Prestation</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {enseignants.map((prof) => (
              <tr key={prof.id}>
                <td>{prof.matricule}</td>
                <td>{prof.nom}</td>
                <td>{prof.taux_horaire} Ar</td>
                <td>{prof.nombre_heures} h</td>
                <td>{prof.prestation} Ar</td>

                <td>
                  <button
                    className="btn-edit"
                    onClick={() => handleEditClick(prof)}
                  >
                    Modifier
                  </button>

                  <button
                    className="btn-delete"
                    onClick={() => handleDeleteClick(prof)}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL MODIFICATION */}
      {editingItem && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Modifier l'enseignant</h3>

            <div className="modal-form-group">
              <label>Matricule</label>
              <input
                type="text"
                value={editingItem.matricule}
                onChange={(e) =>
                  setEditingItem({
                    ...editingItem,
                    matricule: e.target.value,
                  })
                }
              />

              <label>Nom</label>
              <input
                type="text"
                value={editingItem.nom}
                onChange={(e) =>
                  setEditingItem({
                    ...editingItem,
                    nom: e.target.value,
                  })
                }
              />

              <label>Taux horaire</label>
              <input
                type="number"
                value={editingItem.taux_horaire}
                onChange={(e) =>
                  setEditingItem({
                    ...editingItem,
                    taux_horaire: e.target.value,
                  })
                }
              />

              <label>Nombre d'heures</label>
              <input
                type="number"
                value={editingItem.nombre_heures}
                onChange={(e) =>
                  setEditingItem({
                    ...editingItem,
                    nombre_heures: e.target.value,
                  })
                }
              />
            </div>

            <div className="modal-actions">
              <button className="btn-save" onClick={handleUpdate}>
                Sauvegarder
              </button>
              <button
                className="btn-cancel"
                onClick={() => setEditingItem(null)}
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL SUPPRESSION */}
      {deletingItem && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Supprimer l'enseignant</h3>

            <p style={{ margin: "15px 0" }}>
              Voulez-vous supprimer <strong>{deletingItem.nom}</strong> ?
            </p>

            <div className="modal-actions">
              <button className="btn-confirm-delete" onClick={handleDelete}>
                Confirmer
              </button>

              <button
                className="btn-cancel"
                onClick={() => setDeletingItem(null)}
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnseignantPage;