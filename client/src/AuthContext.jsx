import React, { createContext, useState, useEffect } from 'react';
import Cookies from 'js-cookie';

// יצירת הקונטקסט
export const AuthContext = createContext();

// ה-Provider יהיה עטיפה לכל האפליקציה או לחלק ממנה שזקוק למידע אודות ההתחברות
export const AuthProvider = ({ children }) => {
  // מצב לשמירת הטוקן
  const [token, setToken] = useState(null);
  // מצב לשמירת פרטי המשתמש (אם תרצה לשמור אותם)
  const [user, setUser] = useState(null);

  // בעת טעינת האפליקציה, נבדוק אם קיים טוקן ב-cookie
  useEffect(() => {
    const savedToken = Cookies.get('token');
    if (savedToken) {
      setToken(savedToken);
      // אם יש לך דרך לקבל גם את פרטי המשתמש מהטוקן או ממקור אחר, תעדכן כאן:
      // setUser(decodedUserData);
    }
  }, []);

  // פונקציה לטיפול בהתחברות - מעדכנת את הטוקן ואת פרטי המשתמש
  const login = (token, userData = null) => {
    setToken(token);
    setUser(userData);
    // שמירת הטוקן ב-cookie לתוקף של 30 ימים
    Cookies.set('token', token, { expires: 30 });
  };

  // פונקציה להתנתקות - מסירה את הטוקן ואת פרטי המשתמש מהמצב
  const logout = () => {
    setToken(null);
    setUser(null);
    Cookies.remove('token');
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
