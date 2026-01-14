import React, { useState, useEffect } from 'react';
import { getTransactions } from '../services/transactionService';
import styles from './Dashboard.module.css';
import AddTransactionForm from './AddTransactionForm';

function Dashboard() {
  const [user, setUser] = useState(null);
  
  const [transactions, setTransactions] = useState([]);
  const [filterDays, setFilterDays] = useState(7);

  const fetchTransactions = async (userId, days) => {
    try {
      console.log("Fetching transactions for user:", userId, "days:", days);
      const storedUser = JSON.parse(localStorage.getItem('user'));

      const data = await getTransactions(storedUser.userId, days);
      setTransactions(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    console.log(storedUser);
    if (!storedUser) 
      {
      window.location.href = '/login';
      return;
    }
    setUser(storedUser);
    fetchTransactions(filterDays);
  }, [filterDays]);

  return (
    <div className={styles.container}>
       <AddTransactionForm
        user={user}
        onAdded={() => fetchTransactions(filterDays)}
      />

      <div className={styles.header}>
        <h1 className={styles.title}>Dashboard</h1>
        <div className={styles.filter}>
          <label>Show transactions for:</label>
          <select
            className={styles.select}
            value={filterDays}
            onChange={(e) => setFilterDays(Number(e.target.value))}
          >
            <option value={1}>1 Day</option>
            <option value={7}>7 Days</option>
            <option value={30}>30 Days</option>
          </select>
        </div>
      </div>

      <div className={styles.transactions}>
        {transactions.length === 0 && <p>No transactions found.</p>}
        {transactions.map((tx) => (
          <div className={styles.card} key={tx.id}>
            <div className={styles.cardHeader}>{tx.type}</div>
            <div className={styles.cardBody}>
              <div className={styles.amount}>${tx.amount}</div>
              <div className={styles.date}>{new Date(tx.date).toLocaleDateString()}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
