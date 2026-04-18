const express = require("express");
const cors = require("cors");

const app = express();

// Configurez CORS correctement
app.use(cors({
  origin: "http://localhost:5173",  // Autorise votre frontend Vite
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// Ou plus simplement pour le développement :
// app.use(cors()); // Accepte toutes les origines

app.use(express.json());

// IMPORT ROUTES
const bilanRoutes = require("./Routes/bilanRoutes");

// UTILISATION ROUTES
app.use("/api/bilan", bilanRoutes);

// TEST ROOT
app.get("/", (req, res) => {
  res.send("Serveur OK");
});

app.listen(5000, () => {
  console.log("Serveur lancé sur http://localhost:5000");
});