import React, { useContext } from 'react';
import axios from 'axios';
import styles from './style.module.scss';
import { RiDeleteBin6Line } from 'react-icons/ri';
import { FiEdit } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../AuthContext';
import { getAuthHeaders } from '../../utils/api';

const productNames = {
  general: "מוצר כללי",
  custom_cake: "עוגה מעוצבת",
  bento_cake_12: "עוגת בנטו 12",
  bento_cake: "עוגת בנטו",
  package: "מארז",
  workshop: "סדנה",
  box_cake: "עוגת גן"
};

export default function TransactionItem({
  id,
  type = 'expense',
  amount = 0,
  date = new Date(),
  customer = '',
  productType = '',
  setExpenses,
  setIncomes
}) {
  const BASE_URL = import.meta.env.VITE_API_URL;
  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const deleteTransaction = async (transactionId) => {
    try {
      const endpoint = type === 'expense' ? 'expenses' : 'incomes';
      
      // קריאה ל-API עם הטוקן המצורף בכותרת
      await axios.put(
        `${BASE_URL}/${endpoint}/${transactionId}`, 
        {}, // אין גוף לבקשה – ניתן לשלוח אובייקט ריק
        getAuthHeaders(token)
      );
      
      // עדכון המצב בהתאם לסוג העסקה
      if (type === 'expense' && setExpenses) {
        setExpenses(prev => prev.filter(expense => expense._id !== transactionId));
      } else if (type === 'income' && setIncomes) {
        setIncomes(prev => prev.filter(income => income._id !== transactionId));
      }
    } catch (err) {
      console.error(`Error deleting ${type}:`, err);
      // טיפול במקרה של טוקן לא תקין
      if (err.response && (err.response.status === 401 || err.response.status === 403)) {
        logout();
        navigate('/login');
      }
    }
  };

  const formattedDate = new Date(date).toLocaleDateString('he-IL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const formattedAmount = new Intl.NumberFormat('he-IL', {
    style: 'currency',
    currency: 'ILS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);

  const productName = productNames[productType] || productType;

  return (
    <div className={`${styles.item} ${styles[type]}`}>
      <div className={styles.details}>
        <div className={styles.mainInfo}>
          <span className={styles.amount}>
            {type === 'expense' ? `-${formattedAmount}` : formattedAmount}
          </span>
          <span className={styles.product}>{productName}</span>
        </div>

        <div className={styles.secondaryInfo}>
          <span className={styles.customer}>{customer}</span>
          <span className={styles.date}>{formattedDate}</span>
        </div>
      </div>

      <div className={styles.actions}>
        <button
          className={styles.edit}
          aria-label="ערוך"
          title="ערוך"
        >
          <FiEdit size={18} />
        </button>
        <button
          onClick={() => deleteTransaction(id)}
          className={styles.delete}
          aria-label="מחק"
          title="מחק"
        >
          <RiDeleteBin6Line size={18} />
        </button>
      </div>
    </div>
  );
}
