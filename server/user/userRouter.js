const express = require('express');
const router = express.Router();
const userService = require('./userService');
const auth = require('./auth'); // מכיל את פונקציית login ואת middleware authenticateToken

// ---------------------------------------------
// 1. נתיב POST ל־login
//    - מקבל אימייל וסיסמה ב-body
//    - אם ההתחברות מצליחה, מחזיר את הטוקן
// ---------------------------------------------
router.post('/login', async (req, res) => {
  try {
    const token = await auth.login(req.body.email, req.body.password);
    res.json({ token });
  } catch (error) {
    res.status(401).json({ error: 'Login failed. Check authentication credentials.' });
  }
});

// ---------------------------------------------
// 2. (אופציונלי) נתיב GET ל־login
//    - בדיקה אם המשתמש מחובר (צריך טוקן תקין)
//    - נדרש middleware לאימות הטוקן (authenticateToken)
//    - מחזיר הודעה עם פרטי המשתמש שנמצאים ב־req.user (מהטוקן)
// ---------------------------------------------
router.get('/login', auth.authenticateToken, (req, res) => {
  res.json({ message: 'User is logged in', user: req.user });
});

// ---------------------------------------------
// 3. יצירת משתמש חדש (הרשמה)
//    - נשלח את נתוני המשתמש ב-body
// ---------------------------------------------
router.post('/', async (req, res) => {
  try {
    const newUser = await userService.addUser(req.body);
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ error: 'Error creating user.' });
  }
});

// ---------------------------------------------
// 4. שליפת פרטי משתמש לפי מזהה (או לפי אימייל)
//    - מוגן על ידי authenticateToken
//    - לדוגמה, אם נרצה לשלוף משתמש לפי פרמטר (כאן נשתמש ב-id לצורך הדוגמה)
// ---------------------------------------------
router.get('/:id', auth.authenticateToken, async (req, res) => {
  try {
    const user = await userService.getUserByEmail(req.params.id);
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ error: 'User not found.' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error retrieving user.' });
  }
});

// ---------------------------------------------
// 5. עדכון פרטי משתמש
//    - מוגן על ידי authenticateToken
//    - מצפים לקבל ב-body את האימייל (לזיהוי) ואת שאר השדות לעדכון
// ---------------------------------------------
router.put('/', auth.authenticateToken, async (req, res) => {
  try {
    const { email, ...updateData } = req.body;
    const updatedUser = await userService.updateUser(email, updateData);
    if (updatedUser) {
      res.json(updatedUser);
    } else {
      res.status(404).json({ error: 'User not found.' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error updating user.' });
  }
});

module.exports = router;
