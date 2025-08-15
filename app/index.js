const express = require('express')
const mysql = require('mysql')

const app = express()
const port = 3000


const database = mysql.createConnection({
    host: 'database',
    user: 'root',
    password: 'dev',
    database: 'fullcycle'
})

database.connect((err) => {
    if (err) {
        console.error(err);        
        throw err;
    }

    console.log("Conectado ao banco de dados MySQL");
})


app.get('/', (req, res) => {
    const nome = 'Pessoa ' + Math.floor(Math.random() * 10)
    const inserir = `INSERT INTO people(name) VALUES ('${nome}')`

    database.query(inserir, (err, result) => {
        if (err) throw err

        console.log('Nome inserido com sucesso!')

        const consulta = 'SELECT name FROM people ORDER BY id ASC'
        database.query(consulta, (err, results) => {
            if (err) throw err
            console.log(results);
            

            let response = "<h1>Full Cycle Rocks!</h1>"
            response += "<ul>"
            results.forEach(person => {
                response += `<li>${person.name}</li>`                
            });
            response += "</ul>"

            res.send(response)
        })
    })
})

app.listen(port, () => console.log(`Aplicacao rodando na porta ${port}`))