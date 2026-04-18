console.log(__dirname);  // Affiche le chemin actuel
const pool = require("../db");
console.log(pool);  // Vérifie si l'import fonctionne
//const pool = require("../../db");
//const pool = require("../db");

// API normale
exports.getBilan = async (req, res) => {
  const result = await pool.query(`
    SELECT 
      SUM(prestation) AS total,
      MIN(prestation) AS min,
      MAX(prestation) AS max
    FROM enseignant
  `);

  res.json(result.rows[0]);
};

// API SSE
exports.streamBilan = (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const sendData = async () => {
    const result = await pool.query(`
      SELECT 
        SUM(prestation) AS total,
        MIN(prestation) AS min,
        MAX(prestation) AS max
      FROM enseignant
    `);

    res.write(`data: ${JSON.stringify(result.rows[0])}\n\n`);
  };

  sendData();
  const interval = setInterval(sendData, 5000);

  req.on("close", () => clearInterval(interval));
};