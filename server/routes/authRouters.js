import express from 'express'
import { connectionDataBase } from '../lib/db.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const router = express.Router()
const JWT_KEY = "jwt-secret-key"

router.post('/registre', async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: "Tous les champs sont obligatoires." });
    return
  }

  try {
  const db = await connectionDataBase();
  const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
  
  if (rows.length > 0) {
    return res.status(409).json({ message: "Utilisateur déjà existant" });
  }
  
  const hashPassword = await bcrypt.hash(password, 10);
  await db.query("INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
     [username, email, hashPassword]);

  return res.status(201).json({ message: "Utilisateur créé avec succès" });
} catch(err) {
  return res.status(500).json({ message: "Erreur serveur interne" });
}

});


router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Tous les champs sont obligatoires." });
    return
  }

  try {
    const db = await connectionDataBase();
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    
    if (rows.length === 0) {
      return res.status(404).json({ message: "Utilisateur n'existe pas " });
    }
    const isMatch = await bcrypt.compare(password, rows[0].password)
    if(!isMatch){
        return res.status(401).json({message : "mot de passe incorrect"})
    }
    const token = jwt.sign({id: rows[0].id}, JWT_KEY, {expiresIn: '3h'})

    return res.status(201).json({ token: token });
    
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Erreur serveur interne" });
  }
});

const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(403).json({ message: "No token provided" });

  const token = authHeader.split(' ')[1];
  if (!token) return res.status(403).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, JWT_KEY);
    req.userId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};



router.get('/home', verifyToken, async (req, res) => {
  try {
    const db = await connectionDataBase();
    const [rows] = await db.query("SELECT * FROM users WHERE id = ?", [req.userId]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "User not exist" });
    }
    return res.status(201).json({ user: rows[0] });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});


export default router;