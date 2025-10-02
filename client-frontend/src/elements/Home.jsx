import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import {BrowserRouter, Routes, Route, Link, useNavigate} from 'react-router-dom'

function Home() {

  const [transactions, setTransactions] = useState([])
  useEffect(()=>{
    const fetchAllTransactions = async ()=>{
      try{
        const res = await axios.get("http://localhost:5000/transactions")
        setTransactions(res.data);
      }catch(err){
        console.log(err)
      }
    }
    fetchAllTransactions()
  }, [])

  const[balance, setBalance] = useState(0)
  useEffect(()=>{
    const fetchBalance = async ()=>{
      try{
        const res = await axios.get("http://localhost:5000/balance")
        setBalance(res.data[0].balance);
      }catch(err){
        console.log(err)
      }
    }
    fetchBalance()
  }, [])

  const navigate = useNavigate()

  function handleClick(id, amount) {
    console.log("Delete")
    console.log(id)
    axios.delete('http://localhost:5000/transactions', {data:{id}})
    .then((res)=>{
      setTransactions(prev => prev.filter(transaction => transaction.id !== id));
      setBalance(prev => prev - amount);
      console.log(res)
    })
    .catch((err)=>console.log(err))
  }

  function handleUpdate(transaction){

  }

  return (
    <div>
      <h1>Your Personal Budget Tracker</h1>
      <button><Link to="/add">Add New Transaction</Link></button>
      <h2>Total Balance: ${balance}</h2>  
      <h2>Transactions</h2>  
      <table className="transactions">
        <thead>
          <tr>
            <th>Amount</th>
            <th>Type</th>
            <th>Description</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction, index) => (
            <tr key={index}>
              <td>${transaction.amount}</td>
              <td>{transaction.type}</td>
              <td>{transaction.description}</td>
              <td>{new Date(transaction.date_added).toLocaleString([], {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit"              
              })}</td>
              <td><button className='btn btn-success' onClick={() => handleClick(transaction.id, transaction.type=='expense' ? -1*transaction.amount : transaction.amount)}>Remove</button></td>
              <td><button className='btn btn-success'><Link to={`/update/${transaction.id}`}>Update</Link></button></td>
            </tr>
          
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Home