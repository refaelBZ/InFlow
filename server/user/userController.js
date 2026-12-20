// // user.controller.js
// const User = require('./userModel');
// const bcrypt = require('bcryptjs');

// /**
//  * פונקציה ליצירת משתמש אמיתי.
//  * הפרטים הבאים הם לצורך הדגמה:
//  *  - אימייל: refael747@gmail.com
//  *  - סיסמה: לא נכתבת בקוד. יש להגדיר אותה במשתנה סביבה TEMP_USER_PASSWORD (קובץ .env שלא נשמר ב-git)
//  *
//  * הפונקציה בודקת אם המשתמש כבר קיים.
//  * אם לא – הסיסמה עוברת hash עם salt rounds 10,
//  * והמשתמש נוצר במסד הנתונים.
//  */
// async function createRealUser() {
//   try {
//     const email = "refael747@gmail.com";
//     // הסיסמה לא נכתבת בקוד. יש להגדיר אותה במשתנה סביבה (קובץ .env שלא נשמר ב-git) ולקרוא אותה משם:
//     const plainPassword = process.env.TEMP_USER_PASSWORD;

//     // בדיקה אם משתמש עם אימייל זה כבר קיים
//     let existingUser = await User.findOne({ email });
//     if (existingUser) {
//       console.log(`משתמש עם אימייל ${email} כבר קיים.`);
//       return existingUser;
//     }

//     // ביצוע hash לסיסמה עם salt rounds = 10
//     const hashedPassword = await bcrypt.hash(plainPassword, 10);

//     // הכנת אובייקט המשתמש – ניתן לעדכן גם שדות נוספים כמו שם פרטי, שם משפחה וכו'
//     const newUserData = {
//       name: "Example",      // עדכן לפי הצורך
//       email: email,
//       password: hashedPassword,
//       role: "user",    // ברירת מחדל: משתמש רגיל
//     };

//     // יצירת המשתמש במסד הנתונים
//     const createdUser = await User.create(newUserData);
//     console.log("משתמש נוצר בהצלחה:", createdUser.email);
//     return createdUser;
//   } catch (error) {
//     console.error("שגיאה ביצירת המשתמש:", error);
//     throw error;
//   }
// }

// createRealUser();

// module.exports = {
//   createRealUser
// };


// user.controller.js
const userService = require('./userService');

/**
 * פונקציית כניסה (login) – קוראת לפונקציית login בשכבת ה־SERVICE ומחזירה את הטוקן.
 * @param {Object} req - האובייקט representing את הבקשה, צפוי להכיל ב-body את email ו-password
 * @param {Object} res - האובייקט representing את התגובה
 */
async function login(req, res) {
  const { email, password } = req.body;
  try {
    const token = await userService.login(email, password);
    res.json({ token });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
}

/**
 * פונקציית הרשמה – קוראת לפונקציית registerUser בשכבת ה־SERVICE ומחזירה את פרטי המשתמש שנוצר.
 * @param {Object} req - הבקשה, צפוי להכיל ב-body את הנתונים: fName, lName, email, password
 * @param {Object} res - התגובה
 */
async function register(req, res) {
  try {
    const newUser = await userService.registerUser(req.body);
    res.status(201).json(newUser);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

module.exports = {
  login,
  register
};

