const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("./db"); // ta connexion MySQL

const router = express.Router();

// Connexion
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
    if (err) return res.status(500).json({ error: "Erreur serveur" });
    if (result.length === 0) return res.status(401).json({ error: "Utilisateur non trouvé" });

    const user = result[0];

    // Vérifie le mot de passe
    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass) return res.status(401).json({ error: "Mot de passe incorrect" });

    // Génère un token JWT
    const token = jwt.sign({ id: user.id, email: user.email }, "SECRET_KEY", { expiresIn: "1h" });
    const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("./db"); // ta connexion MySQL

const router = express.Router();

// Connexion
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
    if (err) return res.status(500).json({ error: "Erreur serveur" });
    if (result.length === 0) return res.status(401).json({ error: "Utilisateur non trouvé" });

    const user = result[0];

    // Vérifie le mot de passe
    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass) return res.status(401).json({ error: "Mot de passe incorrect" });

    // Génère un token JWT
    const token = jwt.sign({ id: user.id, email: user.email }, "SECRET_KEY", { expiresIn: "1h" });

    res.json({ message: "Connexion réussie ✅", token });
  });
});

module.exports = router;


    res.json({ message: "Connexion réussie ✅", token });
  });
});

module.exports = router;
