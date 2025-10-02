import React, {useState} from 'react'
import axios from 'axios'
import {Link, useNavigate} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'


function Add() {
  const [values, setValues] = useState({
    amount: '',
    type: '',
    description: ''
  })

  const navigate = useNavigate()

  const handleChange = (e) => {
    setValues(prev=>({...prev, [e.target.name]: e.target.value}))
  }

  function handleSubmit(e){
    e.preventDefault()
    axios.post('http://localhost:5000/transactions', values)
    .then((res)=>{
      navigate('/')
      console.log(res)
    })
    .catch((err)=>console.log(err))
  }

  return (
    <div className='container vh-100 vw-100 bg-primary'>
      <h3>Add new transaction</h3>
        <div className='d-flex justify-content'>
          <button className='btn btn-success'><Link to="/">Home</Link></button>
        </div>
      <div className='row'>
        <form onSubmit={handleSubmit}>
          <div className='form-group my-3'>
            <label htmlFor="">Amount</label>
            <input type="number" step="0.01" min="0.00" placeholder="0.00" name='amount' onChange={handleChange}/>
          </div>
          <div className='form-group my-3'>
            <label htmlFor="">Type</label>
            <input type="radio" name="type" value="Expense" onChange={handleChange}/>
            <label htmlFor="">Expense</label>
            <input type="radio" name="type" value="Income" onChange={handleChange}/>
            <label htmlFor="">Income</label>
          </div>
          <div className='form-group my-3'>
            <label htmlFor="">Description</label>
            <input type="text" name='description' onChange={handleChange}/>
          </div>
          <div className='form-group my-3'>
            <label htmlFor="">Date and Time</label>
            <input type="datetime-local" name='date' onChange={handleChange}/>
          </div>
          <div className='form-group my-3'>
            <button type='submit' className='btn btn-success'>Submit</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Add