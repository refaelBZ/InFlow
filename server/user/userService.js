// user.service.js
const User = require('./userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

/**
 * מבצע כניסה (login) – בודק אם המשתמש קיים, משווה סיסמה ומחזיר טוקן JWT במידה והכל תקין.
 * @param {string} email - אימייל המשתמש
 * @param {string} password - הסיסמה שהוזנה
 * @returns {string} token - טוקן JWT עם מזהה המשתמש
 * @throws {Error} במקרה של כישלון בכניסה (משתמש לא נמצא או סיסמה שגויה)
 */
async function login(email, password) {
  // חיפוש המשתמש לפי אימייל – כולל השדה password (שנשמר כמשתנה מוסתר כברירת מחדל)
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new Error('Login failed: User not found');
  }
  
  // בדיקת ההתאמה בין הסיסמה שהוזנה לסיסמה המוצפנת במסד הנתונים
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error('Login failed: Incorrect password');
  }
  
  // יצירת טוקן JWT – payload מכיל את מזהה המשתמש
  const token = jwt.sign({ userId: user._id }, process.env.SECRET_CODE, { expiresIn: '30d' });
  return token;
}

/**
 * רושם משתמש חדש – בודק אם המשתמש כבר קיים, מבצע המרת סיסמה (hash) ויוצר את המשתמש.
 * @param {Object} userData - אובייקט עם נתוני המשתמש (כולל: fName, lName, email, password)
 * @returns {Object} newUser - המשתמש שנוצר
 * @throws {Error} אם המשתמש כבר קיים או במקרה של כישלון ביצירת המשתמש
 */
async function registerUser(userData) {
  const { fName, lName, email, password } = userData;

  // בדיקה אם משתמש עם אימייל זה כבר קיים
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error('User already exists');
  }
  
  // ביצוע hash לסיסמה עם 10 salt rounds
  const hashedPassword = await bcrypt.hash(password, 12);
  
  // יצירת המשתמש במסד הנתונים
  const newUser = await User.create({
    fName,
    lName,
    email,
    password: hashedPassword,
    permission: 'user',  // ברירת מחדל: משתמש רגיל
    isActive: true,
    createdDate: new Date()
  });
  
  return newUser;
}

module.exports = {
  login,
  registerUser
};
