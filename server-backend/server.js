const dotenv = require('dotenv');
dotenv.config({path: "../.env"}); // cds into the parent directory

const express = require('express');
const cors = require('cors');
const mysql = require('mysql');
const path = require('path');

const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.use(cors());
app.use(express.json());

const port = 5000;

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: process.env.SQL_PASSWORD,
    database: "budget_tracker"
})

app.listen(port, ()=>{
    console.log("listening on", port)
})

app.get('/transactions', (req, res) => {
    const q = "SELECT * from transactions ORDER BY date_added DESC"
    db.query(q, (err, data) =>{
        if(err) return res.json(err)
        return res.json(data)
    })
})

app.get('/transaction/:id', (req, res) => {
    const q = "SELECT * from transactions WHERE id = ?"
    db.query(q, req.params.id, (err, data) =>{
        if(err) return res.json(err)
        return res.json(data)
    })
})

app.post("/transactions", (req, res) => {
    const q = "INSERT INTO transactions (`amount`, `type`, `description`, `date_added`) VALUES (?, ?, ?, ?)"
    const values = [req.body.amount, req.body.type, req.body.description, req.body.date];
    db.query(q, values, (err, data)=> {
        if(err) return res.json(err)
        return res.json(data)
    })
})

app.put("/transaction/:id", (req, res) => {
    const q = "UPDATE transactions SET amount = ?, type = ?, description = ?, date_added = ? WHERE id = ?"
    const values = [req.body.amount, req.body.type, req.body.description, req.body.date];
    db.query(q, [...values, req.params.id], (err, data)=> {
        if(err) return res.json(err)
        return res.json(data)
    })
})

app.delete("/transactions", (req, res) => {
    const q = "DELETE FROM transactions WHERE id = ?"
    db.query(q, [req.body.id], (err, data)=> {
        if(err) return res.json(err)
        return res.json(data)
    })
})

app.get("/balance", (req, res) => {
    const q = "SELECT COALESCE(SUM(CASE WHEN type = 'income' THEN amount END), 0) - COALESCE(SUM(CASE WHEN type = 'expense' THEN amount END), 0) AS balance FROM transactions;"
    db.query(q, (err, data)=> {
        if(err) return res.json(err)
        return res.json(data)
    })
})