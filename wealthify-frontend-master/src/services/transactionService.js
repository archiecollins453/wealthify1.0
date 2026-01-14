import axios from 'axios';

const API_URL = "http://localhost:8081/api/transactions";


export const getTransactions = async (userId, days) => {
  try {
    const response = await axios.get(`${API_URL}/user`, {
      params: { userId, days },
    });
    return response.data;
  } catch (error) {
    console.error('Failed to fetch transactions:', error);
    throw error;
  }
};

export const addTransaction = async (userId,type,amount,description) => {
  try {
    console.log(userId,type,amount);
    const response = await axios.post(
      `${API_URL}/addTransaction`,
      null, 
      {
        params: { 
          userIdString: userId, 
          type: type,
          amount: amount,
          description: description
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('Failed to add transaction:', error);
    throw error;
  }
};

