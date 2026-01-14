import React, { useState } from 'react';
import { addTransaction } from '../services/transactionService';
import styles from './AddTransactionForm.module.css';

function AddTransactionForm({ user, onAdded }) {
  const [type, setType] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
       const storedUser = JSON.parse(localStorage.getItem('user'));
      await addTransaction(storedUser.userId, type, amount ,description);
      setType('');
      setAmount('');
      setDescription('');
      onAdded(); 
    } catch (error) {
      alert('Failed to add transaction');
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
     <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        required
        >
        <option value="">Select Type</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
        <option value="transfer">Transfer</option>
        </select>
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />
        <input
        type="textarea"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <button type="submit">Add Transaction</button>
    </form>
  );
}

export default AddTransactionForm;
