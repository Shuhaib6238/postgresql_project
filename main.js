const { Client } = require('pg');
const express = require('express');

const app = express();
app.use(express.json());


const con = new Client({
    host: "localhost",
    user: "postgres",
    port: 5432,
    password: "623818",
    database: "demopost"
});

con.connect().then(()=> console.log("connected"));



app.post('/postdata', (req, res) => {
    const { name, id } = req.body;
    const insert_query = 'INSERT INTO demotable (name, id) VALUES ($1, $2)';
    con.query(insert_query, [name, id], (err, result) => {
        if (err) {
            console.error(err);
            res.send(err);
        } else {
            console.log(result);
            res.send("✅ Data inserted successfully");
        }
    });
});


app.get('/fetchdata', (req, res) => {
    const fetch_query = 'SELECT * FROM demotable';
    con.query(fetch_query, (err, result) => {
        if (err) {
            console.error(err);
            res.send(err);
        } else {
            console.log(result.rows);
            res.send(result.rows);
        }
    });
});


app.get('/fetchbyId/:id', (req, res) => {
    const id = req.params.id;
    const fetch_query = 'SELECT * FROM demotable WHERE id = $1';
    con.query(fetch_query, [id], (err, result) => {
        if (err) {
            console.error(err);
            res.send(err);
        } else {
            res.send(result.rows);
        }
    });
});

 app.put('/update/:id', (req, res)=>{
    const id= req.params.id;
    const name= req.body.name;
    

    const update_query= "UPDATE demotable SET name= $1 WHERE id=$2"

    con.query(update_query,[name, id], (err,result)=>{
        if(err)
        {
            res.send(err)

        }else{
            res.send("UPDATED")
        }
   })
 })

 app.delete('/delete/:id', (req, res)=>{
    const id= req.params.id;

    const delete_query= "DELETE FROM demotable WHERE id=$1"

    con.query(delete_query,[id], (err,result)=>{
        if(err){
           res.send(err)

        }else{
            res.send("DELETED");
        }
    })

 }) 


app.listen(3000, () => {
    console.log("🚀 Server running on http://localhost:3000");
});
